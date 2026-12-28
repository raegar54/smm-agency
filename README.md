# Growvia Digital: agency website

A single-page, mobile-friendly website for an e-commerce & social media growth agency.
Everything (HTML, CSS, JS) is in **`index.html`**, so there is no build step.

## Sections
- Hero with the 3D growth line and city, then a ticker tape of marketplaces and services
- Services, shown as a 3D ride (account setup, listings, creatives, new product launch, website development, ads, marketing & social media, AI tools, account health)
- **Website Development, ₹10,000 to ₹20,000:** its own panel in the ride, separate from the plans, with your sample websites. Touching a sample opens it
- **The ride starts by itself:** about a second after opening, the page rolls from the headline into the ride. Scrolling down makes it go on almost at once; a tap or scrolling up makes it wait. The times are `FIRST`, `SOON` and `AGAIN` in the `<script>`
- **The 3D shop (`#street`, right after the first screen):** a street at night with every shop shut, except the visitor's own, which lights up, rolls its shutter open and shows their name on the sign. Drag to turn it; tap it, or use the three buttons, to change what it sells (clothes, jewellery, home items: `goods()`). The page rolls to it by itself, stays about 8 seconds (`SHOP`), then goes on into the ride. It is drawn with WebGL (`var shop`); a device that can't draw it, or is very slow, gets the flat drawing `#night`.
- **The ride's last stop (`#again`):** a different 3D scene, a customer's front door in the morning (`home()`) and a delivery scooter carrying the visitor's name (`scooter()`). Tap to send it off; it comes back. Then "What should we work on first?" and the WhatsApp button. "Skip the ride" lands here.
- **After the ride the page keeps rolling (`rollOn`):** about 5 seconds after it reaches the delivery scene, by the ride or by "Skip the ride", it goes on down to the contact section at the ride's speed, slowing at each plan and heading (`READ`). A touch pauses it for 4 seconds; the Stop button (`#rollBtn`) holds it until Go. It never moves while someone is typing, has a panel open or has text selected, or when the device asks for less motion.
- **The shop in a phone (`#online`, after the plans):** a 3D phone with the visitor's own shop on its screen (`handset()`, `paintPhone()`). Tap it to go from shop to product to order. Leads to the website offer.
- All three are one canvas (`#stage`) that moves to whichever place is on screen (`moveTo`). Links such as `/#street`, `/#again` and `/#online` open straight at these places. Without 3D (`.no3d`), `#again` shows a still of the delivery and `#online` a sample website picture.
- **Green texture (`hl` and `mark`):** only on the one button or phrase that matters most on each screen. Don't add it everywhere, or it stops working
- **Only e-commerce / only a website / both together:** three buttons above the plans. "Both" shows each plan price plus the website price, and every WhatsApp message says what was chosen. Domain name and hosting are not included: the customer pays for those directly, and the page says so. Customers can also tick "Add a website too" inside a plan and at the end of the ride
- **Touch any panel to look inside:** every service panel and plan card has a green button (and the whole panel can be touched). It opens a window with the details, read from the comparison table
- 4 plans: **Basic ₹12,499 · Grow ₹17,999 · Plus ₹23,999 · Advanced ₹31,999** (30 days each, no GST added)
- **Free store check:** a seller pastes their store link and WhatsApp opens with it filled in. You reply with three things to improve. To stop the offer, delete the `id="check"` section and the links to `#check` (first screen, end of the ride, footer) and its question in the FAQ
- **Plan finder:** three questions, then the smallest plan that covers every answer, with a ready WhatsApp message
- Full feature comparison table
- How it works, Why choose us, FAQ
- Contact: Raghwendra (+91 72751 98910, raghwendrasingh408@gmail.com) and Shivam (+91 73984 45880, yesterdayinsance@gmail.com): call, WhatsApp and email
- **Hindi / English switch** in the header. The choice is remembered, and phones set to Hindi start in Hindi. On your own web address, add `?lang=hi` to the link to share the Hindi page
- Enquiry form that opens WhatsApp with the customer's details pre-filled (no server needed)

## The idea: you ride the growth line
One real 3D world runs behind the whole page: a growth line, 30 days long like every plan, over a city of day towers. It is drawn live with WebGL2 in `<canvas id="climbChart">`, with no libraries. The script block is titled **THE CLIMB**.

- **Hero:** the whole line and city, seen from the side. Move the mouse (or tilt an Android phone) to look around
- **Services:** the camera drops onto the line and the visitor rides it like a roller coaster. Each service is a billboard beside the track, and day numbers are painted on the track. The ride **moves slowly by itself** and lingers at each billboard. Any touch, click, key or scroll stops it at once, and it starts again a few seconds after the visitor lets go. **Stop / Go** holds it for as long as they like, and "Skip the ride" jumps to the plans
- **The end of the ride:** after the last billboard the track races to day 30, where giant gold letters stand. The visitor types their shop or brand name and it lights up with sparks. Then they can start on WhatsApp (name and chosen plan filled in) or save a tall picture of their name for their WhatsApp status, with the agency's name on it. The name stays only in the visitor's own browser, and also fills the enquiry form and the last button
- **A ready-made page for one customer:** on your own web address, add `?brand=Sharma+Kurtis` to the link and that customer finds their own name waiting at the top
- **Ride through a plan:** the Basic / Grow / Plus / Advanced buttons (also in the window that opens from every plan card) change the billboards to show everything inside that plan, ending with its price and a WhatsApp button
- **Plans to FAQ:** the camera circles the line to a new angle for every section
- **End:** it pulls back to show the whole climb, with each section pinned to its day
- **8D sound:** a button in the header, off by default. Music circles the listener's head, wind follows the scroll speed, and each new day plays a note. It is made live in the browser, with no audio files
- A 30-day ruler under the header shows which day the visitor has reached

**It adapts by itself:** picture sharpness drops if a phone is slow. Visitors who turn on "reduce motion" get a still version with a plain services list. Browsers without WebGL2 get a simpler flat line.

To change the shape of the line, edit `trend()` and the `wob` numbers. To change the hills and curves of the ride, edit `hill()` and `curve()` in **both** places (JavaScript and the `VS` shader text), because they must match.

## Common edits (all in `index.html`)
| What | Where to look |
|---|---|
| Agency name | Search for `Growvia` (logo, title, footer) |
| Prices / plan features | Section `id="plans"` (cards) and `id="compare"` (table). In the table, `Y` = ✓ and `N` = ✗ |
| Plan finder | It reads its limits from the comparison table (rows with `data-k`), so editing the table updates it. Prices come from `data-price` on the plan buttons |
| What each plan's ride shows | It reads the comparison table, so edit the table. `data-board` on a table row (0 to 8, but 4 is Website Development and has no rows, in the order of the services) says which billboard it appears on |
| Website price | `WEB_PRICE` in the `<script>` (used for every "both together" price), then search for `₹10,000 to ₹20,000` and `+ website (` : the panels, the form options and the same texts in the `HI` list |
| Sample websites | The `SITES` list in the `<script>`: name, type, picture and link. Pictures are in `samples/pics/` (640 × 400). Made-up brands live in their own folders in `samples/` and say "Sample website by Growvia Digital" at the top. M.com and DRYFT are real shops, so they are only linked |
| Green highlights | `--leaf` (buttons and edges) and `--weave` (the fine green texture) in the `<style>` block |
| Speed of the ride | `selfDrive()` in the `<script>`: `read` is the seconds spent at each billboard, `0.44` is the speed between them, and `AGAIN` is the wait before it restarts (in thousandths of a second) |
| Words at the end of the ride | Search for `id="rideWords"` and `id="summit"` in `index.html` (and the same sentences in the `HI` list for Hindi) |
| Agency name on the saved picture | It uses the `aria-label` of the logo link at the top of the page, so change the name there too |
| Hindi text | The `HI` list in the `<script>`: English on the left, Hindi on the right. If you change an English sentence on the page, change the same English text in this list too, or it will stay in English |
| Names, phone numbers & emails | Search for `Raghwendra` / `Shivam` / `7275198910` / `7398445880` / `@gmail.com` |
| Numbers that receive WhatsApp enquiries | Every WhatsApp button opens "Who do you want to chat with?" (`id="who"`). Change the number in its two rows; `WA_NUMBER` in the `<script>` must match the first row and the `wa.me` links |
| Picture and text shown when the link is shared | `preview.jpg`, and the `og:` lines at the top of `index.html`. They contain the starting price and the web address, so change those too |
| Colours (black & maroon theme) | CSS variables at the top of the `<style>` block (`--black`, `--maroon`, `--rose`, `--gold` …) |

## Put it online (free)
- **Cloudflare:** Compute → Workers & Pages → Create application → From Git repository → select this repo. Project name `growvia-digital` (must match `name` in `wrangler.jsonc`), no build command, deploy command `npx wrangler deploy`, production branch `claude/cool-turing-0wharr`. Every push then goes live by itself.
- `.assetsignore` lists the project files that are kept off the website.
- GitHub Pages does not allow business websites, so don't use it for this one.

## Visiting cards

One card for both of you, in `cards/` (not shown on the website). `print-card.pdf`: page 1 front, page 2 back. `print-gold-foil-layer.pdf` is only for a printer who does real gold foil.

- Finished size 85.6 × 54 mm (bank card size), 3 mm extra on each side for cutting.
- The NFC chip should open `https://growvia-digital.growviadigital.workers.dev/card`. The QR code opens the same page.
- That page is `card.html`. The saved contacts are in `contacts/`, so change a phone number or email in both places.
- If the agency name or web address changes, update `cards/make-cards.js` and make the files again before printing.
