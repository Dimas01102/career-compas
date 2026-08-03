const CommandPalette = {
  overlay: null,
  input: null,
  list: null,
  activeIndex: 0,
  items: [],

  commands() {
    return [
      { id: 'dashboard', label: 'Buka Dashboard', icon: 'layout-dashboard', action: () => this.navigate('dashboard.html') },
      { id: 'careers', label: 'Buka Career Explorer', icon: 'compass', action: () => this.navigate('career.html') },
      { id: 'resources', label: 'Buka Resources', icon: 'book-open', action: () => this.navigate('resources.html') },
      { id: 'achievements', label: 'Buka Achievements', icon: 'trophy', action: () => this.navigate('achievements.html') },
      { id: 'home', label: 'Buka Beranda', icon: 'home', action: () => this.navigate('index.html') },
      { id: 'theme', label: 'Ganti Tema (Terang/Gelap)', icon: 'sun-moon', action: () => Theme.toggle() },
      {
        id: 'reset',
        label: 'Reset Progress',
        icon: 'rotate-ccw',
        action: () => {
          Modal.confirm({
            title: 'Reset semua progress?',
            body: 'Ini akan menghapus progress roadmap, pencapaian, dan pengaturan yang tersimpan di perangkat ini. Tindakan ini tidak bisa dibatalkan.',
            confirmLabel: 'Reset semuanya',
            onConfirm: () => {
              CCData.resetAll();
              showToast({ type: 'warning', title: 'Progress direset', desc: 'Semua data lokal telah dihapus.' });
              setTimeout(() => window.location.reload(), 800);
            },
          });
        },
      },
    ];
  },

  navigate(page) {
    this.close();
    const base = window.CC_PAGE_PREFIX || '';
    window.location.href = base + page;
  },

  ensure() {
    if (this.overlay) return;
    const overlay = document.createElement('div');
    overlay.className = 'cmdk-overlay';
    overlay.innerHTML = `
      <div class="cmdk" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="cmdk__input-row">
          <i data-lucide="search" class="icon text-secondary"></i>
          <input class="cmdk__input" type="text" placeholder="Ketik perintah atau cari career..." aria-label="Input perintah" />
          <kbd>Esc</kbd>
        </div>
        <div class="cmdk__list" role="listbox"></div>
        <div class="cmdk__footer">
          <span><kbd>&uarr;</kbd><kbd>&darr;</kbd> Navigasi</span>
          <span><kbd>Enter</kbd> Pilih</span>
          <span><kbd>Esc</kbd> Tutup</span>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this.close(); });
    this.overlay = overlay;
    this.input = overlay.querySelector('.cmdk__input');
    this.list = overlay.querySelector('.cmdk__list');

    this.input.addEventListener('input', () => this.render(this.input.value));
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); this.move(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); this.move(-1); }
      if (e.key === 'Enter') { e.preventDefault(); this.select(); }
      if (e.key === 'Escape') this.close();
    });
  },

  render(query = '') {
    const q = query.trim().toLowerCase();
    const careerMatches = q
      ? CAREERS_DATA.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 5).map((c) => ({
          id: `career-${c.id}`,
          label: `Cari career: ${c.name}`,
          icon: c.icon,
          action: () => this.navigate(`roadmap.html?career=${c.id}`),
        }))
      : [];
    const cmdMatches = this.commands().filter((c) => c.label.toLowerCase().includes(q));
    this.items = [...cmdMatches, ...careerMatches];
    this.activeIndex = 0;

    if (!this.items.length) {
      this.list.innerHTML = `<div class="cmdk__empty">Tidak ada perintah yang cocok.</div>`;
      return;
    }
    this.list.innerHTML = this.items
      .map((item, i) => `
        <div class="cmdk__item ${i === 0 ? 'is-active' : ''}" data-idx="${i}" role="option">
          <i data-lucide="${item.icon}" class="icon cmdk__item-icon"></i>
          <span>${item.label}</span>
        </div>
      `)
      .join('');
    refreshIcons();
    this.list.querySelectorAll('.cmdk__item').forEach((el) => {
      el.addEventListener('click', () => { this.activeIndex = Number(el.dataset.idx); this.select(); });
    });
  },

  move(delta) {
    if (!this.items.length) return;
    this.activeIndex = (this.activeIndex + delta + this.items.length) % this.items.length;
    this.list.querySelectorAll('.cmdk__item').forEach((el, i) => {
      el.classList.toggle('is-active', i === this.activeIndex);
    });
    const activeEl = this.list.querySelector('.is-active');
    if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
  },

  select() {
    const item = this.items[this.activeIndex];
    if (item) item.action();
  },

  open() {
    this.ensure();
    this.overlay.classList.add('is-open');
    this.input.value = '';
    this.render('');
    setTimeout(() => this.input.focus(), 50);
    CCData.markCmdkHintShown();
  },

  close() {
    if (this.overlay) this.overlay.classList.remove('is-open');
  },

  init() {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.ensure();
        this.overlay.classList.contains('is-open') ? this.close() : this.open();
      }
    });
    document.querySelectorAll('[data-action="open-command"]').forEach((btn) => {
      btn.addEventListener('click', () => this.open());
    });
  },
};
