const Theme = {
  init() {
    const saved = CCData.getTheme();
    document.documentElement.setAttribute('data-theme', saved);
    document.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
      btn.addEventListener('click', () => this.toggle());
    });
  },
  toggle() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    CCData.setTheme(next);
    showToast({ type: 'info', title: `Mode ${next === 'dark' ? 'gelap' : 'terang'} diaktifkan` });
  },
};
