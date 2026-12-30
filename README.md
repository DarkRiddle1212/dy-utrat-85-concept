# DY UTRAT 85 Salon & Spa — booking page concept

**Concept mockup — not the official website.** Prepared independently by Emmanuel to show how
Instagram interest and comment-section price questions could become clear WhatsApp booking requests.
It has not been endorsed or adopted by DY UTRAT 85 Salon & Spa, and nothing in it should be
presented as the salon's live site until the business has reviewed and approved it.

- **Live preview (GitHub Pages):** https://darkriddle1212.github.io/dy-utrat-85-concept/
- **Repository:** https://github.com/DarkRiddle1212/dy-utrat-85-concept

---

## 1. The deliverable

**`index.html`** (about 811 KB) is the whole site in one file:

- one page: HTML, CSS and JavaScript are inline;
- fonts and photographs are base64-embedded — **zero external requests** on load;
- works from a local file, a USB stick, or any static host.

Everything else in this folder is source material for editing and rebuilding; it is **not** needed
for hosting.

```
dy-utrat-85-concept/
├─ index.html                  ← the deployed file
├─ .nojekyll                   tells GitHub Pages to serve files as-is
├─ README.md
├─ _src/                       source before inlining (edit here, then rebuild)
│  ├─ index.template.html      markup, with __TOKENS__ for CSS/JS/images/links
│  ├─ base.css                 tokens, reset, type, header, buttons, notices
│  ├─ sections-a.css           hero, ribbon, services ledger, process
│  ├─ sections-b1.css          bridal & henna, deposit, visit & contact
│  ├─ sections-b2.css          booking form/ticket, footer, mobile bar, motion
│  ├─ app.js                   language toggle, form validation, preview, WhatsApp submit
│  └─ build.py                 assembles everything into ../index.html
├─ assets/                     optimised stand-in photos (WebP)
│  ├─ henna-hero.webp          1000×1500
│  └─ henna-bridal.webp        780×1040
└─ fonts/                      WOFF2 latin subsets (SIL Open Font License)
   ├─ cormorant-normal-latin.woff2
   ├─ cormorant-italic-latin.woff2
   └─ manrope-normal-latin.woff2
```

---

## 2. Design direction — "Espresso, camel gold & cream editorial"

A dark espresso cover with warm golden light, an oversized high-contrast serif headline and one
camel-gold italic accent word; cream pill buttons with circular arrow badges, thin circular linework
and an orbiting badge. Cream reading sections alternate with dark ones so the page reads like a
boutique beauty editorial rather than a typical salon template.

| Token | Hex | Used for |
| --- | --- | --- |
| Espresso / deep | `#17100C` / `#0E0906` | hero, bridal, deposit, booking and footer grounds |
| Espresso soft / cocoa | `#251911` / `#33231A` | raised dark panels, open treatment panel, hovers |
| Camel / light / deep | `#D8AD80` / `#EFD2AF` / `#7E522E` | italic display accents, eyebrows, rings, marquee, focus rings on light |
| Cream / soft / deep | `#F4EDE2` / `#FBF7F0` / `#E9DFD0` | light grounds, services, visit, ticket, header pill |
| Ink / soft | `#1C140F` / `#5E4D41` | body text and secondary text on cream surfaces |

- **Type:** *Cormorant Garamond* (variable serif, roman + italic) for display and *Manrope* (variable
  sans) for body and UI. Both are embedded as latin-subset WOFF2 files (three faces in total).
- **Layout:** hero split between a masked three-line headline and a warm duotone portrait inside a
  thin gold ring with an orbiting SVG badge, floating booking slip and stand-in label; a three-column
  numbered strip (01 / 02 / 03) with vertical separators; a camel-and-cream service ribbon; a cream
  treatments ledger that opens into a dark detail panel; an espresso bridal/henna spread with a
  drawn line-art seal medallion; a dark deposit section written as a *proposed* flow with a stamp; a
  cream visit/contact panel with an orbit; an espresso booking section carrying a cream paper
  ticket with a live message preview; and a footer ribbon.
- **Motifs:** circular linework, thin rings and dashed orbits, seals, stamps, film grain and ledger
  numbering — all original line-art, no icon fonts and no emoji.
- **Motion:** see the list below; every animation is CSS/IntersectionObserver-based, hover effects
  are gated behind `(hover: hover) and (pointer: fine)`, and `prefers-reduced-motion: reduce`
  disables movement and shows all content immediately.

### Animation inventory

- **Global:** thin scroll-progress bar along the top edge; sticky header that switches to a denser
  scrolled state past 24 px; pulsing "concept mockup" dot; smooth anchor scrolling.
- **Hero entrance (staggered on load):** eyebrow and masked headline lines rise word-block by word-block;
  copy, buttons and notes fade up; the portrait stage rises and unmasks; the gold ring and dashed
  orbit scale in; the booking slip slides in and then floats gently.
- **Ambient / looping:** slow-drifting warm glows and ray shimmer behind the hero, bridal and contact
  areas; film grain; a spinning dashed hero ring; a slowly orbiting badge; a rotating circular seal
  whose petals draw on scroll (`sealDraw`); a gently breathing bridal ring and seal; a floating
  deposit stamp; the service ribbon and footer marquee scroll continuously.
- **Pointer & scroll:** pointer-tracked warm glow layer in the hero (fine pointers only); soft
  scroll parallax on the hero portrait and bridal frame; heading words reveal one after another via
  word masks; lists and grids stagger in; side visuals slide in from the right; the bridal seal
  strokes draw as it enters; a post-scroll safety net reveals anything left above the fold after
  fast scrolling.
- **UI transitions:** accordion panels animate open/closed with their content and artwork sliding
  in; buttons, cards, links, arrows and orbs have hover/press micro-motion; language toggle pill and
  Hausa notice animate; form preview, errors and the WhatsApp result panel transition in; mobile
  action bar slides out of the way around the booking section.

### Sections on the page

1. Concept bar (persistent) + header with nav, EN / HA draft toggle and "Book a visit".
2. Hero with booking-slip overlay and direct WhatsApp / call links.
3. Camel-and-cream service ribbon (slow marquee, repeated again above the footer).
4. **Treatments** — `<details>` ledger for Henna, Facial, Hydra Facial, Spa, Hair, Pedicure; each
   shows "Price confirmed on booking" plus a Book button (preselects the treatment in the form and
   scrolls to it) and an Ask link (opens WhatsApp with a treatment-specific question).
5. **How booking works** — three steps plus an illustrative message card.
6. **Bridal & henna (Lalle)** — occasion-led guidance, "Start a henna booking", "Ask about bridal
   henna" and a consent note about client photographs.
7. **Deposit & no-show reduction — proposed flow** — explicitly marked as an option for the salon to
   approve; states that no deposit amount appears on the concept.
8. **Visit & contact** — address, directions link, WhatsApp / call / Instagram panel.
9. **Booking form** — name, treatment, preferred date, preferred time, optional note; live preview.
10. **Footer** — concept note, what the demo does, pilot offer, approval list, imagery/Hausa/design
    notes and credits.
11. Fixed mobile action bar (Book / WhatsApp / Call) that hides while the booking form is in view.

---

## 3. Verified facts used (and nothing else)

- Business name: **DY UTRAT 85 Salon & Spa**
- Address: **72 Lamido Road, Nassarawa GRA, Kano, Nigeria**
- Business lines: **0802 303 0304**, **0806 125 6325**
- WhatsApp: **+234 802 303 0304** (`wa.me/2348023030304`)
- Instagram: **@dy_utrat_85_salon_spa**
- Services: **Henna, Facial, Hydra Facial, Spa, Hair, Pedicure**
- Pilot offer: **₦180,000 setup + ₦35,000/month maintenance, live in 7 days**

Nothing else is asserted as fact. Prices and deposits are always deferred to the salon; there are no
invented reviews, ratings, client counts, opening hours, awards, staff names or deposit figures.

---

## 4. Concept-only — awaiting business approval before launch

| Item | Current state in the concept | Needed before launch |
| --- | --- | --- |
| **Photographs** | Two Pexels stand-ins (IDs 31563147 and 34638926), labelled on-page "Stand-in concept photo · Pexels stock · not the salon's work" | Salon's own photos with permission; any client photos only with each client's written consent. Replace `assets/henna-*.webp` (or the `<img>` sources), remove the on-page stand-in labels and the Pexels credit in the footer. |
| **Hausa wording** | Draft labels behind the "HA · draft" toggle, with a notice that the business must approve final wording | Native-speaker / business review of every string in `HA_DRAFT` in `_src/app.js`; then rename the toggle and update the notice. Some content (WhatsApp preview, messages) intentionally stays in English. |
| **Services, order and prices** | The six verified treatment names with "Price confirmed on booking" | Salon's real service list, order and approved prices. |
| **Deposit & no-show policy** | Shown as a *proposed* flow only; no amount or payment details | Salon's decision, approved amount and wording; the page does not take payments. |
| **Opening hours** | Not listed; page says to confirm hours with the salon | Approved hours (and Ramadan / holiday variations). |
| **Pilot offer** | ₦180,000 setup + ₦35,000/month maintenance, live in 7 days | Confirm the figures are current before sending to the prospect. |
| **Contact details** | As supplied | Confirm the WhatsApp number is the one the salon answers bookings on. |
| **Launch features mentioned in the footer** | Described as belonging to the proposed setup, not built in this static demo | If requested: approved prices, deposit option, WhatsApp confirmation, reminders, enquiry tracker. |

Credits currently in the footer: Pexels photo IDs 31563147 and 34638926; Cormorant Garamond & Manrope
under the SIL Open Font License.

---

## 5. How booking works

1. The visitor picks a treatment (directly in the form or via a **Book** button elsewhere, which
   preselects it and scrolls to the form) and fills in:
   **name, service, preferred date, preferred time, optional note**.
2. The form validates on submit — name (at least 2 characters), service chosen, date today or later,
   time chosen. Problems appear as inline messages under each field, a short summary above the submit
   button, and focus moves to the first field that needs attention. The message preview in the
   neighbouring ticket updates as the visitor types.
3. On a valid submit the page opens WhatsApp (`https://wa.me/2348023030304?text=…`) in a new tab with
   a pre-written message:

   ```
   Hello DY UTRAT 85 Salon & Spa, I'd like to request a booking.

   Name: {name}
   Treatment: {service}
   Preferred date: {weekday, d month yyyy}
   Preferred time: {h:mm AM/PM}
   Note: {note — omitted when blank}

   Please confirm availability and the final price.
   ```

   The visitor reviews the message and taps send in WhatsApp. A confirmation panel appears with a
   fallback link in case the pop-up was blocked.
4. **Nothing is stored or transmitted by the page itself.** There is no backend, no cookie/storage
   use, no analytics, and no payment step. The booking is only a request until the salon replies.

`wa.me` opens the WhatsApp app on a phone and WhatsApp Web / Desktop on a computer (or prompts to
sign in); the visitor always has to press send. Behaviour on the day depends on the device's WhatsApp
setup.

---

## 6. Hosting and sending it

**This project is already deployed on GitHub Pages.** The public repository
`https://github.com/DarkRiddle1212/dy-utrat-85-concept` serves `index.html` from the `main` branch
(root, legacy Pages build with `.nojekyll`) at
**https://darkriddle1212.github.io/dy-utrat-85-concept/**.

To update the live page:

```powershell
cd "C:\Users\HT COMPUTERS\Desktop\new work\dy-utrat-85-concept"
python _src\build.py
git add -A
git commit -m "Describe the change"
git push
```

GitHub Pages rebuilds automatically after each push (usually under a minute). If the GitHub CLI is
installed, `gh auth login` and `gh auth setup-git` keep HTTPS pushes authenticated; otherwise Git
Credential Manager prompts for GitHub sign-in.

The page is fully static, so any other web host works too. Upload `index.html` (or the whole
folder; the other files are unused at runtime but harmless).

**Other option — Netlify Drop (free HTTPS)**
1. Go to `https://app.netlify.com/drop`.
2. Drag the `dy-utrat-85-concept` folder (or just `index.html`) onto the page.
3. Netlify gives you a URL such as `https://random-name.netlify.app`. Rename the site under
   *Site configuration → Change site name* to something like `dy-utrat-85-concept`.
4. Open the URL on a phone and desktop to check, then send it.

**Other option — Cloudflare Pages**
1. Sign in at `https://dash.cloudflare.com` → *Workers & Pages* → *Create* → *Pages* →
   *Upload assets*.
2. Name the project, upload the folder containing `index.html`, and *Deploy site*.

**Already set up — GitHub Pages (manual recreation)**
1. Create a public repository and push these files to `main` with `index.html` at the root.
2. *Settings → Pages → Build and deployment*: source *Deploy from a branch*, branch `main`, folder
   `/ (root)` → Save. The URL appears at the top of the Pages settings after a minute or two.

**Other option — existing hosting / cPanel**
Upload `index.html` into the public web root (or a subfolder such as `/concept/`).

**Before you send the link**
- Replace the stand-in photos with approved salon imagery and update the labels and footer credit.
- Get the Hausa draft reviewed, or leave the toggle labelled "draft".
- Confirm the pilot figures and contact details.
- Keep the concept bar and footer notice in place until the business signs off and formally adopts
  the site; only then would they be removed.

**Sending it on WhatsApp:** share the hosted URL with a short note such as
"Here's the concept booking page I mentioned — it's a mockup, not your live site. Try the booking
form on your phone." Opening `index.html` locally is fine for your own preview, but the link you send
to the business should be the hosted URL, because `file://` paths do not work on other people's
phones. WhatsApp's in-app browser should render the page's layout and links; the "Open WhatsApp"
button opens WhatsApp itself with the message ready to send.

---

## 7. Editing and rebuilding

1. Edit files in `_src/` (markup in `index.template.html`; Hausa draft strings in `app.js` under
   `HA_DRAFT`; colours and type at the top of `base.css`).
2. Rebuild from any directory:

   ```powershell
   python "C:\Users\HT COMPUTERS\Desktop\new work\dy-utrat-85-concept\_src\build.py"
   ```

   Python 3 standard library only. The script inlines CSS, JS, fonts and images and stops with an
   error if any `__TOKEN__` placeholder is left unreplaced.
3. To use real photos, replace `assets/henna-hero.webp` and `assets/henna-bridal.webp` (or change the
   filenames in `build.py`), then rebuild.

---

## 8. What was tested — and what was not

Tested in headless Google Chrome (via Puppeteer) against the built `index.html`:

- **Layouts:** 320, 360, 390, 414, 768, 1024, 1280 and 1440 px wide. No horizontal overflow in any
  state (default, all treatments open, Hausa notice showing, form filled and submitted). No console
  or page errors. All three embedded font faces load.
- **Self-containment:** 7 requests, all local/data; **0 external requests**; no `<script src>` or
  external stylesheets.
- **Links:** every `wa.me` link targets `2348023030304` with a correctly percent-encoded message;
  both call numbers present as `tel:` links; Google Maps link built from the verified address;
  Instagram link points to `@dy_utrat_85_salon_spa`; all new-tab links carry
  `rel="noopener noreferrer"`.
- **Interaction (38 checks passed):** services ledger exclusivity, Book preselection and focus,
  bridal CTA preselection, EN ↔ HA draft toggle (labels change, notice appears/hides, service values
  and outgoing message stay in English), validation (empty submit, short name, past date, missing
  service/time, error focus, clearing), live preview, time formatting (00:05, 12:00, 13:45), date
  formatting, optional note included/omitted, full submit capturing the opened URL and decoding it
  back to the exact expected message including `'` `(` `)` `!` `*` and newlines, fallback link,
  stale-result hiding on edit, nav active state, scroll reveals.
- **Mobile & accessibility (28 checks passed):** mobile booking flow, 44 px minimum tap targets at
  390 px, mobile bar shown/hidden around the booking section, keyboard first Tab hits the visible
  skip link, labels on all fields, one `h1` with no heading-level skips, no duplicate IDs, landmark
  regions, descriptive alt text, `prefers-reduced-motion` shows all content with seal and stamp
  static.
- **Motion & redesign (19 extra checks passed):** no unreplaced build tokens; no leftover font references;
  no remote script/link/image tags; all seven section `h2`s split into word masks with heading text
  intact; hero title and entrance elements settle visible; stagger indices assigned; scroll-progress
  bar and scrolled header state update; pointer glow tracks the cursor; after a full scroll every
  reveal, split word and stagger child is in and visible; looping animations active (`sealDraw`,
  ribbon marquee, footer marquee, orbit spin); reduced motion shows split words, stagger children and
  hero copy immediately with no transforms and `scroll-behavior: auto`; zero console/page errors.
- **Visual review:** screenshots at 1440, 1024, 768, 390 and 320 px (full pages, hero and each
  section), including error, result and Hausa states.
- **Live GitHub Pages deployment:** the served `index.html` was byte-identical to the local build
  (matching SHA-256 `7076e53b130a…`, `text/html; charset=utf-8`, 810,972 bytes). 18/18 checks
  passed against the live URL: HTTP 200, no failed requests, all three fonts and both photos loaded,
  reveals and seal animation ran, strict WhatsApp link encoding, Book Spa preselection, a full live
  booking submit decoding to the exact message, EN/HA toggle, and no overflow or console errors on
  desktop and mobile.

**Not tested:** physical iOS/Android devices, Safari/Firefox, real WhatsApp delivery (the URL was
verified by decoding its text, not by sending a message), and screen-reader output. A quick check on
an actual phone before sending it to the business is recommended.

---

## 9. Known limits of the concept

- It is a static demo: nothing is saved, no slot is reserved, no payment is collected.
- The WhatsApp message is only a request; the salon confirms availability and the final price.
- The stand-in photos are illustrative stock, not the salon's work.
- Hausa labels are a draft for review and are not claimed to be perfect Hausa.
