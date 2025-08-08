export default async function handler(request) {
    // Forward the request to the origin
    const response = await fetch(request);
  
    // Clone response so we can modify headers
    const newHeaders = new Headers(response.headers);
  
    // Extract tag from origin response header
    const cacheTag = response.headers.get('x-cache-tags');
  
    // If tag exists, set 'cache-tag' header for Cloudflare
    if (cacheTag) {
      newHeaders.set('cache-tag', cacheTag);
    }
  
    return new Response(response.body, {
      status: response.status,
      headers: newHeaders,
    });
  }
  