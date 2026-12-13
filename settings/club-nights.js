// Non-ticketed nights shown on the calendar. Edit this file to add your own.
// Remove the // at the start of a line to switch it on.
window.CALENDAR_NOTES = {

  // Every week. day: 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday
  weekly: [
    { day: 3, title: 'Wargaming Wednesday', time: '6pm' },
    { day: 2, title: 'Trading Card Tuesdays', time: '6pm' },
    // { day: 4, title: 'Warhammer 40k Night', time: '6pm' },
  ],

  // One-off dates (year-month-day). These get a dot:
  // add type: 'tcg' or type: 'wargaming', otherwise it shows as other.
  once: [
    { date: '2027-02-05', title: 'MTG Nauctis Release', time: '5pm' },
  ],

  // Weekly nights NOT running on these dates
  skip: [
    '2026-12-24',
    '2026-12-25',
    '2026-12-26',
    '2027-01-01',
    '2026-01-02',
  ],
};
