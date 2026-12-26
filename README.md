# Growvia Digital: agency website

A single-page, mobile-friendly website for an e-commerce & social media growth agency.
Everything (HTML, CSS, JS) is in **`index.html`**, so there is no build step.

## Sections
- Hero with the full 3D growth line, then a ticker tape of marketplaces and services
- Services (account setup, listings, creatives, ads, social media, account health)
- 4 plans: **Basic ₹10,999 · Grow ₹15,999 · Plus ₹21,999 · Advanced ₹28,999** (30 days each, no GST added)
- Full feature comparison table
- How it works, Why choose us, FAQ
- Contact: Raghwendra (+91 72751 98910, raghwendrasingh408@gmail.com) and Shivam (+91 73984 45880, yesterdayinsance@gmail.com): call, WhatsApp and email
- Enquiry form that opens WhatsApp with the customer's details pre-filled (no server needed)

## The idea: the page is a growth chart
- One 3D growth line, 30 days long like every plan, runs behind the whole page (`<canvas id="climbChart">`, drawn by the script block titled **THE CLIMB**)
- Hero: the full line. Scrolling dives to day 1 and follows the line up. The end pulls back to show the whole climb, with each section pinned to it
- A 30-day ruler under the header shows which day the visitor has reached
- The four plans stand as a staircase with a line running over them, and the four steps are drawn as real stairs
- The line dims behind small text, and visitors who turn on "reduce motion" get a still version
- To change the shape of the line, edit `trend()` and the `wob` numbers in the script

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
