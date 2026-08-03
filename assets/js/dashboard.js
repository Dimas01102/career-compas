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
      { label: 'Progress Keseluruhan', value: `${overallPct}%`, icon: 'trending-up' },
      { label: 'Streak Saat Ini', value: `${streak} hari`, icon: 'flame' },
      { label: 'Jam Belajar', value: `${hours} jam`, icon: 'clock' },
      { label: 'Skill Selesai', value: `${completed}`, icon: 'check-circle-2' },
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
    const hoursByCareer = CAREERS_DATA.map((c) => {
      const progress = CCData.getCareerProgress(c.id);
      const stages = ROADMAPS_DATA[c.id] || [];
      const hrs = stages.reduce((sum, s) => sum + (progress[s.id]?.completed ? s.hours : 0), 0);
      return { label: c.name.split(' ')[0], value: hrs };
    }).filter((d) => d.value > 0).slice(0, 6);

    const barData = hoursByCareer.length ? hoursByCareer : CAREERS_DATA.slice(0, 5).map((c) => ({ label: c.name.split(' ')[0], value: 0 }));
    ChartUtil.bar(document.getElementById('chart-distribution'), barData);

    const activity = CCData.getActivity().filter((a) => a.type === 'stage');
    const days = [];
    const dayInitials = ['M', 'S', 'S', 'R', 'K', 'J', 'S']; // Minggu..Sabtu
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const count = activity.filter((a) => a.date.slice(0, 10) === key).length;
      days.push({ label: dayInitials[d.getDay()], value: count });
    }
    ChartUtil.line(document.getElementById('chart-weekly'), days);

    const allStages = [];
    Object.entries(ROADMAPS_DATA).forEach(([careerId, stages]) => {
      const progress = CCData.getCareerProgress(careerId);
      stages.forEach((s) => allStages.push({ ...s, completed: !!progress[s.id]?.completed }));
    });
    const byDifficulty = ['Beginner', 'Intermediate', 'Advanced'].map((level) => ({
      label: labelDifficulty(level),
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
      el.innerHTML += `<p class="text-xs text-secondary mt-2">Selesaikan tahap roadmap untuk melihat rincian skill-mu.</p>`;
    }
  },

  renderActivity() {
    const list = CCData.getActivity().slice(0, 8);
    const el = document.getElementById('dash-activity');
    if (!list.length) {
      el.innerHTML = `
        <div class="empty-state">
          ${iconMarkup('activity', 'empty-state__icon')}
          <div class="empty-state__title">Belum ada aktivitas</div>
          <p class="empty-state__desc">Selesaikan satu tahap roadmap agar muncul di sini.</p>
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
          <div class="text-small" style="font-weight:600;">${a.label}${a.ref ? ` ${slugToTitle(String(a.ref))}` : ''}</div>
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
      showToast({ type: 'success', title: 'Target tersimpan' });
    });
  },

  buildPrintReport() {
    const completed = CCData.getTotalCompletedStages();
    const streak = CCData.getStreak();
    const hours = CCData.getTotalHoursLearned(ROADMAPS_DATA);
    const overallPct = this.computeOverallPct();
    const now = new Date();
    const generatedAt = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
      + ' ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    const careerRows = CAREERS_DATA
      .map((c) => {
        const stages = ROADMAPS_DATA[c.id] || [];
        const progress = CCData.getCareerProgress(c.id);
        const done = stages.filter((s) => progress[s.id]?.completed).length;
        const hrs = stages.reduce((sum, s) => sum + (progress[s.id]?.completed ? s.hours : 0), 0);
        return { name: c.name, done, total: stages.length, hrs };
      })
      .filter((r) => r.done > 0);

    const careerTable = careerRows.length
      ? `<table>
          <thead><tr><th>Career</th><th>Tahap selesai</th><th>Progress</th><th>Jam belajar</th></tr></thead>
          <tbody>
            ${careerRows.map((r) => `
              <tr>
                <td>${r.name}</td>
                <td>${r.done} / ${r.total}</td>
                <td>${Math.round((r.done / r.total) * 100)}%</td>
                <td>${r.hrs} jam</td>
              </tr>
            `).join('')}
          </tbody>
        </table>`
      : `<p class="pr-empty">Belum ada career yang dikerjakan.</p>`;

    const achievements = CCData.getAchievements();
    const unlockedAchievements = Achievements.defs.filter((d) => achievements[d.id]?.unlocked);
    const achievementTable = unlockedAchievements.length
      ? `<table>
          <thead><tr><th>Badge</th><th>Deskripsi</th><th>Tanggal terbuka</th></tr></thead>
          <tbody>
            ${unlockedAchievements.map((d) => `
              <tr>
                <td>${d.title}</td>
                <td>${d.desc}</td>
                <td>${formatDate(achievements[d.id].unlockedAt)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>`
      : `<p class="pr-empty">Belum ada pencapaian yang terbuka.</p>`;

    const recentActivity = CCData.getActivity().slice(0, 10);
    const activityTable = recentActivity.length
      ? `<table>
          <thead><tr><th>Aktivitas</th><th>Waktu</th></tr></thead>
          <tbody>
            ${recentActivity.map((a) => `
              <tr>
                <td>${a.label}${a.ref ? ` ${slugToTitle(String(a.ref))}` : ''}</td>
                <td>${formatDate(a.date)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>`
      : `<p class="pr-empty">Belum ada aktivitas tercatat.</p>`;

    return `
      <div class="pr-header">
        <div class="pr-brand">🧭 Career Compass</div>
        <div class="pr-meta">Laporan Progress Belajar<br>Dibuat pada ${generatedAt}</div>
      </div>

      <h2>Ringkasan</h2>
      <div class="pr-stats">
        <div class="pr-stat"><div class="pr-stat-value">${overallPct}%</div><div class="pr-stat-label">Progress keseluruhan</div></div>
        <div class="pr-stat"><div class="pr-stat-value">${streak} hari</div><div class="pr-stat-label">Streak saat ini</div></div>
        <div class="pr-stat"><div class="pr-stat-value">${hours} jam</div><div class="pr-stat-label">Jam belajar</div></div>
        <div class="pr-stat"><div class="pr-stat-value">${completed}</div><div class="pr-stat-label">Skill selesai</div></div>
      </div>

      <h2>Progress per Career</h2>
      ${careerTable}

      <h2>Achievements Terbuka</h2>
      ${achievementTable}

      <h2>Aktivitas Terbaru</h2>
      ${activityTable}

      <div class="pr-footer">Dihasilkan secara otomatis oleh Career Compass dari data yang tersimpan di perangkat ini.</div>
    `;
  },

  wireExport() {
    const btn = document.getElementById('export-progress');
    if (!btn) return;
    btn.addEventListener('click', () => {
      let report = document.getElementById('print-report');
      if (!report) {
        report = document.createElement('div');
        report.id = 'print-report';
        document.body.appendChild(report);
      }
      report.innerHTML = this.buildPrintReport();

      showToast({ type: 'info', title: 'Menyiapkan PDF...', desc: 'Pilih "Simpan sebagai PDF" di dialog cetak yang muncul.' });

      const cleanup = () => {
        document.body.classList.remove('is-printing');
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);

      setTimeout(() => {
        document.body.classList.add('is-printing');
        window.print();
      }, 350);
    });
  },

  wireReset() {
    const btn = document.getElementById('reset-progress');
    if (!btn) return;
    btn.addEventListener('click', () => {
      Modal.confirm({
        title: 'Reset semua progress?',
        body: 'Ini akan menghapus progress roadmap, pencapaian, dan pengaturan yang tersimpan di perangkat ini. Tindakan ini tidak bisa dibatalkan.',
        confirmLabel: 'Reset semuanya',
        onConfirm: () => {
          CCData.resetAll();
          showToast({ type: 'warning', title: 'Progress direset' });
          setTimeout(() => window.location.reload(), 800);
        },
      });
    });
  },
};

document.addEventListener('DOMContentLoaded', () => Dashboard.init());