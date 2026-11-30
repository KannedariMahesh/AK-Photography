const reply = (status, body) => Response.json(body, {status, headers:{'Cache-Control':'no-store'}});
const bounded = (value,max,min=0) => typeof value==='string' && value.length<=max && value.trim().length>=min;
const uuid = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i;
export async function onRequestPost({request,env}) {
  if(request.headers.get('origin') && request.headers.get('origin')!==new URL(request.url).origin)return reply(403,{error:'Origin rejected'});
  if(!request.headers.get('content-type')?.startsWith('application/json'))return reply(415,{error:'JSON required'});
  const reader=request.body?.getReader();if(!reader)return reply(400,{error:'Empty body'});
  const chunks=[];let size=0;
  while(true){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>8192){await reader.cancel();return reply(413,{error:'Too large'})}chunks.push(value)}
  let data;try{data=JSON.parse(await new Blob(chunks).text())}catch{return reply(400,{error:'Invalid JSON'})}
  if(!data||typeof data!=='object')return reply(400,{error:'Invalid body'});
  const {key,name,service,venue,date,method,contact,duration,notes,consent,website}=data;
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const validDate=date===null || (typeof date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(date) && date>today && Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0,10)===date);
  const validContact=bounded(contact,254,1) && (method==='email'?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact):method==='whatsapp'&&/^\+[1-9]\d{6,14}$/.test(contact));
  if(website!==''||!uuid.test(key)||!bounded(name,100,1)||!bounded(service,100,1)||!bounded(venue,180,1)||!validDate||!validContact||!bounded(duration,80)||!bounded(notes,1000)||consent!==true)return reply(422,{error:'Check enquiry details'});
  const reference = 'AK-' + key;
  const details = [
    reference, name.trim(), service.trim(), venue.trim(), date || 'Date undecided',
    duration.trim() || 'Duration undecided', contact.trim(), notes.trim() || 'No additional notes'
  ];
  async function notifyEmail() {
      if (!env.RESEND_API_KEY || !env.ENQUIRY_FROM || !env.STUDIO_EMAIL) return false;
      const labels = ['Reference', 'Name', 'Service', 'Venue', 'Date', 'Duration', 'Reply to', 'Notes'];
      const result = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json', 'Idempotency-Key': reference},
        body: JSON.stringify({from: env.ENQUIRY_FROM, to: [env.STUDIO_EMAIL], reply_to: method === 'email' ? contact.trim() : undefined,
          subject: 'New AK Photography enquiry · ' + reference,
          text: details.map((value, i) => labels[i] + ': ' + value).join('\n')})
      });
      return result.ok && Boolean((await result.json()).id);
  }

  async function notifyWhatsApp() {
      const {WA_TOKEN, WA_PHONE_ID, WA_VERSION, STUDIO_WHATSAPP, WA_TEMPLATE, WA_LANGUAGE} = env;
      if (![WA_TOKEN, WA_PHONE_ID, WA_VERSION, STUDIO_WHATSAPP, WA_TEMPLATE, WA_LANGUAGE].every(Boolean)) {
        return false;
      }
      const result = await fetch('https://graph.facebook.com/' + encodeURIComponent(WA_VERSION) + '/' + encodeURIComponent(WA_PHONE_ID) + '/messages', {
        method: 'POST',
        headers: {Authorization: 'Bearer ' + WA_TOKEN, 'Content-Type': 'application/json'},
        body: JSON.stringify({messaging_product: 'whatsapp', to: STUDIO_WHATSAPP, type: 'template',
          template: {name: WA_TEMPLATE, language: {code: WA_LANGUAGE}, components: [
            {type: 'body', parameters: details.map(text => ({type: 'text', text: text.replace(/\s+/g, ' ')}))}
          ]}})
      });
      const message = result.ok && (await result.json()).messages?.[0];
      return Boolean(message?.id);
  }

  let saved = false;
  if (env.DB) {
    const fields = [name.trim(), service.trim(), venue.trim(), date, method, contact.trim(), duration.trim(), notes.trim(), 1];
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(fields)));
    const digest = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    try {
      const insert = await env.DB.prepare(
        'INSERT INTO enquiries (reference, request_key, digest, name, service, venue, event_date, reply_method, contact, duration, notes, consent) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(request_key) DO NOTHING'
      ).bind(reference, key, digest, ...fields).run();
      if (insert.meta.changes === 0) {
        const existing = await env.DB.prepare('SELECT reference, digest FROM enquiries WHERE request_key = ?').bind(key).first();
        return existing?.digest === digest ? reply(200, {reference: existing.reference}) : reply(409, {error:'Enquiry details changed'});
      }
      saved = true;
    } catch {
      console.error('Enquiry storage failed', {reference});
    }
  }
  const results = await Promise.allSettled([notifyEmail(), notifyWhatsApp()]);
  const accepted = results.map(result => result.status === 'fulfilled' && result.value);
  if (!accepted.every(Boolean)) {
    console.warn('Enquiry notification incomplete', {reference, emailAccepted: accepted[0], whatsappAccepted: accepted[1]});
  }
  return saved || accepted.some(Boolean) ? reply(200, {reference}) : reply(503, {error:'Delivery could not be confirmed'});
}
