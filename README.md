# Brew Haven Coffee: Landing Page

A single-page landing website for a fictional local coffee shop, built with HTML5, CSS3, and Vanilla JavaScript.

**Current status:** All 17 roadmap steps are complete. The site is ready for owner review and content replacement before launch.

## Sections

In page order:

1. Navigation (sticky header, mobile menu, Get Directions button)
2. Hero (photo, title, tagline, View Menu and Find Us buttons)
3. About
4. Menu Highlights (six cards with photo, name, description, and price)
5. Gallery (six photos with a lightbox)
6. Why Choose Us (four feature cards)
7. Testimonials (three placeholder quote cards)
8. Hours & Location (live Open/Closed status, hours table, address, directions)
9. Contact (tappable phone and email, social placeholders)
10. Footer (brand, quick links, copyright)
11. Back to top button

## JavaScript Features

- **Smooth scrolling:** links scroll smoothly, and focus moves to the target section.
- **Mobile navigation:** the hamburger menu opens below 900px. Escape closes it, and it locks page scrolling while open.
- **Gallery lightbox:** a native modal dialog with Previous and Next buttons, arrow keys, Escape, and focus return.
- **Open/Closed status:** reads the hours table and shows the current status using the visitor's local time. Updates every minute.
- **Back to top:** appears after scrolling 600px down.

## Technology Stack

- HTML5 with semantic landmarks
- CSS3 with custom properties and mobile-first media queries
- Vanilla JavaScript (no libraries, no build step)
- Google Fonts (Playfair Display and Inter)
- Unsplash photos, loaded from `images.unsplash.com`

## Folder Structure

```
brew-haven-coffee/
├── index.html        All page markup, SEO tags, and structured data
├── css/
│   └── style.css     All styles, organized into numbered sections
├── js/
│   └── script.js     All behavior, organized into numbered sections
├── images/           Local images (currently empty; photos are loaded from Unsplash)
├── CLAUDE.md         Working rules for AI-assisted development
└── README.md         This file
```

## Local Development

No installation is required.

1. Download or clone the project folder.
2. Open `index.html` in a modern browser (Chrome, Firefox, Safari, or Edge).
3. For the most accurate testing of smooth scrolling and responsive layouts, use a local server:
   - **VS Code:** install the "Live Server" extension and choose "Open with Live Server."
   - **Python:** run `python -m http.server 8000` in the project folder, then visit `http://localhost:8000`.

The page needs an internet connection to load Google Fonts and the Unsplash photos.

## How to Update Content

All placeholder content is marked with comments in `index.html`. Search for `PLACEHOLDER` to find every item.

- **Name, address, phone, and email:** appear in the header, the Hours & Location section, the Contact section, the footer, and the JSON-LD structured data. Update all of them.
- **Opening hours:** edit the `data-open` and `data-close` attributes on each row of the hours table (`HH:MM`, 24-hour format). The Open/Closed status updates automatically. Keep the `openingHoursSpecification` block in the JSON-LD matching the table.
- **Menu items and prices:** edit the cards in the Menu Highlights section.
- **Photos:** replace the `src` URLs. Each Unsplash URL includes size parameters (`w`, `h`, `fit`, `q`, `auto`), so keep those when swapping images. Gallery thumbnails also have a `data-full` attribute for the larger lightbox image.
- **Testimonials:** replace the quotes and names with approved customer reviews, then remove the "Placeholder quotes" badge and intro line.
- **Social links:** replace each `#` with the real profile URL.
- **Colors and fonts:** change the custom properties in the `:root` block at the top of `css/style.css`.
- **Domain:** replace `https://www.example.com/` in the canonical link, Open Graph tags, and JSON-LD.
- **Copyright year:** update the footer line when launching.

## Placeholder Content Information

Every business detail in this project is fictional and must be reviewed before launch.

| Item | Current Value | Status |
|---|---|---|
| Shop name | Brew Haven Coffee | Working name |
| Address | 123 Example Street, Sample City | Placeholder |
| Phone | (555) 010-0123 | Reserved fictional number |
| Email | hello@example.com | Reserved domain |
| Opening hours | Mon to Fri 7:00 AM to 6:00 PM; Sat and Sun 8:00 AM to 4:00 PM | Placeholder |
| Menu prices | $3.25 to $4.75 | Placeholder |
| Testimonials | Three quotes from "Placeholder Name" | Not real reviews |
| Why Choose Us features | Four general features | Confirm with owner |
| About and tagline copy | Generic, no sourcing or founding claims | Owner review |
| Social links | Point to `#` | Placeholder |
| Domain | example.com | Placeholder |

**Before launch:** do not publish testimonials, reviews, awards, certifications, sourcing claims, or other business facts that the owner has not verified.

## Accessibility

- Targets WCAG 2.1 AA: text contrast of at least 4.5:1, and graphics and focus indicators of at least 3:1.
- Skip link, semantic landmarks, one H1 per page, and logical heading order.
- Keyboard support for every control, with visible focus outlines.
- Reduced-motion preference respected for smooth scrolling and transitions.
- Touch targets of at least 44 by 44 pixels.

## Known Limitations

- No contact form. Contact is handled through `tel:` and `mailto:` links.
- Testimonials are static cards, not a slider.
- No online ordering, payments, or newsletter signup.
- Open/Closed status uses the visitor's local time, not the shop's time zone.
- Hours that cross midnight are not supported.
- The Get Directions link opens a map search for the placeholder address.
- Social links point to `#` until real profiles are added.
- The site needs an internet connection to load fonts and photos.

## Browser Checks Still to Run

Run these before launch, since they require a browser:

1. axe DevTools on the full page.
2. Lighthouse on mobile: Performance, Accessibility, Best Practices, and SEO each 90 or higher.
3. Google Rich Results Test on the structured data.
4. Keyboard walkthrough from the skip link to the footer.
5. Layout checks at 320, 600, 900, 1024, and 1440px.