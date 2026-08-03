const HomePage = {
  init() {
    this.renderCategories();
    this.renderHeroPanel();
  },

  renderCategories() {
    const el = document.getElementById('category-grid');
    if (!el) return;
    el.innerHTML = CAREERS_DATA.slice(0, 8)
      .map((c) => `
      <a class="card card--hover category-pill" href="roadmap.html?career=${c.id}">
        <div class="category-pill__icon">${iconMarkup(c.icon, 'icon')}</div>
        <div>
          <div class="category-pill__name">${c.name}</div>
          <div class="category-pill__sub">${c.stages} tahap · ${c.duration}</div>
        </div>
      </a>
    `)
      .join('');
    refreshIcons();
  },

  renderHeroPanel() {
    const el = document.getElementById('hero-panel-stages');
    if (!el) return;
    const sample = ROADMAPS_DATA.frontend.slice(0, 4);
    const progress = CCData.getCareerProgress('frontend');
    const badge = document.getElementById('hero-panel-badge');
    if (badge) {
      const pct = CCData.getCareerCompletionPct('frontend', ROADMAPS_DATA.frontend.length);
      badge.textContent = `${pct}% selesai`;
    }
    el.innerHTML = sample
      .map((s) => {
        const done = !!(progress[s.id] && progress[s.id].completed);
        return `
        <div class="hero__panel-stage ${done ? 'is-done' : ''}">
          <span class="checkbox ${done ? 'is-checked' : ''}">${done ? iconMarkup('check') : ''}</span>
          <div>
            <div class="text-small" style="font-weight:600;">${s.title}</div>
            <div class="text-xs text-secondary">${s.hours} jam · ${labelDifficulty(s.difficulty)}</div>
          </div>
        </div>
      `;
      })
      .join('');
    refreshIcons();
  },
};

document.addEventListener('DOMContentLoaded', () => HomePage.init());