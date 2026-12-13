# Wild Coast Gaming: website guide

## Editing a file on GitHub
1. Open the file and click the pencil icon.
2. Make your change.
3. Click **Commit changes** and choose `main`.
4. Wait a few minutes, then check the website.

Keep the quote marks, commas and brackets as they are. If something breaks, open the file, click **History**, and copy the previous version back.
If your name contains an apostrophe, use the curly one (’), for example `'Kids’ Painting Club'`.

Changes made on a fork only reach the real website after a pull request into the live repository is merged.

## Ticketed events (Shopify)
Add a product with:
- **Title** and **description** (include the start time)
- **Product type:** `Event`
- **Tag:** `date:2027-01-16` (year-month-day)
- **Price**, and an image if you have one
- **Inventory:** track quantity, set the number of places, do not allow overselling
- **Shipping:** untick "physical product"
- Publish it to the same sales channel as other products

It appears on Events and Calendar, and disappears after its date.

## Club nights with no tickets: `calendar-notes.js`
- **Every week:** `{ day: 3, title: 'MTG Commander Night', time: '6pm' },` under `weekly`
  (2 Tuesday, 3 Wednesday, 4 Thursday, 5 Friday, 6 Saturday)
- **One date:** `{ date: '2027-01-16', title: 'Painting Night', time: '5pm' },` under `once`
- **Cancel weekly nights:** `'2026-12-24',` under `skip`

A line starting with `//` is switched off. These notes do not reserve tables. To keep tables back, see below.

## Holding tables for events: `tables-held.js`
There are **6 large** tables (Warhammer, D&D) and **7 small** (cards, casual, D&D).
Add a line inside `TABLES_HELD`, without `//` at the start:

```js
'2027-01-16': 'all',                                               // everything, all day
'2027-01-22': { large: 4, small: 0 },                              // 4 large, all day
'2027-01-29': { large: 0, small: 5, from: '18:00', to: '22:30' },  // 5 small, evening
```

- Use 24-hour times in quotes. A mistyped number holds every table.
- Each date can appear only once. A second line for the same date replaces the first.
- Club nights need a line for each date you want tables kept.
- Holding tables does **not** cancel existing bookings. Check the staff page and contact anyone affected.
- Holds also stop staff moving bookings onto held tables.
- After saving, check the booking form offers what you expect. Remove old dates when convenient.

## Homepage carousel: `hero-slides.js`
1. Upload your picture to the `images` folder (wide, about 1600 × 700, under 500KB).
2. Copy a slide block and change it:

```js
{
  image: '/images/my-picture.jpg',
  eyebrow: 'News',
  title: 'Winter Tournament',
  text: 'Tickets on sale now.',
  link: '/events.html',
},
```

File names must match exactly, including capitals. Delete a block to remove a slide.

## Products (Shopify)
Add or edit products in Shopify. Product pages are created automatically.
- Extra photos and descriptions come from the product listing.
- "Often bought together" is set in the Search & Discovery app (complementary products).

## Table bookings
Staff sign in at `/admin.html` to see bookings. "Set out terrain" shows which tables need it.

## Changing opening hours
Update **all** of these:
| File | What to change |
|---|---|
| `functions/_shared.js` | `OPENING_HOURS` (controls bookable times; 22.5 means 10:30pm) |
| `calendar.html` | `OPEN_DAYS` and `HOURS` |
| `visit.html`, `faq.html`, `book.html` | the written hours |
| `functions/api/book.js`, `manage-booking.js`, `admin-amend.js`, and `book.html` | the "closed" messages naming open days |

A one-off change of hours does **not** update bookings automatically. Check the staff page and contact affected customers.

## Other pages
| Page | File |
|---|---|
| FAQ | `faq.html` |
| Visit Us | `visit.html` |
| Our Story | `ourstory.html` |
| Policies | `terms.html`, `privacy.html`, `returns.html` |

Change the "Last updated" date when you edit a policy.

## Important
Never put passwords or private keys in these files.
