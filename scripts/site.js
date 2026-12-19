// Reads site-config.js. You shouldn't need to edit this file.
(() => {
  const C = globalThis.SITE_CONFIG;
  const DAYS = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
  const num = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t); return m && m[1] <= 24 && m[2] < 60 ? +m[1] + m[2] / 60 : NaN; };
  const clock = t => { const [h, m] = t.split(':').map(Number); return (h % 12 || 12) + (m ? ':' + String(m).padStart(2, '0') : '') + (h % 24 < 12 ? 'am' : 'pm'); };
  const valid = r => Array.isArray(r) && num(r[0]) < num(r[1]);
  const range = r => valid(r) ? `${clock(r[0])} to ${clock(r[1])}` : 'closed';
  const day = date => new Date(date + 'T12:00:00Z').getUTCDay();
  const raw = date => Object.hasOwn(C.specialDates, date) ? C.specialDates[date] : C.hours[DAYS[day(date)]];

  function weekText(){
    const groups = [];
    for (const d of [1,2,3,4,5,6,0]) {
      const text = range(C.hours[DAYS[d]]), name = DAYS[d][0].toUpperCase() + DAYS[d].slice(1), last = groups.at(-1);
      if (last && last.text === text) last.to = name; else groups.push({ from: name, to: name, text });
    }
    return groups.filter(g => g.text !== 'closed').map(g => `${g.from}${g.to !== g.from ? ' to ' + g.to : ''}, ${g.text}`).join('; ') || 'please contact us';
  }

  globalThis.SITE = {
    // { open, close } as decimal hours, or null when closed or mistyped
    hoursFor: date => { const r = raw(date); return valid(r) ? { open: num(r[0]), close: num(r[1]) } : null; },
    hoursText: date => range(raw(date)),
    weekText
  };

  if (typeof document === 'undefined') return;
  document.addEventListener('DOMContentLoaded', () => {
    const values = { hours: weekText(), note: C.hoursNote, age: C.ageRules, parking: C.parking, address: C.address };
    document.querySelectorAll('[data-site]').forEach(el => { el.textContent = values[el.dataset.site] ?? el.textContent; });
    document.querySelectorAll('a[href*="instagram.com"]').forEach(a => a.href = C.instagram);
    document.querySelectorAll('a[href*="facebook.com"]').forEach(a => a.href = C.facebook);
    document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
      a.href = 'mailto:' + C.email;
      if (a.textContent.includes('@')) a.textContent = C.email;
    });
  });
})();

// How many tables of one size ('large' or 'small') are held between two times
globalThis.tablesHeld = (date, size, start, end) => {
  if (!Object.hasOwn(globalThis.TABLES_HELD, date)) return 0;
  const hold = globalThis.TABLES_HELD[date];
  if (typeof hold !== 'object' || !hold) return 99; // 'all', or a typo, holds everything
  const from = hold.from || '00:00', to = hold.to || '24:00';
  if (!(start < to && end > from)) return 0;       // no clash in time
  const n = hold[size] ?? 0;
  return Number.isInteger(n) && n >= 0 ? n : 99;
};

// ---- Top menu (edit the links here) and phone links ----
if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', () => {
  const C = globalThis.SITE_CONFIG;
  document.querySelectorAll('a[href^="tel:"]').forEach(a => {
    a.href = 'tel:' + C.phone.replace(/\s/g, '');
    if (/^[\d ]+$/.test(a.textContent)) a.textContent = C.phone;
  });
  const list = document.querySelector('.site-nav .nav-links');
  if (!list || !list.querySelector('a[href="/events.html"]')) return; // leaves other menus alone
  const login = list.querySelector('#login-link')?.parentElement;
  const menu = (label, links) => `<li><details name="nav"><summary>${label}</summary><div>${links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div></details></li>`;
  list.innerHTML = '<li><a href="/">Shop</a></li>'
    + menu('What’s on', [['Events', '/events.html'], ['Calendar', '/calendar.html'], ['Book a table', '/book.html'], ['Table prices', '/tables.html']])
    + '<li><a href="/visit.html">Visit us</a></li>';
  if (login) list.appendChild(login);
  document.head.insertAdjacentHTML('beforeend', `<style>
    .site-nav .nav-links{align-items:center} .site-nav .nav-links li{position:relative}
    .site-nav summary{cursor:pointer;list-style:none;font:700 .74rem 'Orbitron',sans-serif;text-transform:uppercase;padding:8px 2px}
    .site-nav summary::-webkit-details-marker{display:none} .site-nav summary::after{content:' ▾'}
    .site-nav details>div{position:absolute;top:100%;left:0;z-index:200;min-width:200px;background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(16,38,61,.25);padding:6px}
    .site-nav details>div a{display:block;padding:12px 14px;border:0}
    @media(max-width:600px){.site-nav .nav-links{gap:4px 12px}.site-nav summary,.site-nav .nav-links>li>a{font-size:.64rem}}
  </style>`);
  list.addEventListener('toggle', e => { // nudge a menu that would run off the screen
    const box = e.target.querySelector('div');
    if (!e.target.open || !box) return;
    box.style.transform = '';
    const r = box.getBoundingClientRect(), over = r.right - document.documentElement.clientWidth + 8;
    if (over > 0) box.style.transform = `translateX(${-over}px)`;
  }, true);
  const closeOthers = target => list.querySelectorAll('details[open]').forEach(d => { if (!d.contains(target)) d.open = false; });
  document.addEventListener('click', e => closeOthers(e.target));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOthers(null); });
});

// ---- Product search box in the top bar ----
if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.site-nav');
  if (!nav || !nav.querySelector('a[href="/events.html"]')) return;
  nav.insertAdjacentHTML('beforeend', '<form class="site-search" action="/" role="search"><input type="search" name="q" placeholder="Search products" aria-label="Search products"><button>Search</button></form>');
  document.head.insertAdjacentHTML('beforeend', `<style>
    .site-nav{flex-wrap:wrap}
    .site-search{flex-basis:100%;display:flex;gap:6px;max-width:520px;margin:4px auto 0}
    .site-search input{flex:1;min-width:0;font-size:16px;padding:8px 14px;border:1px solid #C8CCD1;border-radius:999px}
    .site-search button{border:0;border-radius:999px;padding:8px 16px;background:#FF8C42;font-weight:700;cursor:pointer}
  </style>`);
  const form = nav.querySelector('.site-search'), input = form.q;
  input.value = new URLSearchParams(location.search).get('q') || '';
  if (typeof searchProducts !== 'function') return; // other pages: go to the homepage
  input.addEventListener('input', () => searchProducts(input.value));
  form.addEventListener('submit', e => {
    e.preventDefault(); searchProducts(input.value); input.blur();
    document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
  });
});
