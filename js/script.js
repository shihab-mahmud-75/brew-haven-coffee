/* =========================================================
   Brew Haven Coffee: Script
   Step 4: smooth scrolling with focus management.
   Later steps add: mobile navigation, gallery lightbox,
   open/closed status, and back to top.
   ========================================================= */


/* =========================================================
   1. SMOOTH SCROLLING
   The scrolling itself is handled by CSS (scroll-behavior, which is
   disabled for users who request reduced motion). This script moves
   keyboard focus to the target so the next Tab continues from there.
   ========================================================= */

/**
 * Moves focus to the element an in-page link points to.
 * @param {Event} event - The click event from an in-page link.
 */
function handleAnchorClick(event) {
  const targetId = event.currentTarget.getAttribute('href').slice(1);
  const target = document.getElementById(targetId);

  // Do nothing if the target does not exist yet (sections arrive in later steps)
  if (!target) {
    return;
  }

  // Make the section focusable by script, then focus it without causing a second scroll
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

/**
 * Attaches the click handler to every in-page link (href starting with "#").
 * Includes the skip link, the logo, and the section links in the header.
 */
function initSmoothScrolling() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener('click', handleAnchorClick);
  });
}


/* =========================================================
   2. INITIALIZATION
   ========================================================= */

/**
 * Runs every feature. Each feature checks for its own elements.
 */
function init() {
  initSmoothScrolling();
}

// Deferred script: the DOM is ready when DOMContentLoaded fires
document.addEventListener('DOMContentLoaded', init);
