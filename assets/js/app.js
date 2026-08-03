const App = {
  init() {
    Theme.init();
    this.initScrollProgress();
    this.initMobileNav();
    this.initNavActiveState();
    CommandPalette.init();
    this.initFAQ();
    this.initYear();
    this.initProgressiveDisclosure();
    refreshIcons();
  },

  initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const height = doc.scrollHeight - doc.clientHeight;
      const pct = height > 0 ? (scrollTop / height) * 100 : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  },

  initMobileNav() {
    const toggle = document.querySelector('.navbar__toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    if (!toggle || !mobileNav) return;
    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.innerHTML = isOpen ? iconMarkup('x') : iconMarkup('menu');
      refreshIcons();
    });
    mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      toggle.innerHTML = iconMarkup('menu');
      refreshIcons();
    }));
  },

  initNavActiveState() {
    const current = (window.CC_PAGE_ID || '').toLowerCase();
    document.querySelectorAll('[data-page]').forEach((link) => {
      if (link.dataset.page === current) link.classList.add('is-active');
    });
  },

  initFAQ() {
    document.querySelectorAll('.faq-item__q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('is-open');
        item.parentElement.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('is-open'));
        if (!wasOpen) item.classList.add('is-open');
      });
    });
  },

  initYear() {
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  },

  initProgressiveDisclosure() {
    document.querySelectorAll('.navbar__link, .mobile-nav__link, .category-pill, [data-progressive-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        if (!CCData.isCmdkHintShown()) CCData.incrementNavCount();
      });
    });
 
    const threshold = 3;
    if (!CCData.isCmdkHintShown() && CCData.getNavCount() >= threshold) {
      setTimeout(() => {
        showToast({
          type: 'info',
          title: 'Tips: navigasi lebih cepat',
          desc: 'Tekan Ctrl+K (atau Cmd+K di Mac) kapan saja untuk lompat ke halaman mana pun tanpa klik.',
          duration: 6000,
        });
        CCData.markCmdkHintShown();
      }, 900);
    }
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
