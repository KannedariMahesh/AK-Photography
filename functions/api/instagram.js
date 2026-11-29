const studioUsername = 'ak_photography_ongole_';

// Instagram's public profile embed exposes a limited selection of public posts.
async function publicPosts() {
  const response = await fetch('https://www.instagram.com/' + studioUsername + '/embed/', {
    signal: AbortSignal.timeout(6500)
  });
  if (!response.ok) return [];
  const html = await response.text();
  const match = /"contextJSON"\s*:\s*("(?:\\.|[^"\\])*")/.exec(html);
  if (!match) return [];
  const {context} = JSON.parse(JSON.parse(match[1]));
  if (context?.username !== studioUsername) return [];
  return (context.graphql_media || []).flatMap(({shortcode_media: post}) => {
    if (!post?.shortcode || !/^[\w-]+$/.test(post.shortcode) || !post.display_url?.startsWith('https://')) return [];
    return [{
      id: post.shortcode,
      url: 'https://www.instagram.com/' + (post.is_video ? 'reel/' : 'p/') + post.shortcode + '/',
      publishedAt: post.taken_at_timestamp * 1000 || undefined,
      image: post.display_url?.startsWith('https://') ? post.display_url : '/ak-photography.svg',
      videoUrl: post.video_url?.startsWith('https://') ? post.video_url : undefined,
      kind: post.is_video ? 'VIDEO' : 'IMAGE',
      caption: post.edge_media_to_caption?.edges?.[0]?.node?.text?.slice(0, 180) || 'Studio post'
    }];
  });
}

export async function onRequestGet({env, request, waitUntil}) {
  const emptyFeed = () => Response.json({photos: []}, {headers: {'Cache-Control': 'no-store'}});
  const connected = Boolean(env.INSTAGRAM_ACCESS_TOKEN && /^\d+$/.test(env.INSTAGRAM_USER_ID || ''));

  const cache = globalThis.caches?.default;
  const after = new URL(request.url).searchParams.get('after');
  const page = new URL('/api/instagram', request.url);
  if (after) page.searchParams.set('after', after);
  page.searchParams.set('source', connected ? 'account' : 'public');
  const cacheKey = new Request(page);
  const cached = await cache?.match(cacheKey);
  if (cached) return cached;

  if (!connected) {
    try {
      const photos = await publicPosts();
      const result = Response.json({photos, partial: true}, {headers: {'Cache-Control': 'public, max-age=300'}});
      if (cache) waitUntil(cache.put(cacheKey, result.clone()));
      return result;
    } catch {
      return emptyFeed();
    }
  }

  const url = new URL('https://graph.instagram.com/v27.0/' + env.INSTAGRAM_USER_ID + '/media');
  url.searchParams.set('fields', 'id,username,caption,timestamp,permalink,media_type,media_url,thumbnail_url,children.limit(100){id,media_type,media_url,thumbnail_url}');
  url.searchParams.set('limit', '100');
  if (after) url.searchParams.set('after', after);
  try {
    const response = await fetch(url, {
      headers: {Authorization: 'Bearer ' + env.INSTAGRAM_ACCESS_TOKEN},
      signal: AbortSignal.timeout(6500)
    });
    if (!response.ok) return emptyFeed();
    const {data, paging} = await response.json();
    const photos = [];
    for (const post of data) {
      if (post.username !== studioUsername || !post.permalink) continue;
      const carousel = post.media_type === 'CAROUSEL_ALBUM';
      const candidates = carousel ? post.children?.data || [] : [post];
      for (const item of candidates) {
        const video = item.media_type === 'VIDEO';
        const image = video ? item.thumbnail_url || '/ak-photography.svg' : item.media_url;
        if (image !== '/ak-photography.svg' && !image?.startsWith('https://')) continue;
        photos.push({
          id: item.id || post.permalink + '/' + candidates.indexOf(item),
          publishedAt: Date.parse(post.timestamp) || undefined,
          image, kind: video ? 'VIDEO' : 'IMAGE', url: post.permalink,
          videoUrl: video && item.media_url?.startsWith('https://') ? item.media_url : undefined,
          caption: post.caption?.slice(0, 180) || 'AK Photography Ongole'
        });
      }
    }
    const next = paging?.next ? paging.cursors?.after : null;
    const result = Response.json({photos, next}, {headers: {'Cache-Control': 'public, max-age=300'}});
    if (cache) waitUntil(cache.put(cacheKey, result.clone()));
    return result;
  } catch {
    return emptyFeed();
  }
}
