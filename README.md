# Growvia Digital: agency website

A single-page, mobile-friendly website for an e-commerce & social media growth agency.
Everything (HTML, CSS, JS) is in **`index.html`**, so there is no build step.

## Sections
- Hero with marketplace/platform tags
- Services (account setup, listings, creatives, ads, social media, account health)
- 4 plans: **Basic ₹10,999 · Grow ₹15,999 · Plus ₹21,999 · Advanced ₹28,999** (30 days each, no GST added)
- Full feature comparison table
- How it works, Why choose us, FAQ
- Contact: Raghwendra (+91 72751 98910, raghwendrasingh408@gmail.com) and Shivam (+91 73984 45880, yesterdayinsance@gmail.com): call, WhatsApp and email
- Enquiry form that opens WhatsApp with the customer's details pre-filled (no server needed)

## Motion & 3D
- Hero: a rotating 3D globe of dots that spins faster as you scroll, a headline that rises word by word, and a dashboard that tilts in 3D with the mouse and scroll
- Marketplace and service tickers that run across the page and speed up while scrolling
- Sections fold in with 3D reveals; cards tilt under the mouse; prices and numbers count up
- Floating 3D cube and rings, a scroll progress bar, and a glowing border on the Plus plan
- Visitors who turn on "reduce motion" on their device get a calm, still version of the page

## Common edits (all in `index.html`)
| What | Where to look |
|---|---|
| Agency name | Search for `Growvia` (logo, title, footer) |
| Prices / plan features | Section `id="plans"` (cards) and `id="compare"` (table). In the table, `Y` = ✓ and `N` = ✗ |
| Names, phone numbers & emails | Search for `Raghwendra` / `Shivam` / `7275198910` / `7398445880` / `@gmail.com` |
| Number that receives form & plan enquiries | `WA_NUMBER` in the `<script>` at the bottom |
| Colours (black & maroon theme) | CSS variables at the top of the `<style>` block (`--black`, `--maroon`, `--rose`, `--gold` …) |

## Put it online (free)
- **GitHub Pages:** repo Settings → Pages → Deploy from branch → select the branch and `/ (root)`.
- **Netlify / Vercel:** drag-and-drop the folder, or connect this repo.
