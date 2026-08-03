const ACHIEVEMENTS_DEF = [
  { id: 'first-skill', title: 'Skill Pertama', desc: 'Selesaikan tahap roadmap pertamamu.', icon: 'sparkles' },
  { id: 'html-master', title: 'Master HTML', desc: 'Selesaikan tahap dasar-dasar HTML.', icon: 'code-2' },
  { id: 'css-wizard', title: 'Penyihir CSS', desc: 'Selesaikan tahap CSS atau styling.', icon: 'palette' },
  { id: 'javascript-hero', title: 'Pahlawan JavaScript', desc: 'Selesaikan tahap dasar-dasar JavaScript.', icon: 'zap' },
  { id: 'project-builder', title: 'Pembangun Proyek', desc: 'Selesaikan 5 tahap roadmap secara total.', icon: 'hammer' },
  { id: 'roadmap-finisher', title: 'Penuntas Roadmap', desc: 'Capai 100% pada roadmap career apa pun.', icon: 'trophy' },
  { id: 'consistent-learner', title: 'Pembelajar Konsisten', desc: 'Catat aktivitas 3 hari berturut-turut.', icon: 'flame' },
  { id: 'explorer', title: 'Penjelajah Karier', desc: 'Lihat roadmap untuk 3 career berbeda.', icon: 'compass' },
];

const Achievements = {
  defs: ACHIEVEMENTS_DEF,

  evaluate({ careerId, stageId, stageTitle } = {}) {
    const newlyUnlocked = [];
    const totalCompleted = CCData.getTotalCompletedStages();

    const tryUnlock = (id) => {
      if (CCData.unlockAchievement(id)) {
        const def = this.defs.find((d) => d.id === id);
        if (def) newlyUnlocked.push(def);
      }
    };

    if (totalCompleted >= 1) tryUnlock('first-skill');
    if (totalCompleted >= 5) tryUnlock('project-builder');

    if (stageTitle) {
      const t = stageTitle.toLowerCase();
      if (t.includes('html')) tryUnlock('html-master');
      if (t.includes('css') || t.includes('styling') || t.includes('visual design')) tryUnlock('css-wizard');
      if (t.includes('javascript')) tryUnlock('javascript-hero');
    }

    if (careerId) {
      const stages = ROADMAPS_DATA[careerId] || [];
      const pct = CCData.getCareerCompletionPct(careerId, stages.length);
      if (pct >= 100) tryUnlock('roadmap-finisher');
    }

    if (CCData.getStreak() >= 3) tryUnlock('consistent-learner');

    const viewed = new Set(CCData.getActivity().filter((a) => a.type === 'view-roadmap').map((a) => a.ref));
    if (viewed.size >= 3) tryUnlock('explorer');

    newlyUnlocked.forEach((def, i) => {
      setTimeout(() => {
        showToast({
          type: 'success',
          title: `Pencapaian terbuka: ${def.title}`,
          desc: def.desc,
        });
        fireConfetti();
      }, i * 400);
    });

    return newlyUnlocked;
  },

  logRoadmapView(careerId) {
    const already = CCData.getActivity().some((a) => a.type === 'view-roadmap' && a.ref === careerId);
    if (!already) {
      CCData.logActivity('view-roadmap', `Melihat roadmap`, careerId);
    }
    this.evaluate({});
  },
};
