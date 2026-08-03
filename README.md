# Career Compass

**Build Your Career Step by Step.**

Career Compass is an interactive, local-first learning-roadmap platform for students, fresh graduates, and career switchers. Built with **HTML5, CSS3, and vanilla ES6+ JavaScript only** no frameworks, no build step. Open `index.html` and it works.

> **Bahasa:** seluruh antarmuka (UI text, data career/roadmap/resource, toast, achievement) sudah dalam **Bahasa Indonesia**. Token internal untuk logic (mis. `difficulty: "Beginner"`, `category: "Article"`) tetap dalam Bahasa Inggris di data layer agar filter & pencarian tetap stabil ditampilkan ke pengguna lewat kamus label di `assets/js/utils.js` (`LABELS`, `labelDifficulty()`, `labelCategory()`).

---

## 1. Product summary (PRD)

| | |
|---|---|
| **Problem** | People know *what* career they want, but not *what to learn, in what order*. |
| **Solution** | A structured, checkable roadmap per career, with progress tracking, gamified achievements, and a personal dashboard all saved locally, no account needed. |
| **Primary users** | Students, university students (e.g. Software Engineering / TRPL majors), fresh graduates, career switchers. |
| **Core loop** | Pick a career → follow roadmap stages → check off progress → see it reflected on the dashboard → unlock achievements → stay consistent. |
| **Success signal** | Returning users who complete stages and keep a streak going. |

## 2. Information architecture

```
/                     → redirects to /pages/index.html
/pages/index.html     → Landing (hero, features, how it works, categories, testimonials, FAQ, CTA)
/pages/career.html    → Career Explorer (searchable/filterable grid of 12 careers)
/pages/roadmap.html   → Roadmap timeline for a selected career (?career=<id>)
/pages/dashboard.html → Stats, charts, goals, recent activity, export/reset
/pages/achievements.html → Badge grid (locked/unlocked)
/pages/resources.html → Searchable resource library (articles/videos/docs/courses)
/pages/404.html       → Not-found page
```

## 3. User flow (typical)

1. Land on **Home** → click "Explore Careers".
2. **Career Explorer** → search/filter → click "View Roadmap" on a card.
3. **Roadmap** → expand a stage → read resources/projects → check "Mark stage as complete".
4. Toast confirms completion; achievement toasts + confetti fire when a badge unlocks.
5. **Dashboard** updates automatically (stats, charts, streak, activity feed).
6. **Achievements** page shows badge collection growing over time.
7. **Resources** page available any time as a standalone reference library.
8. Command palette (`Ctrl/Cmd+K`) available everywhere for fast navigation and quick actions (toggle theme, reset progress).

## 4. Component hierarchy (high level)

```
App (app.js) bootstraps every page
├── Navbar + mobile nav + scroll progress bar
├── Theme (dark/light toggle, persisted)
├── CommandPalette (Ctrl/Cmd+K)
├── Modal (reusable confirm dialog)
├── Toast stack (global notifications)
└── Page controller (one per page)
    ├── HomePage        → category grid + hero roadmap preview
    ├── CareerExplorer   → SearchFilter-driven career grid
    ├── RoadmapPage       → timeline, stage expand/collapse, completion, progress ring
    ├── Dashboard          → stat cards, 3 canvas charts, goals form, activity feed
    ├── AchievementsPage → badge grid driven by Achievements.evaluate()
    └── ResourcesPage      → SearchFilter-driven resource grid
```

## 5. Design system

- **Colors**: white/near-white surfaces, `#2563EB` accent, semantic success/warning/danger see `assets/css/variables.css`. Dark theme overrides in `assets/css/themes.css` via `[data-theme="dark"]`.
- **Type**: Inter, H1 48px / H2 36px / H3 24px / body 16px / small 14px.
- **Spacing**: 8px system (`--space-1` = 4px through `--space-12` = 128px).
- **Grid**: 12-column `.grid-12`, `--container-max: 1200px`.
- **Motion**: 150–250ms, `cubic-bezier(0.4,0,0.2,1)`, respects `prefers-reduced-motion`.
- **Icons**: [Lucide](https://lucide.dev) via CDN (`<i data-lucide="...">` + `lucide.createIcons()`).

## 6. Folder structure

```
career-compass/
├── index.html              (redirects to pages/index.html)
├── README.md
├── assets/
│   ├── css/
│   │   ├── variables.css   (design tokens)
│   │   ├── themes.css      (dark mode)
│   │   ├── base.css        (reset + element defaults)
│   │   ├── layout.css      (nav, footer, grid, shells)
│   │   ├── components.css  (buttons, cards, modal, toast, command palette, timeline…)
│   │   ├── animations.css
│   │   ├── utilities.css
│   │   └── pages.css       (page-specific layout)
│   ├── js/
│   │   ├── utils.js         (toast, confetti, formatting helpers)
│   │   ├── storage.js        (LocalStorage wrapper + schema, see below)
│   │   ├── theme.js
│   │   ├── chart.js          (canvas bar/line/donut/ring no chart library)
│   │   ├── achievement.js    (badge definitions + unlock logic)
│   │   ├── modal.js
│   │   ├── command.js        (Ctrl/Cmd+K palette)
│   │   ├── search.js         (generic search/filter wiring)
│   │   ├── app.js             (shared bootstrap: nav, theme, scroll bar, FAQ…)
│   │   ├── home.js, career.js, roadmap.js, dashboard.js,
│   │   │   achievements-page.js, resources-page.js   (per-page controllers)
│   ├── data/
│   │   ├── careers.json / roadmaps.json / resources.json   (source data, for reference)
│   │   └── data.js            (same data as JS globals see note below)
│   └── images/icons/           (reserved; icons are loaded from Lucide CDN)
└── pages/
    ├── index.html, career.html, roadmap.html, dashboard.html,
    │   achievements.html, resources.html, 404.html
```

> **Why `data.js` as well as the `.json` files?** Opening `index.html` directly from disk (`file://`) is how most people will use this deliverable. Browsers block `fetch()` of local files under `file://` due to CORS policy, which would break a JSON-fetch approach with no server running. `data.js` assigns the exact same content to plain JS globals (`CAREERS_DATA`, `ROADMAPS_DATA`, `RESOURCES_DATA`) so the app works instantly with zero setup. The `.json` files are kept in sync for reference/editing if you edit them, regenerate `data.js` (or point your own build step at the JSON instead).

## 7. LocalStorage schema

All keys are prefixed `cc:`.

| Key | Shape | Purpose |
|---|---|---|
| `cc:theme` | `"light" \| "dark"` | Theme preference |
| `cc:career` | `string \| null` | Last-viewed career id |
| `cc:progress` | `{ [careerId]: { [stageId]: { completed: bool, completedAt: ISOString } } }` | Roadmap checklist state |
| `cc:achievements` | `{ [achievementId]: { unlocked: bool, unlockedAt: ISOString } }` | Badge state |
| `cc:settings` | `{ weeklyGoalHours: number, dailyGoalMinutes: number }` | Learning goals |
| `cc:activity` | `[{ type, label, ref, date }]` (capped at 40, newest first) | Recent activity feed / streak source |

Reset via the Dashboard's "Reset" button or the command palette's "Reset Progress" command (both ask for confirmation first). Export a JSON snapshot via the Dashboard's "Export progress" button.

## 8. Running it

No build step, no server required just open:

```
career-compass/index.html
```

in a browser. (Opening it via a static server like `npx serve` also works and is recommended if you want clean URLs.)

## 9. Progressive disclosure (Ctrl/Cmd+K)

Command palette tidak digembar-gemborkan sejak halaman pertama dibuka. `assets/js/app.js` (`initProgressiveDisclosure`) mencatat setiap klik navigasi manual (`cc:navCount` di LocalStorage); setelah 3 kali berpindah halaman secara manual, muncul satu toast tip yang memperkenalkan `Ctrl/Cmd+K` hanya sekali (`cc:cmdkHintShown`). Membuka command palette secara manual juga langsung menandai hint sebagai sudah ditampilkan.

## 10. Audit notes

- All JavaScript files pass `node --check` (no syntax errors).
- All `careers.json` stage counts match their `roadmaps.json` entry exactly (12/12 careers).
- Every in-app link, script `src`, and stylesheet `href` across all 7 pages was verified to resolve to a real file.
- Every DOM id referenced by each page's JavaScript controller was verified to exist in that page's HTML.
- Custom checkbox and expand/collapse controls carry `role`, `aria-*`, and keyboard (`Enter`/`Space`) support in addition to click handlers.
- `prefers-reduced-motion` is respected globally.
