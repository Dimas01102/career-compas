# Career Compass

**Build Your Career Step by Step.**

Career Compass is an interactive, local-first learning roadmap platform for students, fresh graduates, and career switchers. Built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)** without frameworks or build tools. Simply open `index.html` and start using the application.

---

## Product Summary

| Item | Description |
|------|-------------|
| **Problem** | Many people know the career they want but are unsure what skills to learn or where to begin. |
| **Solution** | Career Compass provides structured learning roadmaps, progress tracking, achievements, and a personal dashboard to guide users toward their goals. |
| **Target Users** | Students, university students, fresh graduates, and career switchers. |
| **Core Flow** | Choose a career → Follow the roadmap → Complete learning stages → Track progress → Unlock achievements. |
| **Data Storage** | All user data is stored locally using LocalStorage. No account is required. |

---

## Features

- Career Explorer
- Interactive Career Roadmaps
- Progress Tracking
- Achievement System
- Personal Dashboard
- Resource Library
- Dark / Light Theme
- Command Palette (`Ctrl + K`)
- Export & Reset Progress
- Responsive Design
- Local Storage Persistence

---

## Project Structure

```text
career-compass/
│
├── index.html
├── README.md
│
├── assets/
│   ├── css/
│   ├── js/
│   ├── data/
│   └── images/
│
└── pages/
    ├── index.html
    ├── career.html
    ├── roadmap.html
    ├── dashboard.html
    ├── achievements.html
    ├── resources.html
    └── 404.html
```

---

## Application Pages

| Page | Description |
|------|-------------|
| Home | Landing page with introduction and featured careers |
| Career Explorer | Browse and search available careers |
| Roadmap | Learning roadmap for each selected career |
| Dashboard | View statistics, goals, and recent activities |
| Achievements | Display unlocked and locked badges |
| Resources | Learning materials and references |
| 404 | Custom error page |

---

## Design System

### Colors

- Primary : `#2563EB`
- Background : White / Near White
- Success : Green
- Warning : Orange
- Danger : Red

### Typography

- Font : Inter
- Heading 1 : 48px
- Heading 2 : 36px
- Heading 3 : 24px
- Body : 16px
- Small : 14px

### Layout

- 12 Column Grid
- Maximum Container Width : 1200px
- 8px Spacing System

---

## Local Storage

The application stores data locally using LocalStorage.

| Key | Purpose |
|------|---------|
| `cc:theme` | Theme preference |
| `cc:career` | Last selected career |
| `cc:progress` | Roadmap progress |
| `cc:achievements` | Achievement status |
| `cc:settings` | User goals and settings |
| `cc:activity` | Recent activity history |

---

## Getting Started

Clone the repository.

```bash
git clone https://github.com/Dimas01102/career-compas.git
```

Open the project folder.

```bash
cd career-compas
```

Run the application by opening:

```text
index.html
```

No installation, package manager, or build process is required.

---

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- LocalStorage API
- Lucide Icons

---

## Highlights

- No Framework
- No Build Tools
- Lightweight
- Fully Responsive
- Local First
- Beginner Friendly
- Easy to Customize

---

## License

This project is intended for educational and portfolio purposes.