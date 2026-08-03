const RoadmapPage = {
  init() {
    const params = new URLSearchParams(window.location.search);
    let careerId = params.get('career') || CCData.getSelectedCareer() || CAREERS_DATA[0].id;
    if (!ROADMAPS_DATA[careerId]) careerId = CAREERS_DATA[0].id;
    this.careerId = careerId;
    CCData.setSelectedCareer(careerId);

    this.select = document.getElementById('roadmap-career-select');
    this.select.innerHTML = CAREERS_DATA.map((c) => `<option value="${c.id}" ${c.id === careerId ? 'selected' : ''}>${c.name}</option>`).join('');
    this.select.addEventListener('change', () => {
      this.careerId = this.select.value;
      CCData.setSelectedCareer(this.careerId);
      const url = new URL(window.location.href);
      url.searchParams.set('career', this.careerId);
      window.history.replaceState({}, '', url);
      this.render();
    });

    Achievements.logRoadmapView(careerId);
    this.render();
  },

  render() {
    const career = CAREERS_DATA.find((c) => c.id === this.careerId);
    const stages = ROADMAPS_DATA[this.careerId] || [];
    const progress = CCData.getCareerProgress(this.careerId);
    const completed = stages.filter((s) => progress[s.id] && progress[s.id].completed).length;
    const pct = stages.length ? Math.round((completed / stages.length) * 100) : 0;

    document.getElementById('roadmap-title').textContent = career.name;
    document.getElementById('roadmap-desc').textContent = career.description;
    document.getElementById('roadmap-stage-count').textContent = `${completed} / ${stages.length} tahap selesai`;

    const ringCanvas = document.getElementById('roadmap-ring');
    ChartUtil.ring(ringCanvas, pct, pct >= 100 ? ChartUtil.getCSSVar('--color-success') : ChartUtil.getCSSVar('--color-accent'));

    const timeline = document.getElementById('roadmap-timeline');
    timeline.innerHTML = stages
      .map((s, i) => {
        const done = !!(progress[s.id] && progress[s.id].completed);
        return `
        <div class="timeline-stage ${done ? 'is-complete' : ''}" data-stage="${s.id}">
          <div class="timeline-stage__dot">${done ? iconMarkup('check', 'icon') : `<span class="text-xs">${i + 1}</span>`}</div>
          <div class="card timeline-stage__card" data-toggle="${s.id}" role="button" tabindex="0" aria-expanded="false">
            <div class="timeline-stage__head">
              <div>
                <div class="timeline-stage__title-row">
                  <span class="timeline-stage__index">TAHAP ${i + 1}</span>
                  <span class="badge ${done ? 'badge--success' : 'badge--neutral'}">${done ? 'Selesai' : labelDifficulty(s.difficulty)}</span>
                </div>
                <h3 class="timeline-stage__title">${s.title}</h3>
                <p class="timeline-stage__desc">${s.description}</p>
                <div class="timeline-stage__meta">
                  <span class="badge badge--accent">${iconMarkup('clock', 'icon')} ${s.hours} jam</span>
                  <span class="badge badge--neutral">${labelDifficulty(s.difficulty)}</span>
                </div>
              </div>
              <i data-lucide="chevron-down" class="icon timeline-stage__chevron"></i>
            </div>
            <div class="timeline-stage__body">
              <div class="timeline-stage__body-inner">
                <div class="timeline-stage__group-title">Sumber belajar yang direkomendasikan</div>
                <ul class="timeline-stage__list">
                  ${s.resources.map((r) => `<li>${iconMarkup(r.type === 'Video' ? 'play-circle' : r.type === 'Course' ? 'graduation-cap' : 'file-text', 'icon')} <a href="${r.url}" target="_blank" rel="noopener">${r.title}</a></li>`).join('')}
                </ul>
                <div class="timeline-stage__group-title">Proyek yang direkomendasikan</div>
                <ul class="timeline-stage__list">
                  ${s.projects.map((p) => `<li>${iconMarkup('folder-code', 'icon')} ${p}</li>`).join('')}
                </ul>
                <div class="timeline-stage__check" data-check="${s.id}" role="checkbox" aria-checked="${done}" tabindex="0">
                  <span class="checkbox ${done ? 'is-checked' : ''}">${done ? iconMarkup('check') : ''}</span>
                  Tandai tahap ini selesai
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      })
      .join('');
    refreshIcons();

    timeline.querySelectorAll('[data-toggle]').forEach((card) => {
      const toggle = () => {
        const stage = card.closest('.timeline-stage');
        const isOpen = stage.classList.toggle('is-open');
        card.setAttribute('aria-expanded', String(isOpen));
      };
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-check]')) return;
        toggle();
      });
      card.addEventListener('keydown', (e) => {
        if (e.target.closest('[data-check]')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });
    timeline.querySelectorAll('[data-check]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleStage(el.dataset.check);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          this.toggleStage(el.dataset.check);
        }
      });
    });
  },

  toggleStage(stageId) {
    const progress = CCData.getCareerProgress(this.careerId);
    const wasComplete = !!(progress[stageId] && progress[stageId].completed);
    CCData.setStageCompletion(this.careerId, stageId, !wasComplete);

    const stages = ROADMAPS_DATA[this.careerId] || [];
    const def = stages.find((s) => s.id === stageId);

    if (!wasComplete) {
      showToast({ type: 'success', title: 'Tahap selesai', desc: def ? def.title : '' });
      const newAch = Achievements.evaluate({ careerId: this.careerId, stageId, stageTitle: def ? def.title : '' });
      const newCompleted = stages.filter((s) => CCData.getCareerProgress(this.careerId)[s.id]?.completed).length;
      if (newCompleted === stages.length && newAch.every((a) => a.id !== 'roadmap-finisher')) {
        setTimeout(() => fireConfetti(), 200);
      }
    }
    this.render();
  },
};

document.addEventListener('DOMContentLoaded', () => RoadmapPage.init());
