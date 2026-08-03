const AchievementsPage = {
  init() {
    Achievements.evaluate({});
    this.render();
  },
  render() {
    const unlocked = CCData.getAchievements();
    const grid = document.getElementById('achievement-grid');
    const unlockedCount = Object.values(unlocked).filter((a) => a.unlocked).length;
    document.getElementById('achievement-count').textContent = `${unlockedCount} / ${Achievements.defs.length} unlocked`;
    const overallPct = Math.round((unlockedCount / Achievements.defs.length) * 100);
    document.getElementById('achievement-progress-fill').style.width = `${overallPct}%`;

    grid.innerHTML = Achievements.defs
      .map((def) => {
        const state = unlocked[def.id];
        const isUnlocked = !!(state && state.unlocked);
        return `
        <div class="card achievement ${isUnlocked ? '' : 'is-locked'} animate-scale-in">
          <div class="achievement__icon">${iconMarkup(isUnlocked ? def.icon : 'lock', 'icon')}</div>
          <div class="achievement__title">${def.title}</div>
          <div class="achievement__desc">${def.desc}</div>
          ${isUnlocked ? `<div class="achievement__date">Unlocked ${formatDate(state.unlockedAt)}</div>` : `<span class="badge badge--neutral">Locked</span>`}
        </div>
      `;
      })
      .join('');
    refreshIcons();
  },
};

document.addEventListener('DOMContentLoaded', () => AchievementsPage.init());
