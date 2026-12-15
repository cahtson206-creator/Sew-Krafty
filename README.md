# SEW KRAFTY — One-Page Website

A complete, responsive one-page website for **SEW KRAFTY**, a Papua New Guinean-owned tailoring and garment production business in Port Moresby, established in 2020.

Built with plain HTML, CSS and JavaScript. No frameworks, no build tools, no dependencies except Google Fonts.

---

## 1. What is included

```
index.html                  The full one-page site
css/styles.css              All styling (mobile-first, responsive)
js/main.js                  CONFIG block + all interactions
assets/favicon.svg          Browser / app icon
assets/images/og-image.jpg  Social sharing image (1200 × 630)
robots.txt                  Search engine rules
sitemap.xml                 Single-page sitemap
README.md                   This file
```

The site contains: sticky header, hero, about, services, portfolio with filters and a keyboard-accessible lightbox, who we serve, 5-step ordering process, why choose us, FAQ accordion, order form with WhatsApp/email hand-off, contact section, footer and a floating WhatsApp button.

---

## 2. Edit these before publishing (in order)

### A. Business details — `js/main.js` (top of the file)

Open `js/main.js` and edit the `CONFIG` object. **Every** WhatsApp button, phone link, email link, social link and the order form read from this one block.

```js
const CONFIG = {
  whatsappNumber: "67578178024",   // country code + number, digits only
  phoneDisplay: "78178024",        // how the number appears on the page
  email: "hello@sewkrafty.com",    // PLACEHOLDER — replace this
  socials: {
    facebook: "",
    instagram: "",
    tiktok: ""
  },
  defaultMessage: "Hello SEW KRAFTY, I would like to enquire about an order."
};
```

- `whatsappNumber` is already set to `67578178024` (PNG country code 675 + 78178024).
- Replace `email` with the real address. It is a placeholder in this build.
- Add full social profile URLs when ready, for example `https://www.facebook.com/yourpage`. Leave `""` and that icon stays hidden automatically. If all three are empty, the whole social row is hidden and the “coming soon” note is shown.
- If the WhatsApp number ever changes, only edit `whatsappNumber` and `phoneDisplay`. Do not edit each link individually.
- **Also update the `email` and `telephone` inside the `LocalBusiness` JSON-LD block in `index.html`** if either changes. Search-engine data is read from that block, so it is not filled in from `CONFIG`.

### B. Domain name — several files

The site uses `https://www.sewkrafty.com/` as a placeholder domain. Replace it everywhere with the real domain **before** submitting to Google:

| File | What to update |
|---|---|
| `index.html` | `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`, `@id`, `image` |
| `robots.txt` | The `Sitemap:` URL |
| `sitemap.xml` | `<loc>` (and `<lastmod>` if you like) |

Use one consistent version of the domain (with or without `www`) and keep it the same everywhere.

### C. Social sharing image

`assets/images/og-image.jpg` is a generated branded placeholder (1200 × 630), not a photo. You can keep it or replace it with a real photo of your work at the same path and size. If you change the filename, update the `og:image` and `twitter:image` tags in `index.html`.

### D. Portfolio photos

The gallery currently uses custom SVG/CSS artwork so the site looks finished before photography is ready. Replace the placeholders with real photos of your work. Instructions are in section 4 below.

### E. FAQ answers

The five answers in the FAQ are **sample wording**, marked with an HTML comment in `index.html` and listed in section 5. Review lead times, fabric terms and alteration conditions, then edit them to match how the business actually works.

### F. Prices

No real prices are published. Where pricing is mentioned, the site says **“Price on request”**. See section 6 before adding prices.

---

## 3. Editing page content

All page content lives in `index.html`. Search for the section heading to find it quickly.

| Section | Search for |
|---|---|
| Page title / meta description | `<title>` and `name="description"` |
| Hero | `class="hero"` |
| About | `id="about"` |
| Services | `id="services"` |
| Portfolio | `id="work"` |
| Who we serve | `id="serve"` |
| How to order | `id="process"` |
| Why choose us | `id="why"` |
| FAQ | `id="faq"` |
| Order form | `id="order"` |
| Contact | `id="contact"` |

- **Phone number** and **email** are written into the HTML as initial text, then replaced automatically from `CONFIG` when the page loads. Edit only `CONFIG` for contact details (plus the JSON-LD `telephone` / `email` noted in 2A).
- **WhatsApp buttons** use `data-wa` and optionally `data-wa-message="..."`. The JavaScript builds the final `wa.me` link with the pre-filled message. Edit the message text in the HTML if you want it to say something different.
- **Navigation** links are listed at the top of `index.html` and repeated in the footer. If you add a new section, add its `id` and a matching nav link.
- **Copyright year** updates automatically via `data-year`.

---

## 4. Replacing portfolio placeholders with real photos

Each gallery tile currently looks like this:

```html
<button class="tile__open" type="button" data-lightbox data-category-label="Bridal" aria-label="View larger: Wedding gown">
  <span class="tile__art">
    <span class="tile__num" aria-hidden="true">01</span>
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><use href="#art-gown"></use></svg>
    <span class="tile__hint" aria-hidden="true">View</span>
  </span>
</button>
```

### Step 1 — Add photos to `assets/images/`

Create the folder if it does not exist. Use clear, lowercase filenames:

```
assets/images/
  wedding-gown.jpg
  flower-girl-dress.jpg
  children-formal-dresses.jpg
  group-outfits.jpg
  tailored-patterned-shirt.jpg
  mens-shirts.jpg
  bulk-sports-shirts.jpg
  sports-shorts.jpg
  packaged-apparel.jpg
```

**Recommended:** portrait orientation, 4:5 ratio (e.g. 1200 × 1500 px or 800 × 1000 px), JPG or WebP, under ~300 KB each. Compress images before uploading (Squoosh, TinyPNG, or similar).

### Step 2 — Replace only the `<svg>` line

Keep the button, the `.tile__art` wrapper, `.tile__num` and `.tile__hint`. Replace the SVG with:

```html
<img src="assets/images/wedding-gown.jpg"
     alt="Bespoke ivory wedding gown with a fitted bodice and full skirt"
     width="800" height="1000" loading="lazy">
```

Do this for each tile. Keep the `data-category` on the `<li>` (one or more of `bridal`, `tailoring`, `bulk`, `printing`) and update:

- the **`alt` text** to describe the garment, colours and occasion (do not write “image of”);
- the **caption** in `.tile__title`;
- the **category label** in `.tile__cat` if needed;
- the **`aria-label`** on the button (“View larger: …”).

The lightbox automatically clones the image from the tile, so real photos will open in the lightbox too. The `.tile__art > img` CSS already handles cropping and the lightbox uses `object-fit: contain`.

### Step 3 — Check the look

Open the page and test every filter. Each tile should appear in the right filter(s). The “Showing X pieces” counter updates automatically.

---

## 5. Editing the FAQ (sample answers)

The FAQ answers are **editable samples**, not confirmed business policy. They are marked in `index.html` with:

```html
<!-- SAMPLE FAQ ANSWERS ... -->
```

| Question | What to review |
|---|---|
| Do I supply my own fabric? | Your real fabric policy, sourcing options and whether a fabric deposit is required. |
| How long does an order take? | Replace the sample “a few weeks” guidance with realistic lead times for single and bulk orders. |
| Do you take bulk orders? | Confirm minimum quantities and how bulk quotes are prepared. |
| Do you do alterations? | Confirm what alterations you accept and how items should be brought in. |
| How do I get a quote? | Confirm what information you need and how quickly you reply. |

Edit the `<p>` inside each `.faq__panel-inner`. Do not add prices unless they are final and approved.

---

## 6. Adding prices later

The site deliberately avoids invented prices. Current wording is **“Price on request”**:

- in each service card: `<span class="price-note">Price on request</span>`;
- in some FAQ answers;
- in the form note: “Prices are confirmed after we discuss your order.”

When you are ready to publish real pricing:

1. Replace the `price-note` text in each service card, e.g. `From PGK 250`.
2. Update or remove “Price on request” from the FAQ answers and hero meta if it no longer applies.
3. Keep prices consistent with what is quoted on WhatsApp.
4. Update the JSON-LD `priceRange` if you want a public range (currently `"Price on request"`).
5. If you need a full price list, add a simple section in `index.html` between Services and Portfolio, using the existing `.service-card` or a table styled with the site tokens.

Do not publish prices you are not ready to honour.

---

## 7. How the order form works

The form is **front-end only**. There is no backend, no database and no email server.

1. The customer fills in the form.
2. JavaScript validates the fields and builds a clear order summary.
3. The form is replaced by a confirmation panel. **Nothing has been sent yet.**
4. The customer chooses:
   - **Send via WhatsApp** — opens WhatsApp with the full order details pre-filled, addressed to `CONFIG.whatsappNumber`.
   - **Send via Email** — opens their email app with a pre-filled subject and body, addressed to `CONFIG.email`.
5. The customer presses send inside WhatsApp or their email app.

If you later want messages delivered automatically to an inbox, use a form service such as Formspree or Netlify Forms. That would require changing the form markup and JavaScript; the current setup intentionally avoids third-party dependencies.

**Privacy note:** the form does not store or transmit data by itself. The customer sends the details through their own WhatsApp or email app. The page includes a short note about this.

---

## 8. Accessibility & motion

The site includes:

- semantic landmarks (`header`, `main`, `section`, `nav`, `footer`);
- a “Skip to main content” link;
- visible focus styles on light and dark backgrounds;
- labelled form fields, inline errors and `aria-invalid`;
- a real `<dialog>` lightbox with Escape/arrow-key support and focus return;
- FAQ buttons with `aria-expanded` / `aria-controls`;
- decorative SVGs hidden from screen readers;
- `prefers-reduced-motion` support: animations and smooth scrolling are disabled;
- mobile menu that makes the page behind it inert while open;
- text and background colours chosen for readable contrast.

When adding real photos, **always write meaningful alt text**. If a photo is purely decorative, use `alt=""`.

---

## 9. Palette, fonts & design tokens

### The six-colour palette

SEW KRAFTY uses one fixed palette, plus white and a soft ink for text. The eight core variables are defined **once** in `:root` at the top of `css/styles.css`:

```css
--teal: #6FC7BE;
--slate: #4F718D;
--purple: #6E6A9E;
--coral: #F27A7A;
--peach: #F7B99A;
--cream: #F9DFBE;
--white: #FFFFFF;
--ink: #2B2B33;
```

| Token | Hex | Colour name | Main use |
|---|---|---|---|
| `--teal` | `#6FC7BE` | Teal | Secondary button accents, focus states, floating WhatsApp button, accents, footer contact-link underline on hover |
| `--slate` | `#4F718D` | Slate Blue | Headings, logo text, filter outlines, footer background, hero panel |
| `--purple` | `#6E6A9E` | Muted Purple | Section labels, primary-button hover, FAQ and form accents, link hover |
| `--coral` | `#F27A7A` | Coral | Primary buttons and WhatsApp CTAs (with Ink text for contrast), active filter, service/process/contact accents, footer link underline on hover |
| `--peach` | `#F7B99A` | Soft Peach | End of the hero gradient, service/process accents, panel details |
| `--cream` | `#F9DFBE` | Warm Cream | Main and alternating section backgrounds, footer details and borders |
| `--white` | `#FFFFFF` | White | Header, cards, form fields, text on Slate/Purple and labels on Cream |
| `--ink` | `#2B2B33` | Ink | Body copy, icons on light accents, print text |

All other colours in `css/styles.css` are transparent or semi-transparent overlays built from these eight values (for example `rgba(43, 43, 51, 0.78)` for muted ink text, or `rgba(111, 199, 190, 0.22)` for soft teal fills).

### Where each colour is applied

| Element | Colour rules | CSS selector(s) |
|---|---|---|
| Page background and sections | Cream and white alternate; section classes are on each `<section>` in `index.html` | `.section--cream`, `.section--white`, `body` |
| Headings and body copy | Slate Blue headings; Ink body copy; purple italic emphasis and section labels | `h1`–`h4`, `.h2 em`, `.eyebrow`, `body` |
| Header | White background, Slate Blue logo, 3 px rule cycling all six colours in palette order | `.site-header`, `.site-header::after`, `.logo` |
| Hero | Cream → Peach gradient with low-opacity Teal, Purple and Coral weave shapes; label uses a white backing for readable Purple text | `.hero`, `.hero__weave`, `.hero__eyebrow` |
| Primary buttons / WhatsApp CTAs | Coral background, Ink text for accessible contrast; Muted Purple on hover with white text | `.btn--primary` |
| Secondary buttons / links | Teal outline or underline, Ink label, hover Slate Blue | `.btn--secondary`, `.text-link` |
| Service cards | White cards; top border and icon circle cycle Teal → Slate → Purple → Coral → Peach | `.service-card`, `.service-card:nth-child(5n + n)` |
| Portfolio | Cream/Peach artwork panels, Slate illustrations, Purple labels; filters are Slate outlined with Coral active state | `.tile__art`, `.filter`, `.filter.is-active` |
| Process steps | Number markers cycle all five accents: Teal, Slate, Purple, Coral, Peach | `.step:nth-child(5n + n)`, `.step__num` |
| FAQ | White card on Cream, Purple top accent and icons, Teal focus ring | `.faq__list`, `.faq__icon`, `:focus-visible` |
| Order form | White card on Cream with Teal top accent and Teal field focus; errors use Purple text with Coral border/tint | `.order__card`, `.field input:focus`, `.field__error` |
| Contact | White cards on Cream with Teal/Slate/Purple/Coral top accents | `.contact__block:nth-child(4n + n)` |
| Footer | Slate Blue background, white text for readable contrast, Cream details; Coral and Teal link underlines on hover | `.site-footer`, `.footer__links a:hover`, `.footer__contact a:hover` |
| Floating WhatsApp | Teal circle with Ink icon; hover Slate Blue | `.fab` |
| Lightbox | Slate panel, white text for readable contrast, Cream/Peach artwork | `.lightbox`, `.lightbox__art` |

### Changing the palette

1. **Core colours — `css/styles.css`, `:root` (top of file).** Edit the eight hex values. Keep each variable defined once.
2. **Woven pattern colours — `css/styles.css`, `:root`.** The weave tokens (`--weave-teal`, `--weave-purple`, `--weave-coral`, `--weave-cream`) are inline SVG data URIs. Their hex colours are percent-encoded (`%236FC7BE`, `%236E6A9E`, `%23F27A7A`, `%23F9DFBE`). Update these too if you change a core colour.
3. **Transparent overlays — `css/styles.css`.** Search for `rgba(` and replace the matching red, green and blue numbers if you introduce a different palette:
   - Ink `#2B2B33` → `43, 43, 51`
   - Teal `#6FC7BE` → `111, 199, 190`
   - Slate `#4F718D` → `79, 113, 141`
   - Purple `#6E6A9E` → `110, 106, 158`
   - Coral `#F27A7A` → `242, 122, 122`
   - Peach `#F7B99A` → `247, 185, 154`
   - Cream `#F9DFBE` → `249, 223, 190`
4. **Browser bar colour — `index.html`.** Update `<meta name="theme-color" content="#F9DFBE">`.
5. **Favicon — `assets/favicon.svg`.** Recolour the cream background, Teal/Purple diamonds and Slate `SK` letters.
6. **Social sharing image — `assets/images/og-image.jpg`.** This is a raster (JPG) file, so it cannot read CSS variables. Regenerate or replace it at 1200 × 630 with the new colours.

The inline SVG icons and portfolio artwork in `index.html` use `currentColor`, so they inherit the palette automatically from CSS.

### Section backgrounds

The homepage alternates Cream and White sections, with the FAQ, order and contact areas kept on Cream so their white cards stand out. To change a section background, edit the `section--cream` / `section--white` class on that `<section>` in `index.html`:

- Hero — gradient
- About (`#about`) — white
- Services (`#services`) — cream
- Portfolio (`#work`) — white
- Who we serve (`#serve`) — cream
- Process (`#process`) — white
- Why SEW KRAFTY (`#why`) — cream
- FAQ (`#faq`), Order (`#order`), Contact (`#contact`) — cream with white cards

### Typography

Fonts are loaded from Google Fonts:

- **Cormorant Garamond** — headings and serif details
- **Jost** — body text, labels and buttons

The site falls back to Georgia / Segoe UI if Google Fonts is unavailable. Font stacks, spacing and motion easing are also CSS variables in `:root`: `--serif`, `--sans`, `--container`, `--gutter`, `--header-h` and `--ease`.

### Contrast notes

- Body copy uses Ink (`#2B2B33`) on white, cream, peach and teal-tinted surfaces.
- Ink text on Coral buttons and white text on Slate/Purple are used to maintain readable contrast. White is not used as text on Peach or Cream.
- Small labels on Cream use a white backing; footer and lightbox text use white on Slate. Footer hover accents use Coral/Teal underlines rather than low-contrast text.
- Avoid Coral body copy on Cream. If you change any palette value, re-check text and control contrast before publishing.

---

## 10. Deployment

The site is static — upload the files and it works. Keep the folder structure intact.

### Option A — cPanel / traditional web host (common in PNG)

1. Log in to cPanel → **File Manager** → `public_html`.
2. Upload `index.html`, `robots.txt`, `sitemap.xml`, and the `css`, `js`, `assets` folders.
3. Make sure the files sit directly in `public_html` (not inside a duplicate folder).
4. Enable HTTPS/SSL in the hosting panel.
5. Visit the domain and test all links.

### Option B — Netlify Drop (fastest)

1. Go to `app.netlify.com/drop`.
2. Drag the whole project folder onto the page.
3. Netlify gives you a temporary URL and HTTPS.
4. Add a custom domain in **Domain settings** and update the domain placeholders listed in section 2B.

### Option C — Cloudflare Pages

1. Create a Pages project and upload the folder (direct upload) or connect a Git repository.
2. No build command and no output directory are needed; the site is already static.
3. Add the custom domain and update the domain placeholders.

### Option D — GitHub Pages

1. Push the project to a GitHub repository.
2. **Settings → Pages** → deploy from the `main` branch, root folder.
3. For a project URL (e.g. `username.github.io/sew-krafty/`), update the canonical, sitemap and robots URLs to that path. A custom domain is cleaner.

### Local preview

You can open `index.html` directly in a browser. For the most accurate local test (and to avoid any browser restrictions on local files), run a tiny local server from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

No Node.js, npm install or build step is required.

### File upload note

The project folder also contains source brand material (the PDF profile and WhatsApp/JPG photos). Those files are **not referenced by the website**. Keep them out of `public_html` unless you intentionally want them downloadable.

---

## 11. SEO checklist

Before going live:

- [ ] Replace the domain in `index.html`, `robots.txt` and `sitemap.xml`.
- [ ] Replace the placeholder email in `CONFIG`.
- [ ] Add real social URLs in `CONFIG.socials` (or leave empty to hide).
- [ ] Replace portfolio artwork with real photos and alt text.
- [ ] Review all FAQ answers.
- [ ] Confirm the phone/WhatsApp number is correct.
- [ ] Replace or approve `assets/images/og-image.jpg`.
- [ ] Add the site to **Google Search Console** and submit `sitemap.xml`.
- [ ] Test the page on a phone, not just desktop.
- [ ] Run Lighthouse (Chrome DevTools) for performance, accessibility, best practices and SEO.
- [ ] Check that the business name, address and phone are consistent online (Google Business Profile, Facebook, etc.).

The `LocalBusiness` JSON-LD includes the business name, description, phone, email placeholder, Port Moresby address, founding year 2020 and service topics. It does **not** invent opening hours, coordinates, reviews or prices. Add those only when confirmed.

---

## 12. Testing checklist

- [ ] Mobile menu opens/closes, locks scrolling, closes on Escape and on link click.
- [ ] All nav links scroll to the correct section; active link highlights.
- [ ] Every WhatsApp button opens the correct number with a useful pre-filled message.
- [ ] Phone links open the dialler; email links open the mail app.
- [ ] Portfolio filters show the right tiles and update the count.
- [ ] Lightbox opens by keyboard (Tab + Enter), closes with Escape, navigates with arrow keys, and returns focus.
- [ ] FAQ accordion opens one item at a time and works with the keyboard.
- [ ] Order form blocks empty/invalid fields and focuses the first error.
- [ ] Valid form submission shows the summary; WhatsApp and Email buttons contain the order details.
- [ ] “Edit order details” returns to the form without losing values.
- [ ] Reduced-motion setting removes reveal animations.
- [ ] Social icons are hidden until URLs are added.
- [ ] No horizontal scrolling at 320 px, 375 px, 768 px, 1024 px and 1440 px widths.
- [ ] Page still reads well with images blocked (the placeholder artwork should not break the layout).

---

## 13. Notes & limits

- **No testimonials or client names** were invented. If you add real testimonials later, include the client’s permission and their real words.
- **No real prices** were invented; all pricing says “Price on request”.
- The FAQ answers are clearly marked samples and must be reviewed.
- The email address and social links are placeholders/empty by design.
- The order form does not send anything automatically; it prepares a WhatsApp or email message for the customer to send.
- The site uses no tracking scripts, cookies or analytics. Add analytics only if you have a privacy notice that fits your business.

---

**SEW KRAFTY** — Quality Craftsmanship. Creative Designs. Made with Care.
Port Moresby, National Capital District, Papua New Guinea · Phone / WhatsApp 78178024
