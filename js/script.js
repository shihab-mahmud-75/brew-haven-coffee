/* =========================================================
   Brew Haven Coffee: Script
   Step 4: smooth scrolling with focus management.
   Step 5: mobile navigation (hamburger menu).
   Later steps add: gallery lightbox, open/closed status, back to top.
   ========================================================= */


/* =========================================================
   1. SMOOTH SCROLLING
   Scrolling is handled by CSS (scroll-behavior, disabled for reduced
   motion). This script moves keyboard focus to the target section so
   the next Tab continues from there.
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

  // Make the section focusable by script, then focus it without a second scroll
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

/**
 * Attaches the click handler to every in-page link (href starting with "#").
 */
function initSmoothScrolling() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener('click', handleAnchorClick);
  });
}


/* =========================================================
   2. MOBILE NAVIGATION
   Hamburger toggle for screens below 900px. Opens and closes the menu
   panel, updates aria-expanded, locks page scroll while open, closes on
   Escape or when focus leaves the navigation, and returns focus to the
   toggle after Escape.
   ========================================================= */

/**
 * Sets up the mobile menu. Does nothing if the navigation markup is missing.
 */
function initMobileNavigation() {
  const nav = document.querySelector('.site-nav');
  if (!nav) {
    return;
  }

  const toggle = nav.querySelector('.site-nav__toggle');
  const panel = nav.querySelector('.site-nav__panel');
  if (!toggle || !panel) {
    return;
  }

  const isOpen = () => nav.classList.contains('is-open');

  /** Opens the menu panel and locks page scroll. */
  function openMenu() {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
  }

  /**
   * Closes the menu panel and unlocks page scroll.
   * @param {boolean} returnFocus - Move focus back to the toggle button.
   */
  function closeMenu(returnFocus) {
    if (!isOpen()) {
      return;
    }
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');

    if (returnFocus) {
      toggle.focus();
    }
  }

  // Toggle button: open if closed, close if open
  toggle.addEventListener('click', () => {
    if (isOpen()) {
      closeMenu(true);
    } else {
      openMenu();
    }
  });

  // Escape closes the menu and returns focus to the toggle
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      closeMenu(true);
    }
  });

  // Choosing a link closes the menu so the page is visible during the scroll
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu(false);
    }
  });

  // If keyboard focus leaves the navigation entirely (for example, Tab past the
  // last link), close the menu without moving focus back
  nav.addEventListener('focusout', (event) => {
    if (isOpen() && !nav.contains(event.relatedTarget)) {
      closeMenu(false);
    }
  });

  // When the layout switches to desktop, clear the open state and scroll lock
  const desktopQuery = window.matchMedia('(min-width: 900px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) {
      closeMenu(false);
    }
  });
}


/* =========================================================
   3. INITIALIZATION
   ========================================================= */

/**
 * Runs every feature. Each feature checks for its own elements.
 */
function init() {
  initSmoothScrolling();
  initMobileNavigation();
}

// Deferred script: the DOM is ready when DOMContentLoaded fires
document.addEventListener('DOMContentLoaded', init);