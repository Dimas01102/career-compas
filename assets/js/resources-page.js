const ResourcesPage = {
  init() {
    this.grid = document.getElementById('resource-grid');
    this.emptyState = document.getElementById('resource-empty');
    SearchFilter.wire({
      inputSelector: '#resource-search',
      chipGroupSelector: '#resource-filters',
      onChange: (state) => this.render(state),
    });
  },

  render({ query, filter }) {
    const filtered = RESOURCES_DATA.filter((r) => {
      const matchesQuery = SearchFilter.matchesText(`${r.title} ${r.description}`, query);
      const matchesFilter = filter === 'all' || r.category.toLowerCase() === filter;
      return matchesQuery && matchesFilter;
    });

    if (!filtered.length) {
      this.grid.innerHTML = '';
      this.emptyState.classList.remove('hidden');
      return;
    }
    this.emptyState.classList.add('hidden');

    const iconFor = { Article: 'file-text', Video: 'play-circle', Documentation: 'book-open', Course: 'graduation-cap' };
    this.grid.innerHTML = filtered
      .map((r) => `
      <article class="card card--hover resource-card animate-slide-up">
        <div class="resource-card__head">
          <span class="badge badge--accent">${iconMarkup(iconFor[r.category] || 'link', 'icon')} ${labelCategory(r.category)}</span>
        </div>
        <h3 class="resource-card__title">${r.title}</h3>
        <p class="resource-card__desc">${r.description}</p>
        <div class="resource-card__foot">
          <a class="btn btn--secondary btn--sm" href="${r.url}" target="_blank" rel="noopener">
            Kunjungi <i data-lucide="arrow-up-right" class="icon"></i>
          </a>
        </div>
      </article>
    `)
      .join('');
    refreshIcons();
  },
};

document.addEventListener('DOMContentLoaded', () => ResourcesPage.init());
