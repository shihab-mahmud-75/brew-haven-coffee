# CLAUDE.md: Working Rules for Brew Haven Coffee

These rules apply to every change made to this project. They take priority over convenience.

## 1. Project Scope

- Project: Brew Haven Coffee, a single-page landing website for a fictional local coffee shop.
- The approved specification governs all decisions. Do not add sections, features, or files that are not in the approved specification.
- Approved sections (in order): Navigation, Hero, About, Menu Highlights, Gallery, Why Choose Us, Testimonials, Hours & Location, Contact, Footer.
- Approved JavaScript features: Mobile Navigation, Smooth Scrolling, Gallery Lightbox, Open/Closed Status, Back to Top.
- Deferred and out of scope for this phase: testimonial slider, contact form, online ordering, payments, user accounts, databases, server-side code, frameworks, CSS preprocessors, and build tools.

## 2. Technology Constraints

- HTML5, CSS3, and Vanilla JavaScript only.
- No frameworks, libraries, package managers, bundlers, or build steps.
- Google Fonts (Playfair Display and Inter) is the only external resource permitted, loaded via a standard `<link>` tag.
- Target file structure:
  - `index.html`
  - `css/style.css`
  - `js/script.js`
  - `images/`
  - `CLAUDE.md`
  - `README.md`
- Do not create additional files or folders unless the specification is changed and approved.

## 3. Working Method

- Work in small steps. Follow the approved roadmap in order: Step 1 through Step 17.
- Never implement more than one website section or one feature at a time.
- Never generate the entire website in a single response.
- Test each completed step against its test gate before starting the next step.
- Stop after each step and wait for the owner's confirmation before continuing.
- Do not modify files that are unrelated to the current step.

## 4. Explanation Requirements

- Explain every code change: what was added or changed, and why.
- After each step, list the files created or modified and describe how to verify them.
- Name any placeholder content that was introduced in that step.

## 5. Content Rules (partly overridden from Step 10; see section 11)

- Use fictional placeholder content only.
- Mark every placeholder clearly, both visibly where appropriate and in the HTML with a comment in this form:
  `<!-- PLACEHOLDER: replace with real address -->`
- Never invent real customer reviews, quotes, ratings, awards, certifications, partnerships, sourcing claims, or business facts.
- Use reserved fictional values only:
  - Phone: (555) 010-0123
  - Email: hello@example.com
  - Address: 123 Example Street, Sample City
- Social links point to `#` until real profiles are supplied.
- Use sample or generic images named with the `placeholder-` prefix.

## 6. Code Standards

### HTML
- Use semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`.
- Exactly one `<h1>` per page, with a logical heading hierarchy.
- No inline styles and no inline scripts.
- Use lowercase, hyphenated file and image names.
- Add a comment at the start of each section.

### CSS (`css/style.css`)
- All colors, fonts, and spacing values are defined as custom properties in `:root`.
- Organize the file with labeled comment headers: variables, base, layout, components, sections, responsive.
- Use clear, descriptive class names (BEM-style is preferred, for example `.menu-card__price`).
- Use mobile-first styles with `min-width` media queries.
- Use `clamp()` only where it improves the layout.
- Respect `prefers-reduced-motion` for all transitions and smooth scrolling.

### JavaScript (`js/script.js`)
- Use vanilla JavaScript only. Use `const` and `let`, never `var`.
- Organize code into labeled functions, one per feature.
- Each feature must check that its required elements exist before running.
- Do not write JavaScript that depends on a feature that has not been built yet.
- Avoid global variables where possible.

## 7. Responsive Design Requirements

- Breakpoints: Mobile 320px to 599px; Tablet 600px to 899px; Desktop 900px and up; Wide 1200px and up (max content width 1140px).
- No horizontal scrolling at any width from 320px upward.
- Touch targets must be at least 44 by 44 pixels.
- Images scale with `max-width: 100%`.
- Test in portrait and landscape where relevant.

## 8. Accessibility Requirements (Non-Negotiable)

- Target WCAG 2.1 AA.
- Text contrast of at least 4.5:1 for body text and 3:1 for large text.
- Visible focus indicators on every interactive element.
- Full keyboard operability for navigation, menu, lightbox, and back-to-top.
- Meaningful `alt` text on informative images; `alt=""` on decorative images.
- Skip-to-content link as the first focusable element.
- Status information must be conveyed by text, not by color alone.
- Hamburger menu and lightbox must manage focus correctly, and Escape must close them.

## 9. Performance and Quality

- Images use `loading="lazy"`, except the hero image.
- Total page weight target: under 2 MB.
- No console errors in the final build.
- No external JavaScript libraries.

## 10. Verification Before Completion

Before reporting a step as complete, confirm:
- The step's deliverable exists and matches the roadmap.
- The step's test gate passes.
- No unrelated files were changed.
- Placeholders are labeled.
- The explanation of changes has been written.

## 11. Override: Real Photography and Authentic Copy (effective Step 10 onward)

- Replace the earlier fictional-only and SVG-placeholder rules in section 5 with the following.
- Images: use real coffee shop photography hosted at working Unsplash URLs. Each URL must come from a verified Unsplash photo page, not from memory. Use `?w=...&h=...&fit=crop&q=80&auto=format` parameters for consistent sizing.
- Copy: write authentic, generic coffee shop copy. Do not invent reviews, awards, certifications, founding dates, sourcing claims, or other specific business facts.
- Items and prices remain placeholder values until the owner confirms them. Mark prices in the HTML with a comment.
- The shop name "Brew Haven Coffee," the address, phone, email, and hours are still placeholder values and must be replaced before launch.
- Before launch, the owner must review all copy and confirm the images and their licenses.