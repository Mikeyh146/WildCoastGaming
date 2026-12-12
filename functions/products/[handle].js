// Serves /products/<handle> for every Shopify product.
const SHOP = 'wildcoastgaming-store.myshopify.com';
const TOKEN = '13bcb5408df60214e3f560bc1b7525c5'; // public Storefront token (same as shop-config.js)

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gbp = n => '£' + Number(n).toFixed(2);

function page(title, body, description = '', image = '', status = 200) {
  return new Response(`<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} — Wild Coast Gaming</title>
<meta name="description" content="${esc(description.slice(0, 160))}">
<meta property="og:title" content="${esc(title)}">
${image ? `<meta property="og:image" content="${esc(image)}">` : ''}
<link rel="icon" href="/images/Wlogo.jpg">
<style>
body{margin:0;font-family:system-ui,sans-serif;background:#F5F4F0;color:#10263D}
header{background:#fff;padding:10px 24px} header img{height:56px}
main{max-width:900px;margin:0 auto;padding:24px;display:flex;flex-wrap:wrap;gap:32px}
main>*{flex:1 1 300px;min-width:0} main img{max-width:100%;height:auto;border-radius:16px}
select,.buy{font:inherit;padding:12px 20px;border-radius:999px;margin:0 8px 8px 0}
.buy{background:#FF8C42;border:0;font-weight:700;cursor:pointer}
</style></head><body>
<header><a href="/"><img src="/images/Wlogo.jpg" alt="Wild Coast Gaming"></a></header>
<main>${body}</main></body></html>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

export async function onRequestGet({ params }) {
  const query = `query($handle:String!){ product(handle:$handle){
    title description descriptionHtml featuredImage{ url altText }
    variants(first:100){ nodes{ id title availableForSale price{ amount } } } } }`;
  let json;
  try {
    const res = await fetch(`https://${SHOP}/api/2026-04/graphql.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': TOKEN },
      body: JSON.stringify({ query, variables: { handle: params.handle } })
    });
    json = await res.json();
    if (!res.ok || json.errors) throw new Error('Shopify error');
  } catch {
    return page('Something went wrong', '<p>Couldn’t load this product. Please try again.</p>', '', '', 502);
  }
  const p = json.data.product;
  if (!p) return page('Product not found', '<p>Product not found. <a href="/">Back to the shop</a></p>', '', '', 404);

  const variants = p.variants.nodes;
  const inStock = variants.filter(v => v.availableForSale);
  const img = p.featuredImage;
  const buy = inStock.length
    ? `<form action="/" method="get">
        ${variants.length > 1
          ? `<select name="add" aria-label="Option">${inStock.map(v => `<option value="${esc(v.id)}">${esc(v.title)} — ${gbp(v.price.amount)}</option>`).join('')}</select>`
          : `<input type="hidden" name="add" value="${esc(inStock[0].id)}">`}
        <button class="buy">Add to basket</button></form>`
    : '<p><strong>Sold out</strong></p>';

  return page(p.title, `
    <div>${img ? `<img src="${esc(img.url)}" alt="${esc(img.altText || p.title)}">` : ''}</div>
    <div><h1>${esc(p.title)}</h1>
    <p><strong>${gbp((inStock[0] || variants[0]).price.amount)}</strong></p>
    ${buy}${p.descriptionHtml}<p><a href="/">← Back to the shop</a></p></div>`,
    p.description, img?.url);
}
