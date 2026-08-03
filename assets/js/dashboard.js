const Dashboard = {
  init() {
    this.renderStats();
    this.renderCharts();
    this.renderActivity();
    this.renderGoals();
    this.wireExport();
    this.wireReset();
  },

  computeOverallPct() {
    const totalStages = Object.values(ROADMAPS_DATA).reduce((s, arr) => s + arr.length, 0);
    const completed = CCData.getTotalCompletedStages();
    return totalStages ? Math.round((completed / totalStages) * 100) : 0;
  },

  renderStats() {
    const completed = CCData.getTotalCompletedStages();
    const streak = CCData.getStreak();
    const hours = CCData.getTotalHoursLearned(ROADMAPS_DATA);
    const overallPct = this.computeOverallPct();
    const activeCareers = Object.keys(CCData.getAllProgress()).filter((id) => {
      const p = CCData.getCareerProgress(id);
      return Object.values(p).some((s) => s.completed);
    }).length;

    const stats = [
      { label: 'Overall Progress', value: `${overallPct}%`, icon: 'trending-up' },
      { label: 'Current Streak', value: `${streak} day${streak === 1 ? '' : 's'}`, icon: 'flame' },
      { label: 'Hours Learned', value: `${hours}h`, icon: 'clock' },
      { label: 'Skills Completed', value: `${completed}`, icon: 'check-circle-2' },
    ];

    document.getElementById('dash-stats').innerHTML = stats
      .map((s) => `
      <div class="card stat-card animate-slide-up">
        <div class="stat-card__top">
          <span class="stat-card__label">${s.label}</span>
          <div class="stat-card__icon">${iconMarkup(s.icon, 'icon')}</div>
        </div>
        <div class="stat-card__value">${s.value}</div>
      </div>
    `)
      .join('');

    const empty = document.getElementById('dash-empty');
    if (empty) empty.classList.toggle('hidden', activeCareers > 0 || completed > 0);
    refreshIcons();
  },

  renderCharts() {
    // Learning Distribution hours by career (top 5 with activity, else top 5 by size)
    const hoursByCareer = CAREERS_DATA.map((c) => {
      const progress = CCData.getCareerProgress(c.id);
      const stages = ROADMAPS_DATA[c.id] || [];
      const hrs = stages.reduce((sum, s) => sum + (progress[s.id]?.completed ? s.hours : 0), 0);
      return { label: c.name.split(' ')[0], value: hrs };
    }).filter((d) => d.value > 0).slice(0, 6);

    const barData = hoursByCareer.length ? hoursByCareer : CAREERS_DATA.slice(0, 5).map((c) => ({ label: c.name.split(' ')[0], value: 0 }));
    ChartUtil.bar(document.getElementById('chart-distribution'), barData);

    // Weekly Progress stages completed per day, last 7 days
    const activity = CCData.getActivity().filter((a) => a.type === 'stage');
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const count = activity.filter((a) => a.date.slice(0, 10) === key).length;
      days.push({ label: d.toLocaleDateString(undefined, { weekday: 'short' })[0], value: count });
    }
    ChartUtil.line(document.getElementById('chart-weekly'), days);

    // Skill Completion donut across difficulty levels
    const allStages = [];
    Object.entries(ROADMAPS_DATA).forEach(([careerId, stages]) => {
      const progress = CCData.getCareerProgress(careerId);
      stages.forEach((s) => allStages.push({ ...s, completed: !!progress[s.id]?.completed }));
    });
    const byDifficulty = ['Beginner', 'Intermediate', 'Advanced'].map((level) => ({
      label: level,
      value: allStages.filter((s) => s.difficulty === level && s.completed).length,
      color: level === 'Beginner' ? ChartUtil.getCSSVar('--color-success') : level === 'Intermediate' ? ChartUtil.getCSSVar('--color-warning') : ChartUtil.getCSSVar('--color-accent'),
    }));
    ChartUtil.donut(document.getElementById('chart-skills'), byDifficulty);
    this.renderDonutLegend(byDifficulty);
  },

  renderDonutLegend(data) {
    const el = document.getElementById('chart-skills-legend');
    if (!el) return;
    const total = data.reduce((s, d) => s + d.value, 0);
    el.innerHTML = data
      .map((d) => `
      <div class="flex items-center gap-2 text-small">
        <span style="width:10px;height:10px;border-radius:3px;background:${d.color};display:inline-block;"></span>
        <span class="text-secondary">${d.label}</span>
        <span style="margin-left:auto;font-weight:600;">${d.value}</span>
      </div>
    `)
      .join('');
    if (total === 0) {
      el.innerHTML += `<p class="text-xs text-secondary mt-2">Complete stages to see your skill breakdown.</p>`;
    }
  },

  renderActivity() {
    const list = CCData.getActivity().slice(0, 8);
    const el = document.getElementById('dash-activity');
    if (!list.length) {
      el.innerHTML = `
        <div class="empty-state">
          ${iconMarkup('activity', 'empty-state__icon')}
          <div class="empty-state__title">No activity yet</div>
          <p class="empty-state__desc">Complete a roadmap stage to see it show up here.</p>
        </div>`;
      refreshIcons();
      return;
    }
    const iconFor = { stage: 'check-circle-2', achievement: 'trophy', 'view-roadmap': 'eye' };
    el.innerHTML = list
      .map((a) => `
      <div class="flex items-center gap-3" style="padding:12px 0;border-bottom:1px solid var(--color-border);">
        <div class="stat-card__icon">${iconMarkup(iconFor[a.type] || 'circle', 'icon')}</div>
        <div>
          <div class="text-small" style="font-weight:600;">${a.label}${a.ref ? ` - ${slugToTitle(String(a.ref))}` : ''}</div>
          <div class="text-xs text-secondary">${timeAgo(a.date)}</div>
        </div>
      </div>
    `)
      .join('');
    refreshIcons();
  },

  renderGoals() {
    const settings = CCData.getSettings();
    const weeklyInput = document.getElementById('goal-weekly');
    const dailyInput = document.getElementById('goal-daily');
    if (!weeklyInput) return;
    weeklyInput.value = settings.weeklyGoalHours;
    dailyInput.value = settings.dailyGoalMinutes;
    document.getElementById('goal-save').addEventListener('click', () => {
      CCData.setSettings({
        weeklyGoalHours: Number(weeklyInput.value) || 0,
        dailyGoalMinutes: Number(dailyInput.value) || 0,
      });
      showToast({ type: 'success', title: 'Goals saved' });
    });
  },

  wireExport() {
    const btn = document.getElementById('export-progress');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        progress: CCData.getAllProgress(),
        achievements: CCData.getAchievements(),
        settings: CCData.getSettings(),
        activity: CCData.getActivity(),
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'career-compass-progress.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast({ type: 'success', title: 'Progress exported', desc: 'career-compass-progress.json downloaded.' });
    });
  },

  wireReset() {
    const btn = document.getElementById('reset-progress');
    if (!btn) return;
    btn.addEventListener('click', () => {
      Modal.confirm({
        title: 'Reset all progress?',
        body: 'This clears your saved roadmap progress, achievements, and settings on this device. This cannot be undone.',
        confirmLabel: 'Reset everything',
        onConfirm: () => {
          CCData.resetAll();
          showToast({ type: 'warning', title: 'Progress reset' });
          setTimeout(() => window.location.reload(), 800);
        },
      });
    });
  },
};

document.addEventListener('DOMContentLoaded', () => Dashboard.init());
