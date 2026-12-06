/**
 * Kieser Leandro Y. Loren — OJT Portfolio
 * Lightweight vanilla JS: smooth reveals, header progress, scroll spy,
 * sliding logbook filters, accordions, native <dialog> lightbox, copy email.
 */

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndProgress();
  initMobileDrawer();
  initScrollSpy();
  initReveals();
  initCounters();
  initLogbook();
  initLightbox();
  initCopyEmail();
  initBackToTop();
});

/* Header elevation + reading progress bar
   -------------------------------------------------------------------------- */
function initHeaderAndProgress() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('reading-progress');
  if (!header && !progress) return;

  let ticking = false;

  function update() {
    ticking = false;
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }
    if (progress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  update();
}

/* Mobile drawer
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (header) header.classList.toggle('is-menu-open', open);
  }

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (drawer.classList.contains('is-open') && header && !header.contains(e.target)) {
      setOpen(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  }, { passive: true });
}

/* Scroll spy for desktop nav
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!links.length || !sections.length) return;

  function setActive(id) {
    links.forEach((link) => {
      link.classList.toggle('is-active', id !== '' && link.getAttribute('href') === `#${id}`);
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: '-28% 0px -58% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));

  window.addEventListener('scroll', () => {
    if (window.scrollY < 160) setActive('');
  }, { passive: true });
}

/* Staggered hero & scroll reveals + evaluation domain bar fill
   -------------------------------------------------------------------------- */
function initReveals() {
  const heroItems = document.querySelectorAll('[data-hero-reveal]');
  const revealItems = document.querySelectorAll('[data-reveal]');
  const domainList = document.getElementById('domain-list');

  if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
    heroItems.forEach((el) => el.classList.add('is-visible'));
    revealItems.forEach((el) => el.classList.add('is-visible'));
    if (domainList) domainList.classList.add('is-animated');
    return;
  }

  requestAnimationFrame(() => {
    heroItems.forEach((el, idx) => {
      el.style.transitionDelay = `${idx * 80}ms`;
      el.classList.add('is-visible');
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.getAttribute('data-delay') || 0);
        if (delay > 0) el.style.transitionDelay = `${delay}ms`;
        el.classList.add('is-visible');
        // Clear delay once reveal settles so hover transitions stay snappy
        window.setTimeout(() => {
          el.style.transitionDelay = '';
        }, delay + 760);
        obs.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
  );

  revealItems.forEach((el) => revealObserver.observe(el));

  if (domainList) {
    const barObserver = new IntersectionObserver(
      (entries, obs) => {
        if (entries.some((e) => e.isIntersecting)) {
          domainList.classList.add('is-animated');
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    barObserver.observe(domainList);
  }
}

/* Smooth eased hero stat counters
   -------------------------------------------------------------------------- */
function initCounters() {
  const nodes = document.querySelectorAll('.fact-num[data-counter]');
  if (!nodes.length || reducedMotion()) return;

  const duration = 900;
  let start = null;

  function tick(now) {
    if (start === null) start = now;
    const t = Math.min(Math.max((now - start) / duration, 0), 1);
    const eased = 1 - Math.pow(1 - t, 3);

    nodes.forEach((node) => {
      const target = parseFloat(node.getAttribute('data-counter'));
      const decimals = parseInt(node.getAttribute('data-decimals') || '0', 10);
      const val = target * eased;
      node.textContent = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
    });

    if (t < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* Logbook: sliding filter pill + smooth accordions + expand/collapse all
   -------------------------------------------------------------------------- */
function initLogbook() {
  const filterBar = document.getElementById('filter-bar');
  const indicator = document.getElementById('filter-indicator');
  const tabs = Array.from(document.querySelectorAll('.filter-tab'));
  const rows = Array.from(document.querySelectorAll('.week-row'));
  const expandAllBtn = document.getElementById('btn-expand-all');
  const status = document.getElementById('logbook-status');

  if (!rows.length) return;

  function moveIndicator(tab, instant = false) {
    if (!indicator || !tab) return;
    if (instant) indicator.style.transition = 'none';
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.height = `${tab.offsetHeight}px`;
    indicator.style.transform = `translate3d(${tab.offsetLeft}px, ${tab.offsetTop}px, 0)`;
    indicator.classList.add('is-ready');
    if (instant) {
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
  }

  function setRowOpen(row, open) {
    row.classList.toggle('is-open', open);
    const btn = row.querySelector('.week-trigger');
    if (btn) btn.setAttribute('aria-expanded', String(open));
  }

  function getVisibleRows() {
    return rows.filter((r) => !r.classList.contains('is-hidden'));
  }

  function syncExpandAllLabel() {
    if (!expandAllBtn) return;
    const visible = getVisibleRows();
    const allOpen = visible.length > 0 && visible.every((r) => r.classList.contains('is-open'));
    const label = expandAllBtn.querySelector('.expand-all-label');
    if (label) label.textContent = allOpen ? 'Collapse all' : 'Expand all';
    expandAllBtn.setAttribute('aria-pressed', String(allOpen));
  }

  // Accordion row toggle
  rows.forEach((row) => {
    const trigger = row.querySelector('.week-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      setRowOpen(row, !row.classList.contains('is-open'));
      syncExpandAllLabel();
    });
  });

  // Expand / Collapse all visible rows
  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', () => {
      const visible = getVisibleRows();
      const shouldOpen = !visible.every((r) => r.classList.contains('is-open'));
      visible.forEach((r) => setRowOpen(r, shouldOpen));
      syncExpandAllLabel();
    });
  }

  // Filter tabs
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', String(active));
      });
      moveIndicator(tab);

      let shown = 0;
      rows.forEach((row) => {
        const match = filter === 'all' || row.getAttribute('data-category') === filter;
        row.classList.remove('is-entering');
        if (match) {
          shown += 1;
          row.classList.remove('is-hidden');
          // Ensure rows revealed by filtering aren't left hidden by scroll-reveal observer
          row.classList.add('is-visible');
          if (!reducedMotion()) {
            void row.offsetWidth;
            row.classList.add('is-entering');
          }
        } else {
          row.classList.add('is-hidden');
        }
      });

      // When filtering narrows to a single week, open it for immediate clarity
      if (shown === 1) {
        const only = getVisibleRows()[0];
        if (only) setRowOpen(only, true);
      }

      if (status) {
        status.textContent = `Showing ${shown} of ${rows.length} weeks.`;
      }
      syncExpandAllLabel();
    });
  });

  // Position sliding indicator initially, after webfonts settle, and on resize
  const activeTab = () => tabs.find((t) => t.classList.contains('is-active')) || tabs[0];
  moveIndicator(activeTab(), true);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveIndicator(activeTab(), true));
  }

  if (typeof ResizeObserver !== 'undefined' && filterBar) {
    new ResizeObserver(() => moveIndicator(activeTab(), true)).observe(filterBar);
  } else {
    window.addEventListener('resize', () => moveIndicator(activeTab(), true), { passive: true });
  }

  syncExpandAllLabel();
}

/* Native accessible <dialog> lightbox with prev/next & swipe
   -------------------------------------------------------------------------- */
function initLightbox() {
  const dialog = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  const triggers = Array.from(document.querySelectorAll('.gallery-trigger')).sort(
    (a, b) => Number(a.dataset.galleryIndex) - Number(b.dataset.galleryIndex)
  );

  if (!dialog || !img || !triggers.length) return;

  const items = triggers.map((el) => ({
    src: el.dataset.src,
    title: el.dataset.title || '',
    caption: el.dataset.caption || '',
    alt: el.querySelector('img')?.alt || el.dataset.title || ''
  }));

  let current = 0;
  let lastOpener = null;
  let closeTimer = null;
  let swapTimer = null;

  function render(index, direction = 0) {
    current = (index + items.length) % items.length;
    const item = items[current];
    if (counterEl) counterEl.textContent = `${current + 1} / ${items.length}`;

    if (direction === 0 || reducedMotion()) {
      img.src = item.src;
      img.alt = item.alt;
      if (titleEl) titleEl.textContent = item.title;
      if (captionEl) captionEl.textContent = item.caption;
      return;
    }

    const cls = direction > 0 ? 'is-swapping-next' : 'is-swapping-prev';
    window.clearTimeout(swapTimer);
    img.classList.remove('is-swapping-next', 'is-swapping-prev');
    img.classList.add(cls);

    swapTimer = window.setTimeout(() => {
      img.src = item.src;
      img.alt = item.alt;
      if (titleEl) titleEl.textContent = item.title;
      if (captionEl) captionEl.textContent = item.caption;
      requestAnimationFrame(() => {
        img.classList.remove('is-swapping-next', 'is-swapping-prev');
      });
    }, 150);
  }

  function open(index, opener) {
    window.clearTimeout(closeTimer);
    lastOpener = opener || document.activeElement;
    render(index, 0);
    dialog.classList.remove('is-closing');
    if (!dialog.open) dialog.showModal();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => dialog.classList.add('is-open'));
    });
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    if (!dialog.open) return;
    if (reducedMotion()) {
      dialog.classList.remove('is-open', 'is-closing');
      dialog.close();
      lastOpener?.focus();
      return;
    }
    dialog.classList.add('is-closing');
    dialog.classList.remove('is-open');
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      dialog.classList.remove('is-closing');
      if (dialog.open) dialog.close();
      lastOpener?.focus();
    }, 230);
  }

  triggers.forEach((btn, idx) => {
    btn.addEventListener('click', () => open(idx, btn));
  });

  document.getElementById('btn-view-certificate')?.addEventListener('click', (e) => {
    open(0, e.currentTarget);
  });

  document.querySelector('[data-open-cert]')?.addEventListener('click', (e) => {
    open(0, e.currentTarget);
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => render(current - 1, -1));
  nextBtn?.addEventListener('click', () => render(current + 1, 1));

  // Backdrop click closes dialog cleanly
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  // Intercept native Escape cancel so exit animates smoothly
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      render(current - 1, -1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      render(current + 1, 1);
    }
  });

  // Lightweight horizontal swipe support for touchscreens
  let touchStartX = null;
  dialog.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });

  dialog.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 48) {
      render(dx < 0 ? current + 1 : current - 1, dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}

/* Copy email + toast
   -------------------------------------------------------------------------- */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toast-message');
  if (!toast || !text) return;

  text.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2800);
}

function initCopyEmail() {
  const btn = document.getElementById('btn-copy-email');
  if (!btn) return;
  const email = 'kieserleandro@gmail.com';

  btn.addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email)
        .then(() => showToast('Email copied to clipboard'))
        .catch(() => showToast(email));
    } else {
      showToast(email);
    }
  });
}

/* Back to top
   -------------------------------------------------------------------------- */
function initBackToTop() {
  document.getElementById('btn-back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
  });
}
