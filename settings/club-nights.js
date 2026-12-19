// Non-ticketed nights shown on the calendar. Edit this file to add your own.
// Remove the // at the start of a line to switch it on.
window.CALENDAR_NOTES = {

  // Every week. day: 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday
  weekly: [
    { day: 3, title: 'Magic the Gathering', time: '6pm' },
    { day: 2, title: 'Warhammer', time: '6pm' },
    // { day: 4, title: 'Warhammer 40k Night', time: '6pm' },
  ],

  // One-off dates (year-month-day). These get a dot:
  // add type: 'tcg' or type: 'wargaming', otherwise it shows as other.
  once: [
    { date: '2027-02-05', title: 'MTG Nauctis Release', time: '5pm' },
    { date: '2027-03-21', title: 'Pembrokeshire Wargaming Spring GT', time: '08:00-19:00', type 'wargaming' },
    { date: '2027-03-22', title: 'Pembrokeshire Wargaming Spring GT', time: '08:00-19:00', type 'wargaming' },
    { date: '2027-07-18', title: 'Pembrokeshire Wargaming Summer RTT', time: '08:00-19:00', type 'wargaming' },
    { date: '2027-11-20', title: 'Pembrokeshire Wargaming Winter GT', time: '08:00-19:00', type 'wargaming' },
    { date: '2027-03-21', title: 'Pembrokeshire Wargaming Winter GT', time: '08:00-19:00', type 'wargaming' },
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
