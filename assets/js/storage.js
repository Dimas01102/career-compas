const STORAGE_PREFIX = 'cc:';

const Storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      console.warn('Storage.get gagal untuk', key, e);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Storage.set gagal untuk', key, e);
      return false;
    }
  },
  remove(key) {
    localStorage.removeItem(STORAGE_PREFIX + key);
  },
  clearAll() {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(STORAGE_PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  },
};

/* ---------- Helper domain ---------- */

const CCData = {
  getTheme() { return Storage.get('theme', 'light'); },
  setTheme(theme) { Storage.set('theme', theme); },

  getSelectedCareer() { return Storage.get('career', null); },
  setSelectedCareer(id) { Storage.set('career', id); },

  getSettings() { return Storage.get('settings', { weeklyGoalHours: 10, dailyGoalMinutes: 45 }); },
  setSettings(settings) { Storage.set('settings', settings); },

  getAllProgress() { return Storage.get('progress', {}); },
  getCareerProgress(careerId) {
    const all = this.getAllProgress();
    return all[careerId] || {};
  },
  setStageCompletion(careerId, stageId, completed) {
    const all = this.getAllProgress();
    if (!all[careerId]) all[careerId] = {};
    all[careerId][stageId] = {
      completed,
      completedAt: completed ? new Date().toISOString() : null,
    };
    Storage.set('progress', all);
    if (completed) {
      this.logActivity('stage', `Menyelesaikan "${stageId}"`, careerId);
    }
    return all[careerId];
  },
  getCareerCompletionPct(careerId, totalStages) {
    const progress = this.getCareerProgress(careerId);
    const done = Object.values(progress).filter((s) => s.completed).length;
    if (!totalStages) return 0;
    return Math.round((done / totalStages) * 100);
  },
  getTotalCompletedStages() {
    const all = this.getAllProgress();
    let count = 0;
    Object.values(all).forEach((career) => {
      Object.values(career).forEach((s) => { if (s.completed) count += 1; });
    });
    return count;
  },
  getTotalHoursLearned(roadmaps) {
    const all = this.getAllProgress();
    let hours = 0;
    Object.entries(all).forEach(([careerId, stages]) => {
      const stageDefs = (roadmaps[careerId] || []);
      Object.entries(stages).forEach(([stageId, s]) => {
        if (s.completed) {
          const def = stageDefs.find((d) => d.id === stageId);
          if (def) hours += def.hours;
        }
      });
    });
    return hours;
  },

  getAchievements() { return Storage.get('achievements', {}); },
  unlockAchievement(id) {
    const all = this.getAchievements();
    if (all[id] && all[id].unlocked) return false;
    all[id] = { unlocked: true, unlockedAt: new Date().toISOString() };
    Storage.set('achievements', all);
    this.logActivity('achievement', `Membuka pencapaian`, id);
    return true;
  },

  getActivity() { return Storage.get('activity', []); },
  logActivity(type, label, ref) {
    const list = this.getActivity();
    list.unshift({ type, label, ref, date: new Date().toISOString() });
    Storage.set('activity', list.slice(0, 40));
  },

  getStreak() {
    const activity = this.getActivity();
    if (!activity.length) return 0;
    const days = new Set(activity.map((a) => a.date.slice(0, 10)));
    let streak = 0;
    let cursor = new Date();
    for (;;) {
      const key = cursor.toISOString().slice(0, 10);
      if (days.has(key)) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  },

  getNavCount() { return Storage.get('navCount', 0); },
  incrementNavCount() {
    const next = this.getNavCount() + 1;
    Storage.set('navCount', next);
    return next;
  },
  isCmdkHintShown() { return Storage.get('cmdkHintShown', false); },
  markCmdkHintShown() { Storage.set('cmdkHintShown', true); },

  resetAll() {
    Storage.clearAll();
  },
};
