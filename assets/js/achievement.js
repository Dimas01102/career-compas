const ACHIEVEMENTS_DEF = [
  { id: 'first-skill', title: 'First Skill', desc: 'Complete your first roadmap stage.', icon: 'sparkles' },
  { id: 'html-master', title: 'HTML Master', desc: 'Complete an HTML foundations stage.', icon: 'code-2' },
  { id: 'css-wizard', title: 'CSS Wizard', desc: 'Complete a CSS or styling stage.', icon: 'palette' },
  { id: 'javascript-hero', title: 'JavaScript Hero', desc: 'Complete a JavaScript fundamentals stage.', icon: 'zap' },
  { id: 'project-builder', title: 'Project Builder', desc: 'Complete 5 roadmap stages total.', icon: 'hammer' },
  { id: 'roadmap-finisher', title: 'Roadmap Finisher', desc: 'Reach 100% on any career roadmap.', icon: 'trophy' },
  { id: 'consistent-learner', title: 'Consistent Learner', desc: 'Log activity 3 days in a row.', icon: 'flame' },
  { id: 'explorer', title: 'Career Explorer', desc: 'View roadmaps for 3 different careers.', icon: 'compass' },
];

const Achievements = {
  defs: ACHIEVEMENTS_DEF,

  /** Call after any progress-changing action to check for new unlocks. */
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
          title: `Achievement unlocked: ${def.title}`,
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
      CCData.logActivity('view-roadmap', `Viewed roadmap`, careerId);
    }
    this.evaluate({});
  },
};
