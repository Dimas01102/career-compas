const CareerExplorer = {
  init() {
    this.grid = document.getElementById('career-grid');
    this.emptyState = document.getElementById('career-empty');
    this.renderSkeleton();
    setTimeout(() => {
      this.state = SearchFilter.wire({
        inputSelector: '#career-search',
        chipGroupSelector: '#career-filters',
        onChange: (state) => this.render(state),
      });
    }, 220);
  },

  renderSkeleton() {
    this.grid.innerHTML = Array.from({ length: 6 })
      .map(() => `
        <div class="card" style="padding:20px;">
          <div class="skeleton" style="width:44px;height:44px;border-radius:8px;margin-bottom:16px;"></div>
          <div class="skeleton" style="width:60%;height:20px;margin-bottom:12px;"></div>
          <div class="skeleton" style="width:100%;height:14px;margin-bottom:8px;"></div>
          <div class="skeleton" style="width:80%;height:14px;"></div>
        </div>
      `)
      .join('');
  },

  render({ query, filter }) {
    const filtered = CAREERS_DATA.filter((c) => {
      const matchesQuery = SearchFilter.matchesText(`${c.name} ${c.description}`, query);
      const matchesFilter = filter === 'all' || c.difficulty.toLowerCase() === filter;
      return matchesQuery && matchesFilter;
    });

    if (!filtered.length) {
      this.grid.innerHTML = '';
      this.emptyState.classList.remove('hidden');
      return;
    }
    this.emptyState.classList.add('hidden');

    this.grid.innerHTML = filtered
      .map((c) => {
        const progress = CCData.getCareerCompletionPct(c.id, c.stages);
        return `
        <article class="card card--hover career-card animate-slide-up">
          <div class="flex items-center justify-between">
            <div class="career-card__icon"><i data-lucide="${c.icon}" class="icon"></i></div>
            <span class="badge ${this.difficultyBadge(c.difficulty)}">${labelDifficulty(c.difficulty)}</span>
          </div>
          <div>
            <h3 class="career-card__title">${c.name}</h3>
            <p class="career-card__desc">${c.description}</p>
          </div>
          ${progress > 0 ? `
          <div>
            <div class="flex justify-between text-xs text-secondary mb-2"><span>Progresmu</span><span>${progress}%</span></div>
            <div class="progress"><div class="progress__fill ${progress >= 100 ? 'is-complete' : ''}" style="width:${progress}%"></div></div>
          </div>` : ''}
          <div class="career-card__stats">
            <div><strong>${c.salary}</strong>Kisaran gaji</div>
            <div><strong>${c.duration}</strong>Durasi</div>
            <div><strong>${c.stages}</strong>Tahap</div>
          </div>
          <a class="btn btn--primary btn--block" href="roadmap.html?career=${c.id}" data-progressive-nav>
            Lihat Roadmap <i data-lucide="arrow-right" class="icon"></i>
          </a>
        </article>
      `;
      })
      .join('');
    refreshIcons();
  },

  difficultyBadge(diff) {
    if (diff === 'Beginner') return 'badge--success';
    if (diff === 'Intermediate') return 'badge--warning';
    return 'badge--danger';
  },
};

document.addEventListener('DOMContentLoaded', () => CareerExplorer.init());
