/* =========================================================
   Brew Haven Coffee: Script
   Step 4: smooth scrolling with focus management.
   Step 5: mobile navigation (hamburger menu).
   Step 9: gallery lightbox.
   Later steps add: open/closed status, back to top.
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

  // Do nothing if the target does not exist yet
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

  toggle.addEventListener('click', () => {
    if (isOpen()) {
      closeMenu(true);
    } else {
      openMenu();
    }
  });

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

  // If keyboard focus leaves the navigation entirely, close the menu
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
   3. GALLERY LIGHTBOX
   Opens the selected gallery image in a native modal dialog. The dialog
   traps focus while open, closes with Escape, and returns focus to the
   thumbnail that opened it. Previous and Next buttons and the Left and
   Right arrow keys move between images, wrapping at each end.
   ========================================================= */

/**
 * Sets up the gallery lightbox. Does nothing if the markup is missing.
 */
function initGalleryLightbox() {
  const dialog = document.getElementById('lightbox');
  const triggers = document.querySelectorAll('.gallery-item');
  if (!dialog || triggers.length === 0) {
    return;
  }

  const image = dialog.querySelector('.lightbox__image');
  const caption = dialog.querySelector('.lightbox__caption');
  const counter = dialog.querySelector('.lightbox__counter');
  const closeButton = dialog.querySelector('.lightbox__close');
  const prevButton = dialog.querySelector('.lightbox__prev');
  const nextButton = dialog.querySelector('.lightbox__next');
  if (!image || !caption || !counter || !closeButton || !prevButton || !nextButton) {
    return;
  }

  const total = triggers.length;
  let currentIndex = 0;
  let lastTrigger = null;

  /**
   * Shows the image at the given index, wrapping at both ends.
   * @param {number} index - Index of the image to show.
   */
  function showImage(index) {
    currentIndex = (index + total) % total;
    const trigger = triggers[currentIndex];
    const thumb = trigger.querySelector('img');

    // Use the larger image when the thumbnail provides one
    image.src = trigger.dataset.full || thumb.src;
    image.alt = thumb.alt;
    caption.textContent = trigger.dataset.caption || '';
    counter.textContent = `${currentIndex + 1} of ${total}`;
  }

  /**
   * Opens the dialog at the given index and remembers the trigger.
   * @param {number} index - Index of the image to open.
   */
  function openLightbox(index) {
    lastTrigger = triggers[index];
    showImage(index);
    if (!dialog.open) {
      dialog.showModal();
    }
    closeButton.focus();
  }

  // Thumbnails open the lightbox (buttons also respond to Enter and Space)
  triggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => openLightbox(index));
  });

  prevButton.addEventListener('click', () => showImage(currentIndex - 1));
  nextButton.addEventListener('click', () => showImage(currentIndex + 1));
  closeButton.addEventListener('click', () => dialog.close());

  // Arrow keys move between images while the dialog is open
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      showImage(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      showImage(currentIndex + 1);
    }
  });

  // A click on the backdrop (outside the panel) closes the dialog
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  // Runs on Escape, the Close button, and backdrop clicks: return focus to the trigger
  dialog.addEventListener('close', () => {
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });
}


/* =========================================================
   4. OPENING HOURS AND OPEN/CLOSED STATUS
   Reads each day's open and close times from the data attributes on the
   hours table (data-day: 0 = Sunday ... 6 = Saturday; times in 24-hour HH:MM).
   Uses the visitor's local time. Updates every minute.
   ========================================================= */

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Converts "HH:MM" into minutes since midnight.
 * @param {string|undefined} time - Time string, or empty for a closed day.
 * @returns {number|null} Minutes since midnight, or null if no time was given.
 */
function timeToMinutes(time) {
  if (!time) {
    return null;
  }
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Formats minutes since midnight as a 12-hour time, such as "7:00 AM".
 * @param {number} totalMinutes - Minutes since midnight.
 * @returns {string} Formatted time.
 */
function formatTime(totalMinutes) {
  const hours24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const period = hours24 < 12 ? 'AM' : 'PM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(minutes).padStart(2, '0')} ${period}`;
}

/**
 * Sets up the Open/Closed status and highlights today's row in the hours table.
 * Does nothing if the markup is missing.
 */
function initOpeningHours() {
  const table = document.querySelector('.hours-table');
  const status = document.getElementById('hours-status');
  if (!table || !status) {
    return;
  }

  const label = status.querySelector('.hours__status-label');
  const detail = status.querySelector('.hours__status-detail');
  const rows = Array.from(table.querySelectorAll('tbody tr[data-day]'));

  const schedule = rows.map((row) => ({
    row,
    day: Number(row.dataset.day),
    open: timeToMinutes(row.dataset.open),
    close: timeToMinutes(row.dataset.close),
    todayLabel: row.querySelector('.hours__today'),
  }));

  const entryForDay = (day) => schedule.find((entry) => entry.day === day);

  /**
   * Finds the next opening time after now, looking up to a week ahead.
   * @param {number} today - Today's day number (0 to 6).
   * @param {number} nowMinutes - Current minutes since midnight.
   * @returns {string} A phrase such as "Opens today at 7:00 AM", or an empty string.
   */
  function nextOpeningText(today, nowMinutes) {
    for (let offset = 0; offset < 7; offset += 1) {
      const day = (today + offset) % 7;
      const entry = entryForDay(day);
      if (!entry || entry.open === null) {
        continue;
      }
      if (offset === 0 && nowMinutes >= entry.open) {
        continue;
      }
      const time = formatTime(entry.open);
      if (offset === 0) {
        return `Opens today at ${time}`;
      }
      if (offset === 1) {
        return `Opens tomorrow at ${time}`;
      }
      return `Opens ${DAY_NAMES[day]} at ${time}`;
    }
    return '';
  }

  /** Recalculates the status, the detail line, and today's highlight. */
  function updateStatus() {
    const now = new Date();
    const today = now.getDay();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const todayEntry = entryForDay(today);

    schedule.forEach((entry) => {
      const isToday = entry.day === today;
      entry.row.classList.toggle('is-today', isToday);
      if (entry.todayLabel) {
        entry.todayLabel.hidden = !isToday;
      }
    });

    const isOpen = Boolean(
      todayEntry &&
        todayEntry.open !== null &&
        nowMinutes >= todayEntry.open &&
        nowMinutes < todayEntry.close
    );

    if (isOpen) {
      status.dataset.state = 'open';
      label.textContent = 'Open now';
      detail.textContent = `Closes at ${formatTime(todayEntry.close)}`;
    } else {
      status.dataset.state = 'closed';
      label.textContent = 'Closed now';
      detail.textContent = nextOpeningText(today, nowMinutes);
    }
  }

  updateStatus();
  // Re-check every minute so the status changes at opening and closing times
  setInterval(updateStatus, 60 * 1000);
}


/* =========================================================
   5. BACK TO TOP
   The button stays hidden until the visitor scrolls down. Clicking it
   scrolls smoothly to the top (instantly if reduced motion is requested)
   and moves focus to the header.
   ========================================================= */

/**
 * Shows the back-to-top button after scrolling down, and wires its click.
 * Does nothing if the button is missing.
 */
function initBackToTop() {
  const button = document.querySelector('.back-to-top');
  const header = document.getElementById('top');
  if (!button) {
    return;
  }

  const SHOW_AFTER_PX = 600;

  /** Shows or hides the button based on the current scroll position. */
  function updateVisibility() {
    button.hidden = window.scrollY < SHOW_AFTER_PX;
  }

  button.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

    // Move focus to the top of the page so keyboard users stay oriented
    if (header) {
      header.setAttribute('tabindex', '-1');
      header.focus({ preventScroll: true });
    }
  });

  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();
}


/* =========================================================
   6. INITIALIZATION
   ========================================================= */

/**
 * Runs every feature. Each feature checks for its own elements.
 */
function init() {
  initSmoothScrolling();
  initMobileNavigation();
  initGalleryLightbox();
  initOpeningHours();
  initBackToTop();
}

// Deferred script: the DOM is ready when DOMContentLoaded fires
document.addEventListener('DOMContentLoaded', init);