import '../settings/general.js';
// Serves /sitemap.xml, including every product in Shopify.
const SITE = globalThis.SITE_CONFIG.siteUrl;
const SHOP = globalThis.SITE_CONFIG.shopDomain;
const TOKEN = globalThis.SITE_CONFIG.storefrontToken;
const PAGES = ['/', '/events.html', '/calendar.html', '/book.html', '/visit.html', '/faq.html', '/ourstory.html', '/terms.html', '/privacy.html', '/returns.html'];

export async function onRequestGet() {
  const paths = [...PAGES];
  try {
    let after = null;
    do {
      const res = await fetch(`https://${SHOP}/api/${globalThis.SITE_CONFIG.shopApiVersion}/graphql.json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': TOKEN },
        body: JSON.stringify({ query: 'query($after:String){ products(first:250, after:$after){ nodes{ handle productType } pageInfo{ hasNextPage endCursor } } }', variables: { after } })
      });
      const { products } = (await res.json()).data;
      for (const p of products.nodes) if (p.productType !== 'Event') paths.push('/products/' + encodeURIComponent(p.handle));
      after = products.pageInfo.hasNextPage ? products.pageInfo.endCursor : null;
    } while (after);
  } catch {
    // Fail loudly, so search engines retry instead of seeing products vanish.
    return new Response('Sitemap temporarily unavailable', { status: 503 });
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' } });
}
