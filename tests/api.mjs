import assert from 'node:assert/strict';
import {onRequestPost} from '../functions/api/enquiries.js';
const settings = {
  RESEND_API_KEY:'test', ENQUIRY_FROM:'sender@example.test', STUDIO_EMAIL:'owner@example.test',
  WA_TOKEN:'test', WA_PHONE_ID:'123', WA_VERSION:'v23.0', WA_TEMPLATE:'enquiry', WA_LANGUAGE:'en_US', STUDIO_WHATSAPP:'919000000000'
};
const calls = [];
globalThis.fetch = async (url, options) => {
  calls.push({url, headers:options.headers, body:JSON.parse(options.body)});
  return Response.json(url.includes('resend.com') ? {id:'email-id'} : {messages:[{id:'message-id'}]});
};
const payload={key:crypto.randomUUID(),name:'Test visitor',service:'Wedding photography',venue:'Ongole & Chirala',date:null,method:'email',contact:'test@example.com',notes:'',duration:'',consent:true,website:''};
function send(body,env=settings){return onRequestPost({request:new Request('https://example.test/api/enquiries',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),env})}
const response = await send(payload);
assert.equal(response.status, 200);
assert.equal((await response.json()).reference, 'AK-' + payload.key);
assert.deepEqual(calls[0].body.to, [settings.STUDIO_EMAIL]);
assert.equal(calls[0].body.reply_to, payload.contact);
await send(payload);
assert.equal(calls[0].headers['Idempotency-Key'], calls[2].headers['Idempotency-Key']);
for(const fields of [{consent:false},{website:'spam'},{date:'2020-03-03'},{method:'whatsapp'},{contact:'bad'}])assert.equal((await send({...payload,...fields})).status,422);
const phone={...payload,key:crypto.randomUUID(),method:'whatsapp',contact:'+919876543210'};
assert.equal((await send(phone,{})).status,503);assert.equal((await send(phone)).status,200);
assert.equal(calls.length, 6);
assert.equal(calls[5].body.to, settings.STUDIO_WHATSAPP);
assert.equal(calls[5].body.template.components[0].parameters[6].text, phone.contact);
assert.equal(calls[4].body.reply_to, undefined);
assert.equal(calls[1].body.template.components[0].parameters[6].text, payload.contact);
globalThis.fetch = async url => {
  if (url.includes('resend.com')) throw Error('Network unavailable');
  return Response.json({messages:[{id:'accepted'}]});
};
assert.equal((await send(payload)).status,200);
globalThis.fetch = async () => new Response(null, {status:429});
assert.equal((await send(phone)).status,503);
assert.equal((await send(payload)).status,503);
console.log('Passed email and WhatsApp routing, validation, retry keys and delivery failure checks.');
