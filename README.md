# Growvia Digital: agency website

A single-page, mobile-friendly website for an e-commerce & social media growth agency.
Everything (HTML, CSS, JS) is in **`index.html`**, so there is no build step.

## Sections
- Hero with marketplace/platform tags
- Services (account setup, listings, creatives, ads, social media, account health)
- 4 plans: **Basic ₹10,999 · Grow ₹15,999 · Plus ₹21,999 · Advanced ₹28,999** (30 days each, no GST added)
- Full feature comparison table
- How it works, Why choose us, FAQ
- Contact: Raghwendra Singh (+91 72751 98910) and Shivam Rastogi (+91 73984 45880), call + WhatsApp
- Enquiry form that opens WhatsApp with the customer's details pre-filled (no server needed)

## Common edits (all in `index.html`)
| What | Where to look |
|---|---|
| Agency name | Search for `Growvia` (logo, title, footer) |
| Prices / plan features | Section `id="plans"` (cards) and `id="compare"` (table). In the table, `Y` = ✓ and `N` = ✗ |
| Names & phone numbers | Search for `Raghwendra` / `Shivam` / `7275198910` / `7398445880` |
| Number that receives form & plan enquiries | `WA_NUMBER` in the `<script>` at the bottom |
| Colours (navy blue & beige theme) | CSS variables at the top of the `<style>` block (`--navy-…`, `--beige-…`, `--sand`, `--bronze` …) |

## Put it online (free)
- **GitHub Pages:** repo Settings → Pages → Deploy from branch → select the branch and `/ (root)`.
- **Netlify / Vercel:** drag-and-drop the folder, or connect this repo.
