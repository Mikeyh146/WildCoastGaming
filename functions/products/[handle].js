import '../../settings/general.js';
// Serves /products/<handle> for every Shopify product.
const SHOP = globalThis.SITE_CONFIG.shopDomain;
const TOKEN = globalThis.SITE_CONFIG.storefrontToken;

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
header{background:#fff;padding:10px 24px} header img{height:56px} header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px} nav a{color:#10263D;margin-right:14px;font-weight:700;text-decoration:none}
main{max-width:900px;margin:0 auto;padding:24px;display:flex;flex-wrap:wrap;gap:32px}
main>*{flex:1 1 300px;min-width:0} main img{max-width:100%;height:auto;border-radius:16px}
select,.buy{font:inherit;padding:12px 20px;border-radius:999px;margin:0 8px 8px 0}
.buy{background:#FF8C42;border:0;font-weight:700;cursor:pointer}
.thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.thumbs button{width:72px;height:72px;padding:0;border:1px solid #C8CCD1;border-radius:10px;overflow:hidden;background:#fff;cursor:pointer}.thumbs img{width:100%;height:100%;object-fit:cover;border-radius:0}
main>section{flex-basis:100%}.row{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px;margin-top:12px}.row a{display:flex;flex-direction:column;gap:6px;color:inherit;text-decoration:none;background:#fff;padding:10px;border-radius:16px}.row img{aspect-ratio:1;object-fit:cover}
header{position:relative}nav{display:flex;align-items:center;gap:6px}summary{cursor:pointer;font-weight:700}details{position:relative}details>div{position:absolute;right:0;min-width:170px;top:100%;z-index:9;background:#fff;padding:8px;border-radius:12px;box-shadow:0 8px 24px #0003}details>div a{display:block;padding:10px}
</style></head><body>
<header><a href="/"><img src="/images/Wlogo.jpg" alt="Wild Coast Gaming"></a><nav><a href="/">Shop</a><details name="nav"><summary>What’s on</summary><div><a href="/events.html">Events</a><a href="/calendar.html">Calendar</a><a href="/book.html">Book a table</a></div></details><details name="nav"><summary>About</summary><div><a href="/ourstory.html">Our story</a><a href="/visit.html">Visit us</a></div></details></nav></header>
<main>${body}</main></body></html>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

const CARD = 'id handle title featuredImage{ url } priceRange{ minVariantPrice{ amount } }';

async function ask(query, variables) {
  const res = await fetch(`https://${SHOP}/api/${globalThis.SITE_CONFIG.shopApiVersion}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': TOKEN },
    body: JSON.stringify({ query, variables })
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error('Shopify error');
  return json.data;
}

const row = (heading, items) => items.length ? `<section><h2>${heading}</h2><div class="row">${items.slice(0, 4).map(i =>
  `<a href="/products/${encodeURIComponent(i.handle)}">${i.featuredImage ? `<img src="${esc(i.featuredImage.url)}" alt="" loading="lazy">` : ''}<span>${esc(i.title)}</span><b>${gbp(i.priceRange.minVariantPrice.amount)}</b></a>`).join('')}</div></section>` : '';

export async function onRequestGet({ params }) {
  const query = `query($handle:String!){ product(handle:$handle){
    id title productType tags description descriptionHtml featuredImage{ url altText } images(first:12){ nodes{ url altText } }
    variants(first:100){ nodes{ id title availableForSale price{ amount } } } } }`;
  let p;
  try {
    p = (await ask(query, { handle: params.handle })).product;
  } catch {
    return page('Something went wrong', '<p>Couldn’t load this product. Please try again.</p>', '', '', 502);
  }
  if (!p) return page('Product not found', '<p>Product not found. <a href="/">Back to the shop</a></p>', '', '', 404);

  const isEvent = p.productType === 'Event';
  const date = (p.tags.find(t => /^date:\d{4}-\d{2}-\d{2}$/i.test(t)) || '').slice(5);
  const when = isEvent && date ? new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' }) : '';
  const back = isEvent ? '<a href="/events.html">← Back to events</a>' : '<a href="/">← Back to the shop</a>';

  // Recommendations are optional: the page still loads if they fail.
  let together = [], similar = [];
  if (!isEvent) try {
    const r = await ask(`query($id:ID!){
      together: productRecommendations(productId:$id, intent:COMPLEMENTARY){ ${CARD} }
      similar: productRecommendations(productId:$id, intent:RELATED){ ${CARD} } }`, { id: p.id });
    together = r.together || [];
    similar = (r.similar || []).filter(i => !together.some(t => t.id === i.id));
  } catch {}

  const variants = p.variants.nodes;
  const inStock = variants.filter(v => v.availableForSale);
  const img = p.featuredImage;
  const past = p.productType === 'Event' && p.tags.some(t => /^date:/i.test(t) && t.slice(5) < new Date().toLocaleDateString('en-CA', { timeZone:'Europe/London' }));
  const buy = past ? '<p><strong>This event has passed.</strong></p>' : inStock.length
    ? `<form action="/" method="get">
        ${variants.length > 1
          ? `<select name="add" aria-label="Option">${inStock.map(v => `<option value="${esc(v.id)}">${esc(v.title)} — ${gbp(v.price.amount)}</option>`).join('')}</select>`
          : `<input type="hidden" name="add" value="${esc(inStock[0].id)}">`}
        <button class="buy">${p.productType === 'Event' ? 'Buy ticket' : 'Add to basket'}</button></form>`
    : '<p><strong>Sold out</strong></p>';

  return page(p.title, `
    <div>${img ? `<img id="main-image" src="${esc(img.url)}" alt="${esc(img.altText || p.title)}">` : ''}
    ${p.images.nodes.length > 1 ? `<div class="thumbs">${p.images.nodes.map((i, n) => `<button type="button" aria-label="Show image ${n + 1}" data-src="${esc(i.url)}"><img src="${esc(i.url)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>
    <div><h1>${esc(p.title)}</h1>${when ? `<p><strong>${when}</strong></p>` : ''}
    <p><strong>${gbp((inStock[0] || variants[0]).price.amount)}</strong></p>
    ${buy}${p.descriptionHtml}<p>${back}</p></div>
    ${row('Often bought together', together)}${row('You might also like', similar)}
    <script>document.querySelectorAll('.thumbs button').forEach(b => b.onclick = () => { document.getElementById('main-image').src = b.dataset.src; });</script>`,
    p.description, img?.url);
}
