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
