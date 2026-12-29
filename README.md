# LivMedic website

Static, responsive product catalogue and enquiry website for LivMedic. It introduces the brand, lets visitors browse and filter the product range, provides an individual information page for each item, and connects customers with the LivMedic team by phone or email.

## Contents

- [Project overview](#project-overview)
- [Pages and sections](#pages-and-sections)
- [Product catalogue](#product-catalogue)
- [Interactive features](#interactive-features)
- [Visual assets](#visual-assets)
- [Responsive design and motion](#responsive-design-and-motion)
- [Run locally](#run-locally)
- [Update the site](#update-the-site)
- [Contact and delivery information](#contact-and-delivery-information)
- [Search visibility and indexing](#search-visibility-and-indexing)
- [Current scope](#current-scope)

## Project overview

The site is built with plain HTML, CSS, and browser JavaScript. It has no package manager, build step, server-side code, or third-party JavaScript framework. Product details are stored in a local JavaScript catalogue and rendered in the browser.

Brand details used throughout the site:

- **Brand:** LivMedic
- **Tagline:** Live Healthy... Live Better...
- **Email:** Services@livmedic.in
- **Phone:** +91 96289 76128
- **Official WhatsApp:** +91 96289 76128
- **Office:** Building No. 99, Level 2, SB Business Park, Bijhawat, Jaunpur, Uttar Pradesh 222125
- **Delivery areas:** Prayagraj, Pratapgarh, Sultanpur, Jaunpur, Varanasi, and Mirzapur

## Pages and sections

### `index.html` — home and catalogue

The homepage is a single-page layout with anchor navigation:

1. **Announcement strip** — regional delivery message and city names.
2. **Sticky header** — LivMedic logo, Home, Products, Services, Delivery, and a call action. On narrow screens, the links open from the menu button.
3. **Hero** — brand introduction, product and phone actions, user-provided baby-and-diaper photo, decorative graphics, and a continuously moving LivMedic product-name ticker.
4. **Trust strip** — short statements about the range, local service, and product guidance.
5. **Products** — category filters, text search, result count, product cards, and a product enquiry link.
6. **Delivery coverage** — animated coverage diagram for the six service areas and a phone action.
7. **Contact band** — clickable phone and email links.
8. **Footer** — logo, tagline, site links, delivery cities, contact details, and current year.

Navigation targets are `#home`, `#products`, `#services`, and `#coverage`. The homepage also contains `#about` for the trust strip.

### `product.html` — product information page

The product page is selected by a query string, for example:

```text
product.html?id=baby-diapers
```

For a valid product ID, the page shows a breadcrumb, product category and summary, product image, enquiry and phone actions, product description, comfort/practicality notes, pre-purchase checks, care-guidance links, general use steps, a safety note, related products, and a final contact section. If the ID is missing or invalid, it shows a message and a link back to the catalogue.

## Product catalogue

`product-data.js` defines the 20 products, their IDs, categories, descriptions, comfort notes, general use steps, care notes, symbols, and image helper. Product IDs also determine the product image filename under `assets/product-images/`.

| Product | Category | ID |
| --- | --- | --- |
| Baby diapers | Personal care | `baby-diapers` |
| Maternity pads | Personal care | `maternity-pads` |
| Disposable underpads | Patient care | `disposable-underpads` |
| Adult diaper pants | Patient care | `adult-diaper-pants` |
| Bed bath wipes | Patient hygiene | `bed-bath-wipes` |
| Cotton balls | Cotton products | `cotton-balls` |
| Cotton rolls | Dental/surgical | `cotton-rolls` |
| Cotton buds | Personal care | `cotton-buds` |
| Non-sterile gauze sheets | Dressing | `non-sterile-gauze-sheets` |
| Crepe bandages | Orthopaedic | `crepe-bandages` |
| Elastic adhesive bandages | Dressing | `elastic-adhesive-bandages` |
| Abdominal binders | Orthopaedic | `abdominal-binders` |
| Knee caps | Orthopaedic | `knee-caps` |
| Knee braces | Orthopaedic | `knee-braces` |
| Elbow supports | Orthopaedic | `elbow-supports` |
| Shoulder immobilizers | Orthopaedic | `shoulder-immobilizers` |
| Finger splints | Orthopaedic | `finger-splints` |
| Arm slings | Orthopaedic | `arm-slings` |
| Cervical pillows | Orthopaedic | `cervical-pillows` |
| Pressure-relief cushions | Patient care | `pressure-relief-cushions` |

`product-research.js` adds product-specific shopping checks and external care-guidance references. Product guidance is general: manufacturers, sizes, materials, intended uses, and instructions can vary. The product label and a qualified healthcare professional's advice should guide actual use.

## Interactive features

- **Catalogue filtering:** category buttons filter the 20 products.
- **Catalogue search:** searches product names and categories as the visitor types.
- **Reset:** “Show all products” clears the search and restores all products.
- **Product navigation:** cards and ticker names open the matching `product.html?id=...` page.
- **Quick enquiry:** each card can open a pre-addressed email with the product name in the subject.
- **Product detail enquiries:** the selected product name is added to enquiry email subjects.
- **Phone and email:** `tel:` and `mailto:` actions are used in the header, page content, and footer.
- **Mobile navigation:** the menu button toggles the navigation and updates `aria-expanded`.
- **Section state:** homepage navigation updates the active section state when the hash changes.
- **Ticker:** product names from the catalogue are duplicated in a seamless continuous loop; the duplicate group is hidden from assistive technology.
- **Delivery diagram:** route lines and city dots have subtle repeating animation.
- **Year:** the footer year is populated from the visitor's current date.

## Visual assets

- `assets/livmedic-logo.png` — supplied LivMedic logo used in the header and footer.
- `assets/favicon.png` — square favicon made from the same logo; linked from both HTML pages.
- `assets/livmedic-care-hero.jpeg` — supplied 16:9 healthcare range artwork displayed in the homepage hero with its full image visible.
- `assets/product-images/*.jpg` — product imagery, named to match catalogue IDs.
- `assets/product-gallery/<id>-01.jpg` through `<id>-04.jpg` — four illustrated product views for each detail page, including a handling or use example.

To add or replace product imagery, keep the filename aligned with the product ID (for example, `baby-diapers.jpg`) and keep the image in `assets/product-images/`. `productImage()` in `product-data.js` builds these paths automatically.

The detail gallery uses the catalogue image plus four additional views. Edit the view titles and descriptions in `product-gallery.js` and keep the four matching images in `assets/product-gallery/`. The gallery supports thumbnail selection, an enlarged viewer, and keyboard navigation.

## Responsive design and motion

Responsive layout rules are distributed through the CSS files below. The CSS includes breakpoints for tablet and mobile widths, and the navigation changes to a menu button on smaller screens. The moving ticker and decorative animations include `prefers-reduced-motion` handling so visitors who request reduced motion get less or no automatic movement.

| Stylesheet | Main responsibility |
| --- | --- |
| `styles.css` | Shared design tokens, base styles, homepage layout, header, navigation, footer, cards, and core breakpoints. |
| `brand-refresh.css` | Brand colour and visual refinements. |
| `footer-alignment.css` | Footer logo and layout alignment adjustments. |
| `ui-rhythm.css` | Spacing, section balance, delivery diagram layout, and responsive refinements. |
| `ui-motion.css` | Ticker and decorative motion, including reduced-motion handling. |
| `product-detail.css` | Product detail page layout and its responsive rules. |
| `product-gallery.css` | Responsive image gallery, enlarged viewer, and visual guide cards. |

Both pages load the stylesheets in their HTML `<head>`. When adjusting visual styles, check the relevant page at desktop, tablet, and narrow mobile widths because later stylesheets may override earlier ones.

## Run locally

No installation is required. Open `index.html` in a modern browser. For a local HTTP server, run this from the project folder with Python installed:

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C` in the terminal.

The site can also be hosted as static files. Upload the HTML, CSS, JavaScript, and `assets` folder while preserving their relative paths. The external Google Fonts connection is optional; system fonts remain as fallbacks.

## Update the site

### Change business details

Update phone, email, delivery areas, brand name, or tagline wherever they appear in `index.html` and `product.html`. Phone and email links should keep valid `tel:` and `mailto:` destinations. Search both files to find all repeated footer and header details.

### Add or edit a product

1. Add or update the product object in `product-data.js`.
2. Keep its `id` unique and URL-safe; this ID is used in the product URL and image filename.
3. Provide the fields used by the catalogue and detail page: `name`, `category`, `symbol`, `summary`, `use`, `comfort`, `steps`, and `care`.
4. Add matching `checks` and `sources` in `product-research.js`. Each source should be a relevant, reliable care-information page.
5. Add the image at `assets/product-images/<id>.jpg`.
6. Add the category as a filter chip in `index.html` if it is a new category.

The homepage cards and ticker are rendered from `productCatalog`; they do not need hand-written product markup for each entry. The product detail page also reads from the same catalogue.

### Change navigation or page content

Edit the section markup in `index.html`. If a new homepage view should update the active navigation state, keep its section ID and `data-view-section` value aligned with the navigation's `data-view-target` and the list of valid views in `script.js`.

## Contact and delivery information

The site currently presents service coverage in Prayagraj, Pratapgarh, Sultanpur, Jaunpur, Varanasi, and Mirzapur. Visitors are asked to contact LivMedic to confirm product availability and delivery to their area.

- Phone: [+91 96289 76128](tel:+919628976128)
- WhatsApp: [+91 96289 76128](https://wa.me/919628976128)
- Email: [Services@livmedic.in](mailto:Services@livmedic.in)
- Office: [Building No. 99, Level 2, SB Business Park, Bijhawat, Jaunpur, Uttar Pradesh 222125](https://www.google.com/maps/search/?api=1&query=Building+No.+99%2C+Level+2%2C+SB+Business+Park%2C+Bijhawat%2C+Jaunpur%2C+Uttar+Pradesh+222125)

## Search visibility and indexing

The production hostname configured in the SEO metadata is `https://livmedic.in/`.

- `index.html` has the homepage title, description, canonical URL, social preview metadata, and Organization/WebSite structured data.
- `product.html` has general product metadata. `product-page.js` updates the title, description, canonical URL, and social preview for each product ID.
- `robots.txt` allows crawlers and points to `sitemap.xml`.
- `sitemap.xml` lists the homepage and all 20 product URLs.
- Both pages link to the LivMedic favicon.

After publishing updates, confirm that `https://livmedic.in/robots.txt` and `https://livmedic.in/sitemap.xml` are publicly reachable and that the sitemap URLs load without a sign-in or redirect loop. In Google Search Console, verify the domain property, submit `https://livmedic.in/sitemap.xml`, and use URL Inspection to request indexing for the homepage and important product pages. Search Console verification and indexing requests require access to the domain/hosting account and are not performed by this static site code. Google controls crawling and search display; a sitemap or indexing request does not guarantee a result or ranking.

## Current scope

This is a catalogue and enquiry website. It does not currently provide a cart, online checkout, payment processing, inventory lookup, account system, order tracking, or automated delivery quotations. Availability and delivery details are confirmed by the LivMedic team. Product information is general and should not be treated as a substitute for product-label instructions or professional medical advice.

## File map

```text
livmedic/
├── index.html               # Homepage, catalogue, contact, and footer
├── product.html             # Template for individual product details
├── product-data.js          # Product catalogue and product image helper
├── product-research.js      # Product checks and care-reference links
├── script.js                # Homepage filters, search, ticker, and navigation
├── product-page.js          # Product detail page rendering
├── product-gallery.js       # Product view captions and gallery controls
├── robots.txt               # Crawler access and sitemap location
├── sitemap.xml              # Homepage and product URLs for discovery
├── styles.css               # Base and homepage styles
├── brand-refresh.css        # Brand refinements
├── footer-alignment.css     # Footer alignment refinements
├── ui-rhythm.css            # Layout rhythm, map, and responsive refinements
├── ui-motion.css            # Motion and reduced-motion styles
├── product-detail.css       # Product detail styles
├── product-gallery.css      # Gallery and visual guide styles
└── assets/
    ├── favicon.png
    ├── livmedic-logo.png
    ├── livmedic-care-hero.jpeg
    ├── product-images/      # One image per catalogue product ID
    └── product-gallery/     # Four additional views per product ID
```
