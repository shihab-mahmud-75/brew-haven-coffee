# Brew Haven Coffee: Landing Page

A single-page landing website for a fictional local coffee shop, built with HTML5, CSS3, and Vanilla JavaScript.

**Current status:** Step 1 (Project Setup) complete. The website has not been built yet. Sections and features will be added one step at a time, following the approved roadmap.

## Project Overview

Brew Haven Coffee is a demonstration landing page. It introduces the brand, shows the menu and atmosphere, and gives visitors the address, opening hours, and contact details they need.

The site will include these sections, in order:

1. Navigation
2. Hero
3. About
4. Menu Highlights
5. Gallery (with lightbox)
6. Why Choose Us
7. Testimonials (static cards)
8. Hours & Location (with Open/Closed status)
9. Contact
10. Footer (with back-to-top)

All business content is fictional. See [Placeholder Content Information](#placeholder-content-information).

## Technology Stack

- **HTML5** for semantic page structure
- **CSS3** for styling, using custom properties and responsive media queries
- **Vanilla JavaScript** for interactive features
- **Google Fonts** (Playfair Display and Inter), the only external resource

No frameworks, libraries, package managers, or build tools are used.

## Folder Structure

```
brew-haven-coffee/
├── index.html        Page markup (not yet created)
├── css/
│   └── style.css     All styles (not yet created)
├── js/
│   └── script.js     All JavaScript (not yet created)
├── images/           Photos and icons (not yet populated)
├── CLAUDE.md         Working rules for AI-assisted development
└── README.md         This file
```

The `css/`, `js/`, and `images/` folders and the remaining files will be created in later steps, one at a time.

## Local Development

No installation is required.

1. Download or clone the project folder.
2. Open `index.html` in a modern browser (Chrome, Firefox, Safari, or Edge).
3. For the most accurate testing of responsive layouts and smooth scrolling, use a simple local server. Either of these works:
   - **VS Code:** install the "Live Server" extension and choose "Open with Live Server."
   - **Python (if installed):** run `python -m http.server 8000` in the project folder, then visit `http://localhost:8000`.

**Note:** `index.html` does not exist yet. These instructions become usable after Step 2 (HTML Skeleton) is complete.

### Testing Responsive Layouts

Use the browser developer tools (press F12 or Ctrl+Shift+I, then the device toolbar icon) to test widths from 320px to 1440px in both portrait and landscape.

## Placeholder Content Information

Every piece of business information in this project is fictional and must be replaced before the site goes live.

| Item | Placeholder Value |
|---|---|
| Shop name | Brew Haven Coffee |
| Address | 123 Example Street, Sample City |
| Phone | (555) 010-0123 (reserved fictional number) |
| Email | hello@example.com (reserved domain) |
| Opening hours | Mon to Fri 7:00 to 18:00; Sat and Sun 8:00 to 16:00 |
| Menu items and prices | Six fictional drinks and pastries |
| Testimonials | Three quotes marked "Sample quote" |
| Social links | Point to `#` |
| Images | Sample images named `placeholder-*` |
| About story | Generic fictional text |

Each placeholder will also be marked in the HTML with a comment, for example:

```html
<!-- PLACEHOLDER: replace with real address -->
```

Search the project for `PLACEHOLDER` to find every item that needs replacing.

**Important:** Do not publish testimonials, reviews, awards, certifications, or business claims that have not been verified with the shop owner.

## Known Limitations (This Phase)

- No contact form. Contact is handled through `tel:` and `mailto:` links.
- Testimonials are static cards, not a slider.
- No online ordering, payments, or newsletter signup.
- Map and directions link to a search for the placeholder address.

## Development Roadmap

The project is built in 17 steps. Each step is tested before the next begins. Current progress is tracked in the **Current status** section above.
