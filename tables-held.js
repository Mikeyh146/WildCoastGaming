// Tables kept for events, so customers can't book them online.
// You have 6 large tables (Warhammer, big D&D groups) and 7 small (cards, casual, D&D).
// Remove the // at the start of a line to switch it on.
globalThis.TABLES_HELD = {
  // '2027-01-16': 'all',                                               // every table, all day
  // '2027-01-22': { large: 4, small: 0 },                              // 4 large, all day
  // '2027-01-29': { large: 0, small: 5, from: '18:00', to: '22:30' },  // 5 small, evening
};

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
