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

## Club nights with no tickets: `settings/club-nights.js`
- **Every week:** `{ day: 3, title: 'MTG Commander Night', time: '6pm' },` under `weekly`
  (2 Tuesday, 3 Wednesday, 4 Thursday, 5 Friday, 6 Saturday)
- **One date:** `{ date: '2027-01-16', title: 'Painting Night', time: '5pm' },` under `once`
- **Cancel weekly nights:** `'2026-12-24',` under `skip`

A line starting with `//` is switched off. These notes do not reserve tables. To keep tables back, see below.

## Holding tables for events: `settings/tables-held.js`
Table numbers are set in `settings/general.js` (large: Warhammer, D&D; small: cards, casual, D&D).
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

## Calendar dots
Purple is TCG, red is wargaming, orange is other.
- **Ticketed events:** add the tag `tcg` or `wargaming` in Shopify. No tag means other.
- **One-off dates** in `settings/club-nights.js`: add `type: 'tcg'` or `type: 'wargaming'`.
- **Weekly game nights** have no dot, but show when you tap the day.

## Automatic homepage items
- The next three ticketed events appear in the carousel.
- Tag a product `preorder` in Shopify to show it in the small pre-order strip. Remove the tag on release.

## Homepage carousel: `settings/slides.js`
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

## Category menu (Shopify)
The bar under the carousel is built from a Shopify menu called `shop-menu`.
1. In Shopify go to **Content → Menus** (or **Online Store → Navigation**) and create a menu whose handle is `shop-menu`.
2. Add up to 3 levels, each linking to a **collection**. The top level appears as the bar, the second level as columns, the third as links.
3. Products appear under an item if they are in its collection (or in one of its children).
4. Add `?debug` to the homepage address to see whether the Shopify menu or the built-in one is being used.

If the Shopify menu can’t be read, the site falls back to the built-in menu in `index.html`.

## Products (Shopify)
Add or edit products in Shopify. Product pages are created automatically.
- Extra photos and descriptions come from the product listing.
- "Often bought together" is set in the Search & Discovery app (complementary products).

## Table bookings
Staff sign in at `/admin.html` to see bookings. "Set out terrain" shows which tables need it.

## Opening hours and contact details: `settings/general.js`
Change hours, one-off dates (`specialDates`), age rules, parking, shop address, email and social links here.
The website and booking times follow. Use the 24-hour clock in quotes, such as `'14:00'`, or `null` for closed.
Changing hours does not cancel existing bookings, so check the staff page.
Booking confirmation emails, the Visit Us map and policy wording may still need editing separately.

## Other pages
| Page | File |
|---|---|
| Visit Us | `visit.html` |
| Tables and prices | `tables.html` (prices also appear in `book.html`, so change both) |
| Policies | `terms.html`, `privacy.html`, `returns.html` |

Change the "Last updated" date when you edit a policy.

## Important
Never put passwords or private keys in these files.

## Folders
- `settings`: everything you edit regularly
- top level: web pages (don’t move them, or links break)
- `images`, `functions` (booking and staff code), `scripts` (shared code)
- `database`: table layout, incomplete, so don’t rebuild the live database from it

Passwords and secret keys belong in Cloudflare’s settings, never in these files.
