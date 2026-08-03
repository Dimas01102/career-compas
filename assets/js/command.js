const CommandPalette = {
  overlay: null,
  input: null,
  list: null,
  activeIndex: 0,
  items: [],

  commands() {
    return [
      { id: 'dashboard', label: 'Go to Dashboard', icon: 'layout-dashboard', action: () => this.navigate('dashboard.html') },
      { id: 'careers', label: 'Go to Career Explorer', icon: 'compass', action: () => this.navigate('career.html') },
      { id: 'resources', label: 'Go to Resources', icon: 'book-open', action: () => this.navigate('resources.html') },
      { id: 'achievements', label: 'Go to Achievements', icon: 'trophy', action: () => this.navigate('achievements.html') },
      { id: 'home', label: 'Go to Home', icon: 'home', action: () => this.navigate('index.html') },
      { id: 'theme', label: 'Toggle Theme', icon: 'sun-moon', action: () => Theme.toggle() },
      {
        id: 'reset',
        label: 'Reset Progress',
        icon: 'rotate-ccw',
        action: () => {
          Modal.confirm({
            title: 'Reset all progress?',
            body: 'This clears your saved roadmap progress, achievements, and settings on this device. This cannot be undone.',
            confirmLabel: 'Reset everything',
            onConfirm: () => {
              CCData.resetAll();
              showToast({ type: 'warning', title: 'Progress reset', desc: 'All local data has been cleared.' });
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
          <input class="cmdk__input" type="text" placeholder="Type a command or search career..." aria-label="Command input" />
          <kbd>Esc</kbd>
        </div>
        <div class="cmdk__list" role="listbox"></div>
        <div class="cmdk__footer">
          <span><kbd>&uarr;</kbd><kbd>&darr;</kbd> Navigate</span>
          <span><kbd>Enter</kbd> Select</span>
          <span><kbd>Esc</kbd> Close</span>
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
          label: `Search career: ${c.name}`,
          icon: c.icon,
          action: () => this.navigate(`roadmap.html?career=${c.id}`),
        }))
      : [];
    const cmdMatches = this.commands().filter((c) => c.label.toLowerCase().includes(q));
    this.items = [...cmdMatches, ...careerMatches];
    this.activeIndex = 0;

    if (!this.items.length) {
      this.list.innerHTML = `<div class="cmdk__empty">No matching commands.</div>`;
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
