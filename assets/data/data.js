const CAREERS_DATA = [
  {
    "id": "frontend",
    "name": "Frontend Developer",
    "icon": "layout-template",
    "description": "Build the interfaces people touch every day turning designs into fast, accessible, interactive experiences in the browser.",
    "salary": "$55k – $110k",
    "duration": "4–6 months",
    "difficulty": "Beginner",
    "stages": 10
  },
  {
    "id": "backend",
    "name": "Backend Developer",
    "icon": "server",
    "description": "Design the systems behind the interface APIs, databases, and business logic that keep products running reliably.",
    "salary": "$60k – $120k",
    "duration": "5–7 months",
    "difficulty": "Intermediate",
    "stages": 9
  },
  {
    "id": "fullstack",
    "name": "Full Stack Developer",
    "icon": "layers",
    "description": "Own the whole product from database schema to the pixel on screen. Broad, versatile, and always in demand.",
    "salary": "$65k – $130k",
    "duration": "7–9 months",
    "difficulty": "Intermediate",
    "stages": 9
  },
  {
    "id": "uiux",
    "name": "UI/UX Designer",
    "icon": "pen-tool",
    "description": "Research how people think, then shape products around it wireframes, prototypes, and interfaces that feel obvious.",
    "salary": "$50k - $105k",
    "duration": "4-6 months",
    "difficulty": "Beginner",
    "stages": 7
  },
  {
    "id": "mobile",
    "name": "Mobile Developer",
    "icon": "smartphone",
    "description": "Build native and cross-platform apps that live in people's pockets, optimized for touch, speed, and offline use.",
    "salary": "$60k - $125k",
    "duration": "5-7 months",
    "difficulty": "Intermediate",
    "stages": 8
  },
  {
    "id": "cloud",
    "name": "Cloud Engineer",
    "icon": "cloud",
    "description": "Design and operate infrastructure that scales provisioning, networking, and reliability across cloud platforms.",
    "salary": "$70k - $135k",
    "duration": "6-8 months",
    "difficulty": "Advanced",
    "stages": 8
  },
  {
    "id": "cybersecurity",
    "name": "Cyber Security Analyst",
    "icon": "shield",
    "description": "Defend systems and data finding weaknesses before attackers do, and responding fast when something breaks.",
    "salary": "$65k - $130k",
    "duration": "6-9 months",
    "difficulty": "Advanced",
    "stages": 8
  },
  {
    "id": "ai-engineer",
    "name": "AI Engineer",
    "icon": "brain-circuit",
    "description": "Build applications powered by machine learning models from prompt design to production inference pipelines.",
    "salary": "$75k - $150k",
    "duration": "7-10 months",
    "difficulty": "Advanced",
    "stages": 9
  },
  {
    "id": "data-analyst",
    "name": "Data Analyst",
    "icon": "bar-chart-3",
    "description": "Turn raw numbers into decisions cleaning data, building dashboards, and telling the story behind the metrics.",
    "salary": "$50k - $100k",
    "duration": "4-6 months",
    "difficulty": "Beginner",
    "stages": 7
  },
  {
    "id": "machine-learning",
    "name": "Machine Learning Engineer",
    "icon": "cpu",
    "description": "Train, evaluate, and ship models at scale the math and the engineering discipline that makes it production-ready.",
    "salary": "$80k - $155k",
    "duration": "8-10 months",
    "difficulty": "Advanced",
    "stages": 9
  },
  {
    "id": "devops",
    "name": "DevOps Engineer",
    "icon": "git-branch",
    "description": "Bridge development and operations automated pipelines, monitoring, and infrastructure as code.",
    "salary": "$70k - $135k",
    "duration": "6-8 months",
    "difficulty": "Advanced",
    "stages": 8
  },
  {
    "id": "game-dev",
    "name": "Game Developer",
    "icon": "gamepad-2",
    "description": "Build the worlds people play in gameplay systems, rendering, and the feel that keeps players coming back.",
    "salary": "$55k - $115k",
    "duration": "7-9 months",
    "difficulty": "Intermediate",
    "stages": 8
  }
];
const ROADMAPS_DATA = {
  "frontend": [
    {
      "id": "html",
      "title": "HTML Fundamentals",
      "description": "Learn semantic markup, document structure, and accessibility basics.",
      "difficulty": "Beginner",
      "hours": 12,
      "resources": [
        {
          "title": "MDN HTML Guide",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTML",
          "type": "Documentation"
        },
        {
          "title": "HTML Crash Course",
          "url": "https://www.youtube.com/results?search_query=html+crash+course",
          "type": "Video"
        }
      ],
      "projects": [
        "Build a semantic personal profile page",
        "Markup a resume using only HTML"
      ]
    },
    {
      "id": "css",
      "title": "CSS Styling",
      "description": "Master the box model, flexbox, grid, and responsive design.",
      "difficulty": "Beginner",
      "hours": 20,
      "resources": [
        {
          "title": "MDN CSS Guide",
          "url": "https://developer.mozilla.org/en-US/docs/Web/CSS",
          "type": "Documentation"
        },
        {
          "title": "CSS Grid Course",
          "url": "https://css-tricks.com/snippets/css/complete-guide-grid/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Recreate a landing page from a screenshot",
        "Build a responsive pricing table"
      ]
    },
    {
      "id": "responsive",
      "title": "Responsive Design",
      "description": "Design layouts that adapt across breakpoints and devices.",
      "difficulty": "Beginner",
      "hours": 10,
      "resources": [
        {
          "title": "Responsive Web Design Basics",
          "url": "https://web.dev/responsive-web-design-basics/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Make an existing project mobile-first",
        "Build a responsive navigation bar"
      ]
    },
    {
      "id": "git",
      "title": "Git & GitHub",
      "description": "Version control fundamentals: commits, branches, and collaboration.",
      "difficulty": "Beginner",
      "hours": 8,
      "resources": [
        {
          "title": "Git Handbook",
          "url": "https://guides.github.com/introduction/git-handbook/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Push your first repository",
        "Practice a feature-branch workflow"
      ]
    },
    {
      "id": "javascript",
      "title": "JavaScript Fundamentals",
      "description": "Variables, functions, control flow, and ES6+ syntax.",
      "difficulty": "Intermediate",
      "hours": 30,
      "resources": [
        {
          "title": "JavaScript.info",
          "url": "https://javascript.info/",
          "type": "Documentation"
        },
        {
          "title": "Eloquent JavaScript",
          "url": "https://eloquentjavascript.net/",
          "type": "Course"
        }
      ],
      "projects": [
        "Build a to-do list app",
        "Build a simple calculator"
      ]
    },
    {
      "id": "dom",
      "title": "DOM Manipulation",
      "description": "Selecting, updating, and reacting to changes in the page.",
      "difficulty": "Intermediate",
      "hours": 15,
      "resources": [
        {
          "title": "MDN DOM Guide",
          "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build an interactive quiz app",
        "Build a dynamic image gallery"
      ]
    },
    {
      "id": "async",
      "title": "Async JavaScript",
      "description": "Promises, async/await, and event-driven programming.",
      "difficulty": "Intermediate",
      "hours": 12,
      "resources": [
        {
          "title": "MDN Async JS",
          "url": "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Fetch and render weather data",
        "Build a debounced search box"
      ]
    },
    {
      "id": "api",
      "title": "Working with APIs",
      "description": "Fetch, REST conventions, and handling real-world data.",
      "difficulty": "Intermediate",
      "hours": 14,
      "resources": [
        {
          "title": "REST API Tutorial",
          "url": "https://restfulapi.net/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Consume a public API in a dashboard",
        "Build a paginated data table"
      ]
    },
    {
      "id": "framework",
      "title": "Modern Framework (React/Vue)",
      "description": "Componentizing UI and managing state at scale.",
      "difficulty": "Advanced",
      "hours": 25,
      "resources": [
        {
          "title": "React Docs",
          "url": "https://react.dev/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Rebuild a past project in React",
        "Build a small SPA with routing"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment",
      "description": "Shipping a production build to the web.",
      "difficulty": "Beginner",
      "hours": 6,
      "resources": [
        {
          "title": "Deploying Static Sites",
          "url": "https://vercel.com/docs",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Deploy your portfolio to a live URL"
      ]
    }
  ],
  "backend": [
    {
      "id": "prog-basics",
      "title": "Programming Fundamentals",
      "description": "Core syntax, data structures, and logic in a backend language.",
      "difficulty": "Beginner",
      "hours": 20,
      "resources": [
        {
          "title": "Learn a Backend Language",
          "url": "https://www.python.org/about/gettingstarted/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Write basic CLI scripts"
      ]
    },
    {
      "id": "git",
      "title": "Git & Version Control",
      "description": "Branching, merging, and collaborative workflows.",
      "difficulty": "Beginner",
      "hours": 8,
      "resources": [
        {
          "title": "Git Handbook",
          "url": "https://guides.github.com/introduction/git-handbook/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Manage a repo with feature branches"
      ]
    },
    {
      "id": "http",
      "title": "HTTP & Web Fundamentals",
      "description": "Requests, responses, status codes, and headers.",
      "difficulty": "Beginner",
      "hours": 8,
      "resources": [
        {
          "title": "HTTP Overview",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a raw HTTP server"
      ]
    },
    {
      "id": "databases",
      "title": "Databases & SQL",
      "description": "Relational modeling, queries, and indexing.",
      "difficulty": "Intermediate",
      "hours": 20,
      "resources": [
        {
          "title": "SQL Tutorial",
          "url": "https://www.postgresqltutorial.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Design a schema for a blog",
        "Write complex joins and aggregations"
      ]
    },
    {
      "id": "api-design",
      "title": "REST API Design",
      "description": "Designing clean, versioned, resource-oriented APIs.",
      "difficulty": "Intermediate",
      "hours": 18,
      "resources": [
        {
          "title": "REST API Design Guide",
          "url": "https://restfulapi.net/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a CRUD API for a bookstore"
      ]
    },
    {
      "id": "auth",
      "title": "Authentication & Security",
      "description": "Sessions, tokens, hashing, and common vulnerabilities.",
      "difficulty": "Intermediate",
      "hours": 16,
      "resources": [
        {
          "title": "OWASP Top 10",
          "url": "https://owasp.org/www-project-top-ten/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Add JWT auth to your API"
      ]
    },
    {
      "id": "orm",
      "title": "ORMs & Migrations",
      "description": "Mapping objects to database tables safely.",
      "difficulty": "Intermediate",
      "hours": 12,
      "resources": [
        {
          "title": "ORM Concepts",
          "url": "https://www.prisma.io/dataguide/types/relational/what-is-an-orm",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Migrate a raw-SQL project to an ORM"
      ]
    },
    {
      "id": "testing",
      "title": "Testing & Debugging",
      "description": "Unit and integration tests for backend logic.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Testing Fundamentals",
          "url": "https://martinfowler.com/testing/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Write a test suite for your API"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment & Scaling",
      "description": "Containerization and deploying backend services.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "Docker Basics",
          "url": "https://docs.docker.com/get-started/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Containerize and deploy your API"
      ]
    }
  ],
  "fullstack": [
    {
      "id": "html-css",
      "title": "HTML & CSS",
      "description": "Foundations of markup and styling.",
      "difficulty": "Beginner",
      "hours": 18,
      "resources": [
        {
          "title": "MDN HTML/CSS",
          "url": "https://developer.mozilla.org/en-US/docs/Learn",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a static landing page"
      ]
    },
    {
      "id": "javascript",
      "title": "JavaScript Fundamentals",
      "description": "Core language features and DOM basics.",
      "difficulty": "Beginner",
      "hours": 25,
      "resources": [
        {
          "title": "JavaScript.info",
          "url": "https://javascript.info/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build an interactive form"
      ]
    },
    {
      "id": "frontend-framework",
      "title": "Frontend Framework",
      "description": "Component-based UI development.",
      "difficulty": "Intermediate",
      "hours": 25,
      "resources": [
        {
          "title": "React Docs",
          "url": "https://react.dev/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a multi-page SPA"
      ]
    },
    {
      "id": "backend-lang",
      "title": "Backend Language & Server",
      "description": "Server-side logic and routing.",
      "difficulty": "Intermediate",
      "hours": 20,
      "resources": [
        {
          "title": "Node.js Guide",
          "url": "https://nodejs.org/en/docs",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a REST server"
      ]
    },
    {
      "id": "databases",
      "title": "Databases",
      "description": "Relational and non-relational data modeling.",
      "difficulty": "Intermediate",
      "hours": 18,
      "resources": [
        {
          "title": "SQL Tutorial",
          "url": "https://www.postgresqltutorial.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Design and query a normalized schema"
      ]
    },
    {
      "id": "api-integration",
      "title": "Connecting Frontend & Backend",
      "description": "Fetching, state, and error handling across the stack.",
      "difficulty": "Intermediate",
      "hours": 16,
      "resources": [
        {
          "title": "REST API Tutorial",
          "url": "https://restfulapi.net/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Wire a React app to your own API"
      ]
    },
    {
      "id": "auth",
      "title": "Authentication",
      "description": "End-to-end auth across client and server.",
      "difficulty": "Intermediate",
      "hours": 14,
      "resources": [
        {
          "title": "OWASP Top 10",
          "url": "https://owasp.org/www-project-top-ten/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Add login/signup to your app"
      ]
    },
    {
      "id": "testing",
      "title": "Testing",
      "description": "Testing across the full stack.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Testing Fundamentals",
          "url": "https://martinfowler.com/testing/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Write end-to-end tests for a feature"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment",
      "description": "Shipping a full-stack app to production.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "Deploying Full-Stack Apps",
          "url": "https://vercel.com/docs",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Deploy your full-stack capstone project"
      ]
    }
  ],
  "uiux": [
    {
      "id": "design-thinking",
      "title": "Design Thinking",
      "description": "Empathize, define, ideate the foundations of UX process.",
      "difficulty": "Beginner",
      "hours": 10,
      "resources": [
        {
          "title": "IDEO Design Thinking",
          "url": "https://designthinking.ideo.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Run a mini design sprint on a real problem"
      ]
    },
    {
      "id": "research",
      "title": "User Research",
      "description": "Interviews, surveys, and synthesizing insights.",
      "difficulty": "Beginner",
      "hours": 14,
      "resources": [
        {
          "title": "Nielsen Norman Group",
          "url": "https://www.nngroup.com/articles/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Conduct 5 user interviews and synthesize findings"
      ]
    },
    {
      "id": "wireframing",
      "title": "Wireframing",
      "description": "Low-fidelity structure before visual polish.",
      "difficulty": "Beginner",
      "hours": 10,
      "resources": [
        {
          "title": "Wireframing Basics",
          "url": "https://www.nngroup.com/articles/wireframing/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Wireframe a mobile app flow"
      ]
    },
    {
      "id": "visual-design",
      "title": "Visual Design",
      "description": "Color, typography, and layout systems.",
      "difficulty": "Intermediate",
      "hours": 16,
      "resources": [
        {
          "title": "Refactoring UI",
          "url": "https://www.refactoringui.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Design a component library"
      ]
    },
    {
      "id": "prototyping",
      "title": "Prototyping",
      "description": "Interactive prototypes for testing ideas fast.",
      "difficulty": "Intermediate",
      "hours": 12,
      "resources": [
        {
          "title": "Figma Learn",
          "url": "https://help.figma.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a clickable prototype in Figma"
      ]
    },
    {
      "id": "usability-testing",
      "title": "Usability Testing",
      "description": "Validate designs with real users.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Usability Testing 101",
          "url": "https://www.nngroup.com/articles/usability-testing-101/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Run a moderated usability test"
      ]
    },
    {
      "id": "handoff",
      "title": "Design Systems & Handoff",
      "description": "Documenting and delivering designs to engineers.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Design Systems Handbook",
          "url": "https://www.designbetter.co/design-systems-handbook",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Publish a mini design system"
      ]
    }
  ],
  "mobile": [
    {
      "id": "prog-basics",
      "title": "Programming Fundamentals",
      "description": "Core syntax for a mobile language (Swift/Kotlin/Dart).",
      "difficulty": "Beginner",
      "hours": 18,
      "resources": [
        {
          "title": "Kotlin Docs",
          "url": "https://kotlinlang.org/docs/home.html",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build simple console apps"
      ]
    },
    {
      "id": "ui-basics",
      "title": "Mobile UI Basics",
      "description": "Layouts, navigation, and platform conventions.",
      "difficulty": "Beginner",
      "hours": 16,
      "resources": [
        {
          "title": "Material Design",
          "url": "https://m3.material.io/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a static profile screen"
      ]
    },
    {
      "id": "state",
      "title": "State & Data Flow",
      "description": "Managing UI state and local data.",
      "difficulty": "Intermediate",
      "hours": 16,
      "resources": [
        {
          "title": "Android State Guide",
          "url": "https://developer.android.com/topic/architecture",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a counter and form app"
      ]
    },
    {
      "id": "navigation",
      "title": "Navigation & Routing",
      "description": "Multi-screen flows and deep linking.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Navigation Patterns",
          "url": "https://developer.android.com/guide/navigation",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a multi-tab app"
      ]
    },
    {
      "id": "networking",
      "title": "Networking & APIs",
      "description": "Fetching and caching remote data.",
      "difficulty": "Intermediate",
      "hours": 14,
      "resources": [
        {
          "title": "REST API Tutorial",
          "url": "https://restfulapi.net/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a weather app using a public API"
      ]
    },
    {
      "id": "storage",
      "title": "Local Storage & Persistence",
      "description": "Offline-first data with local databases.",
      "difficulty": "Intermediate",
      "hours": 12,
      "resources": [
        {
          "title": "SQLite Basics",
          "url": "https://www.sqlite.org/docs.html",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Add offline caching to your app"
      ]
    },
    {
      "id": "testing",
      "title": "Testing",
      "description": "Unit and UI testing for mobile apps.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Testing Fundamentals",
          "url": "https://martinfowler.com/testing/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Write tests for a core feature"
      ]
    },
    {
      "id": "deploy",
      "title": "App Store Deployment",
      "description": "Packaging and publishing to app stores.",
      "difficulty": "Advanced",
      "hours": 12,
      "resources": [
        {
          "title": "Publishing Guide",
          "url": "https://developer.android.com/studio/publish",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Publish a beta build"
      ]
    }
  ],
  "cloud": [
    {
      "id": "networking",
      "title": "Networking Fundamentals",
      "description": "IP, DNS, load balancing, and firewalls.",
      "difficulty": "Beginner",
      "hours": 14,
      "resources": [
        {
          "title": "Networking Basics",
          "url": "https://www.cloudflare.com/learning/network-layer/what-is-the-network-layer/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Diagram a simple network topology"
      ]
    },
    {
      "id": "linux",
      "title": "Linux & CLI",
      "description": "Shell fluency and system administration basics.",
      "difficulty": "Beginner",
      "hours": 16,
      "resources": [
        {
          "title": "Linux Journey",
          "url": "https://linuxjourney.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Automate a task with a shell script"
      ]
    },
    {
      "id": "cloud-fundamentals",
      "title": "Cloud Fundamentals",
      "description": "Core services across a major cloud provider.",
      "difficulty": "Intermediate",
      "hours": 20,
      "resources": [
        {
          "title": "AWS Cloud Practitioner",
          "url": "https://aws.amazon.com/certification/certified-cloud-practitioner/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Deploy a static site to cloud storage"
      ]
    },
    {
      "id": "iac",
      "title": "Infrastructure as Code",
      "description": "Declaring infrastructure with code.",
      "difficulty": "Intermediate",
      "hours": 18,
      "resources": [
        {
          "title": "Terraform Docs",
          "url": "https://developer.hashicorp.com/terraform/docs",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Provision a VM with Terraform"
      ]
    },
    {
      "id": "containers",
      "title": "Containers",
      "description": "Packaging apps with Docker.",
      "difficulty": "Intermediate",
      "hours": 16,
      "resources": [
        {
          "title": "Docker Basics",
          "url": "https://docs.docker.com/get-started/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Containerize an existing app"
      ]
    },
    {
      "id": "orchestration",
      "title": "Orchestration",
      "description": "Running containers at scale with Kubernetes.",
      "difficulty": "Advanced",
      "hours": 22,
      "resources": [
        {
          "title": "Kubernetes Basics",
          "url": "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Deploy a multi-service app to a cluster"
      ]
    },
    {
      "id": "monitoring",
      "title": "Monitoring & Logging",
      "description": "Observability for distributed systems.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "Observability Basics",
          "url": "https://opentelemetry.io/docs/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Set up dashboards and alerts"
      ]
    },
    {
      "id": "security",
      "title": "Cloud Security",
      "description": "IAM, secrets, and least-privilege design.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "AWS Security Best Practices",
          "url": "https://aws.amazon.com/architecture/security-identity-compliance/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Audit an IAM policy set"
      ]
    }
  ],
  "cybersecurity": [
    {
      "id": "networking",
      "title": "Networking Fundamentals",
      "description": "Protocols, ports, and packet flow.",
      "difficulty": "Beginner",
      "hours": 16,
      "resources": [
        {
          "title": "Networking Basics",
          "url": "https://www.cloudflare.com/learning/network-layer/what-is-the-network-layer/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Capture and analyze traffic with Wireshark"
      ]
    },
    {
      "id": "os-security",
      "title": "Operating System Security",
      "description": "Hardening Linux and Windows systems.",
      "difficulty": "Beginner",
      "hours": 16,
      "resources": [
        {
          "title": "Linux Journey",
          "url": "https://linuxjourney.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Harden a fresh VM install"
      ]
    },
    {
      "id": "web-security",
      "title": "Web Application Security",
      "description": "Common vulnerabilities and how to find them.",
      "difficulty": "Intermediate",
      "hours": 18,
      "resources": [
        {
          "title": "OWASP Top 10",
          "url": "https://owasp.org/www-project-top-ten/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Complete a beginner CTF web challenge"
      ]
    },
    {
      "id": "cryptography",
      "title": "Cryptography Basics",
      "description": "Hashing, encryption, and key management.",
      "difficulty": "Intermediate",
      "hours": 14,
      "resources": [
        {
          "title": "Crypto 101",
          "url": "https://www.crypto101.io/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Implement basic hashing and salting"
      ]
    },
    {
      "id": "threat-modeling",
      "title": "Threat Modeling",
      "description": "Identifying and prioritizing risks.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Threat Modeling Manifesto",
          "url": "https://www.threatmodelingmanifesto.org/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Threat model a small application"
      ]
    },
    {
      "id": "incident-response",
      "title": "Incident Response",
      "description": "Detecting, containing, and recovering from incidents.",
      "difficulty": "Advanced",
      "hours": 16,
      "resources": [
        {
          "title": "NIST IR Guide",
          "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Write an incident response runbook"
      ]
    },
    {
      "id": "pentesting",
      "title": "Penetration Testing",
      "description": "Ethical hacking methodology and tooling.",
      "difficulty": "Advanced",
      "hours": 20,
      "resources": [
        {
          "title": "PTES Standard",
          "url": "http://www.pentest-standard.org/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Run a scoped test against a lab environment"
      ]
    },
    {
      "id": "certs",
      "title": "Certifications & Career Prep",
      "description": "Building credibility with recognized certifications.",
      "difficulty": "Advanced",
      "hours": 12,
      "resources": [
        {
          "title": "Security+ Overview",
          "url": "https://www.comptia.org/certifications/security",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a portfolio of writeups"
      ]
    }
  ],
  "ai-engineer": [
    {
      "id": "python",
      "title": "Python for AI",
      "description": "Core Python and scientific libraries.",
      "difficulty": "Beginner",
      "hours": 20,
      "resources": [
        {
          "title": "Python Docs",
          "url": "https://docs.python.org/3/tutorial/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Automate a data-cleaning script"
      ]
    },
    {
      "id": "math",
      "title": "Math Foundations",
      "description": "Linear algebra, probability, and calculus intuition.",
      "difficulty": "Beginner",
      "hours": 20,
      "resources": [
        {
          "title": "3Blue1Brown Linear Algebra",
          "url": "https://www.3blue1brown.com/topics/linear-algebra",
          "type": "Video"
        }
      ],
      "projects": [
        "Implement matrix operations from scratch"
      ]
    },
    {
      "id": "ml-basics",
      "title": "Machine Learning Basics",
      "description": "Supervised learning and evaluation.",
      "difficulty": "Intermediate",
      "hours": 22,
      "resources": [
        {
          "title": "Google ML Crash Course",
          "url": "https://developers.google.com/machine-learning/crash-course",
          "type": "Course"
        }
      ],
      "projects": [
        "Train a classifier on a public dataset"
      ]
    },
    {
      "id": "deep-learning",
      "title": "Deep Learning",
      "description": "Neural networks and modern architectures.",
      "difficulty": "Intermediate",
      "hours": 24,
      "resources": [
        {
          "title": "Deep Learning Book",
          "url": "https://www.deeplearningbook.org/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Train a small neural net from scratch"
      ]
    },
    {
      "id": "llms",
      "title": "LLMs & Prompt Engineering",
      "description": "Working with large language models effectively.",
      "difficulty": "Intermediate",
      "hours": 18,
      "resources": [
        {
          "title": "Prompt Engineering Guide",
          "url": "https://www.promptingguide.ai/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a prompt-based summarizer"
      ]
    },
    {
      "id": "apis-tools",
      "title": "AI APIs & Tooling",
      "description": "Integrating model APIs into applications.",
      "difficulty": "Intermediate",
      "hours": 14,
      "resources": [
        {
          "title": "Anthropic API Docs",
          "url": "https://docs.claude.com",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build an app powered by an LLM API"
      ]
    },
    {
      "id": "rag",
      "title": "Retrieval-Augmented Generation",
      "description": "Grounding model output in external data.",
      "difficulty": "Advanced",
      "hours": 16,
      "resources": [
        {
          "title": "RAG Overview",
          "url": "https://www.promptingguide.ai/techniques/rag",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a RAG chatbot over your own docs"
      ]
    },
    {
      "id": "evaluation",
      "title": "Evaluation & Safety",
      "description": "Measuring quality and mitigating failure modes.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "Model Evaluation Basics",
          "url": "https://www.deeplearning.ai/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Write an eval suite for your app"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment",
      "description": "Shipping AI-powered features to production.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "MLOps Basics",
          "url": "https://ml-ops.org/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Deploy your AI app end-to-end"
      ]
    }
  ],
  "data-analyst": [
    {
      "id": "spreadsheets",
      "title": "Spreadsheets & Data Literacy",
      "description": "Formulas, pivot tables, and basic statistics.",
      "difficulty": "Beginner",
      "hours": 12,
      "resources": [
        {
          "title": "Excel Skills",
          "url": "https://exceljet.net/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a pivot-table sales summary"
      ]
    },
    {
      "id": "sql",
      "title": "SQL for Analysis",
      "description": "Querying and aggregating relational data.",
      "difficulty": "Beginner",
      "hours": 18,
      "resources": [
        {
          "title": "SQL Tutorial",
          "url": "https://www.postgresqltutorial.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Write analytical queries on a sample DB"
      ]
    },
    {
      "id": "python-analysis",
      "title": "Python for Data Analysis",
      "description": "Pandas, cleaning, and exploration.",
      "difficulty": "Intermediate",
      "hours": 20,
      "resources": [
        {
          "title": "Pandas Docs",
          "url": "https://pandas.pydata.org/docs/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Clean and explore a messy dataset"
      ]
    },
    {
      "id": "visualization",
      "title": "Data Visualization",
      "description": "Choosing and building the right chart.",
      "difficulty": "Intermediate",
      "hours": 14,
      "resources": [
        {
          "title": "Data Viz Catalogue",
          "url": "https://datavizcatalogue.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a dashboard from a real dataset"
      ]
    },
    {
      "id": "statistics",
      "title": "Statistics Fundamentals",
      "description": "Distributions, hypothesis testing, and correlation.",
      "difficulty": "Intermediate",
      "hours": 16,
      "resources": [
        {
          "title": "Statistics Intro",
          "url": "https://www.khanacademy.org/math/statistics-probability",
          "type": "Course"
        }
      ],
      "projects": [
        "Run a hypothesis test on sample data"
      ]
    },
    {
      "id": "storytelling",
      "title": "Data Storytelling",
      "description": "Communicating insights to stakeholders.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Storytelling with Data",
          "url": "https://www.storytellingwithdata.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Present findings as a one-page report"
      ]
    },
    {
      "id": "bi-tools",
      "title": "BI Tools",
      "description": "Building dashboards in a BI platform.",
      "difficulty": "Intermediate",
      "hours": 12,
      "resources": [
        {
          "title": "Tableau Learning",
          "url": "https://www.tableau.com/learn/training",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build an interactive dashboard"
      ]
    }
  ],
  "machine-learning": [
    {
      "id": "python",
      "title": "Python & Tooling",
      "description": "Python fluency and the ML ecosystem.",
      "difficulty": "Beginner",
      "hours": 18,
      "resources": [
        {
          "title": "Python Docs",
          "url": "https://docs.python.org/3/tutorial/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Set up a reproducible ML environment"
      ]
    },
    {
      "id": "math",
      "title": "Math Foundations",
      "description": "Linear algebra, calculus, and probability.",
      "difficulty": "Beginner",
      "hours": 22,
      "resources": [
        {
          "title": "3Blue1Brown Linear Algebra",
          "url": "https://www.3blue1brown.com/topics/linear-algebra",
          "type": "Video"
        }
      ],
      "projects": [
        "Derive gradient descent by hand"
      ]
    },
    {
      "id": "ml-algorithms",
      "title": "Core ML Algorithms",
      "description": "Regression, trees, and ensemble methods.",
      "difficulty": "Intermediate",
      "hours": 22,
      "resources": [
        {
          "title": "Google ML Crash Course",
          "url": "https://developers.google.com/machine-learning/crash-course",
          "type": "Course"
        }
      ],
      "projects": [
        "Implement linear regression from scratch"
      ]
    },
    {
      "id": "deep-learning",
      "title": "Deep Learning",
      "description": "Neural network architectures and training.",
      "difficulty": "Intermediate",
      "hours": 26,
      "resources": [
        {
          "title": "Deep Learning Book",
          "url": "https://www.deeplearningbook.org/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Train a CNN on an image dataset"
      ]
    },
    {
      "id": "feature-eng",
      "title": "Feature Engineering",
      "description": "Preparing data for model performance.",
      "difficulty": "Intermediate",
      "hours": 14,
      "resources": [
        {
          "title": "Feature Engineering Guide",
          "url": "https://www.kaggle.com/learn/feature-engineering",
          "type": "Course"
        }
      ],
      "projects": [
        "Improve a model with better features"
      ]
    },
    {
      "id": "mlops",
      "title": "MLOps Basics",
      "description": "Experiment tracking and reproducibility.",
      "difficulty": "Advanced",
      "hours": 16,
      "resources": [
        {
          "title": "MLOps Basics",
          "url": "https://ml-ops.org/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Track experiments for a training run"
      ]
    },
    {
      "id": "model-serving",
      "title": "Model Serving",
      "description": "Packaging and serving models in production.",
      "difficulty": "Advanced",
      "hours": 16,
      "resources": [
        {
          "title": "Model Serving Guide",
          "url": "https://www.tensorflow.org/tfx/guide/serving",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Serve a model behind a REST endpoint"
      ]
    },
    {
      "id": "scaling",
      "title": "Scaling & Optimization",
      "description": "Distributed training and inference efficiency.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "Efficient Deep Learning",
          "url": "https://efficientml.ai/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Profile and optimize a slow training loop"
      ]
    },
    {
      "id": "capstone",
      "title": "Capstone Project",
      "description": "An end-to-end ML system, from data to deployment.",
      "difficulty": "Advanced",
      "hours": 20,
      "resources": [
        {
          "title": "MLOps Basics",
          "url": "https://ml-ops.org/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Ship a full ML pipeline end-to-end"
      ]
    }
  ],
  "devops": [
    {
      "id": "linux",
      "title": "Linux & Scripting",
      "description": "Shell fluency and automation basics.",
      "difficulty": "Beginner",
      "hours": 16,
      "resources": [
        {
          "title": "Linux Journey",
          "url": "https://linuxjourney.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Automate a repetitive task with a script"
      ]
    },
    {
      "id": "git-cicd",
      "title": "Git & CI/CD Foundations",
      "description": "Automated pipelines for build and test.",
      "difficulty": "Beginner",
      "hours": 14,
      "resources": [
        {
          "title": "CI/CD Basics",
          "url": "https://www.redhat.com/en/topics/devops/what-is-ci-cd",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Set up a CI pipeline for a sample repo"
      ]
    },
    {
      "id": "containers",
      "title": "Containers",
      "description": "Packaging apps with Docker.",
      "difficulty": "Intermediate",
      "hours": 16,
      "resources": [
        {
          "title": "Docker Basics",
          "url": "https://docs.docker.com/get-started/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Containerize a multi-service app"
      ]
    },
    {
      "id": "orchestration",
      "title": "Orchestration",
      "description": "Managing containers with Kubernetes.",
      "difficulty": "Advanced",
      "hours": 22,
      "resources": [
        {
          "title": "Kubernetes Basics",
          "url": "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Deploy an app to a Kubernetes cluster"
      ]
    },
    {
      "id": "iac",
      "title": "Infrastructure as Code",
      "description": "Declarative infrastructure management.",
      "difficulty": "Intermediate",
      "hours": 18,
      "resources": [
        {
          "title": "Terraform Docs",
          "url": "https://developer.hashicorp.com/terraform/docs",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Provision environments with Terraform"
      ]
    },
    {
      "id": "monitoring",
      "title": "Monitoring & Observability",
      "description": "Metrics, logs, and alerting.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "Observability Basics",
          "url": "https://opentelemetry.io/docs/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Instrument an app with metrics and alerts"
      ]
    },
    {
      "id": "security",
      "title": "DevSecOps",
      "description": "Security integrated into the delivery pipeline.",
      "difficulty": "Advanced",
      "hours": 12,
      "resources": [
        {
          "title": "DevSecOps Guide",
          "url": "https://owasp.org/www-project-devsecops-guideline/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Add security scanning to a pipeline"
      ]
    },
    {
      "id": "sre",
      "title": "Reliability Engineering",
      "description": "SLOs, incident response, and resilience.",
      "difficulty": "Advanced",
      "hours": 14,
      "resources": [
        {
          "title": "Google SRE Book",
          "url": "https://sre.google/sre-book/table-of-contents/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Define SLOs for a sample service"
      ]
    }
  ],
  "game-dev": [
    {
      "id": "prog-basics",
      "title": "Programming Fundamentals",
      "description": "Core syntax and logic in a game-friendly language.",
      "difficulty": "Beginner",
      "hours": 18,
      "resources": [
        {
          "title": "C# Docs",
          "url": "https://learn.microsoft.com/en-us/dotnet/csharp/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build simple console mini-games"
      ]
    },
    {
      "id": "engine-basics",
      "title": "Game Engine Basics",
      "description": "Scenes, objects, and the game loop.",
      "difficulty": "Beginner",
      "hours": 16,
      "resources": [
        {
          "title": "Unity Learn",
          "url": "https://learn.unity.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a moving-object prototype"
      ]
    },
    {
      "id": "2d-graphics",
      "title": "2D Graphics & Animation",
      "description": "Sprites, tilemaps, and animation states.",
      "difficulty": "Intermediate",
      "hours": 16,
      "resources": [
        {
          "title": "2D Game Dev Basics",
          "url": "https://learn.unity.com/course/2d-game-development",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a 2D platformer prototype"
      ]
    },
    {
      "id": "physics",
      "title": "Physics & Collisions",
      "description": "Rigid bodies, colliders, and gravity.",
      "difficulty": "Intermediate",
      "hours": 14,
      "resources": [
        {
          "title": "Physics in Games",
          "url": "https://learn.unity.com/tutorial/physics-in-2d",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Add physics-based movement to a level"
      ]
    },
    {
      "id": "gameplay",
      "title": "Gameplay Systems",
      "description": "Input handling, state machines, and scoring.",
      "difficulty": "Intermediate",
      "hours": 18,
      "resources": [
        {
          "title": "Game Programming Patterns",
          "url": "https://gameprogrammingpatterns.com/",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Build a scoring and level-progression system"
      ]
    },
    {
      "id": "audio-ui",
      "title": "Audio & UI",
      "description": "Sound design integration and in-game menus.",
      "difficulty": "Intermediate",
      "hours": 10,
      "resources": [
        {
          "title": "Game UI Basics",
          "url": "https://learn.unity.com/tutorial/ui-basics",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Add menus, sound, and a HUD"
      ]
    },
    {
      "id": "optimization",
      "title": "Performance & Polish",
      "description": "Optimizing frame rate and player feel.",
      "difficulty": "Advanced",
      "hours": 12,
      "resources": [
        {
          "title": "Game Optimization Guide",
          "url": "https://learn.unity.com/tutorial/optimization-for-mobile",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Profile and optimize a demo build"
      ]
    },
    {
      "id": "publish",
      "title": "Publishing",
      "description": "Packaging and shipping a playable build.",
      "difficulty": "Advanced",
      "hours": 10,
      "resources": [
        {
          "title": "Publishing a Game",
          "url": "https://learn.unity.com/tutorial/publishing-your-game",
          "type": "Documentation"
        }
      ],
      "projects": [
        "Ship a playable demo build"
      ]
    }
  ]
};
const RESOURCES_DATA = [
  {
    "id": "r1",
    "title": "MDN Web Docs",
    "category": "Documentation",
    "tags": [
      "frontend",
      "html",
      "css",
      "javascript"
    ],
    "url": "https://developer.mozilla.org",
    "description": "The most complete reference for web platform technologies."
  },
  {
    "id": "r2",
    "title": "JavaScript.info",
    "category": "Course",
    "tags": [
      "javascript",
      "frontend"
    ],
    "url": "https://javascript.info",
    "description": "A modern, in-depth JavaScript tutorial from basics to advanced topics."
  },
  {
    "id": "r3",
    "title": "CSS-Tricks: Complete Guide to Grid",
    "category": "Article",
    "tags": [
      "css",
      "frontend"
    ],
    "url": "https://css-tricks.com/snippets/css/complete-guide-grid/",
    "description": "The definitive visual reference for CSS Grid layout."
  },
  {
    "id": "r4",
    "title": "React Documentation",
    "category": "Documentation",
    "tags": [
      "frontend",
      "react"
    ],
    "url": "https://react.dev",
    "description": "Official docs for building interfaces with React."
  },
  {
    "id": "r5",
    "title": "freeCodeCamp",
    "category": "Course",
    "tags": [
      "frontend",
      "backend",
      "fullstack"
    ],
    "url": "https://www.freecodecamp.org",
    "description": "Free, project-based curriculum covering the full web stack."
  },
  {
    "id": "r6",
    "title": "PostgreSQL Tutorial",
    "category": "Documentation",
    "tags": [
      "backend",
      "sql",
      "data-analyst"
    ],
    "url": "https://www.postgresqltutorial.com",
    "description": "A practical, example-driven guide to SQL and PostgreSQL."
  },
  {
    "id": "r7",
    "title": "Node.js Official Guide",
    "category": "Documentation",
    "tags": [
      "backend"
    ],
    "url": "https://nodejs.org/en/docs",
    "description": "Official guides for building server-side applications with Node.js."
  },
  {
    "id": "r8",
    "title": "OWASP Top 10",
    "category": "Documentation",
    "tags": [
      "backend",
      "cybersecurity",
      "devops"
    ],
    "url": "https://owasp.org/www-project-top-ten/",
    "description": "The industry-standard list of critical web application security risks."
  },
  {
    "id": "r9",
    "title": "Docker Get Started",
    "category": "Documentation",
    "tags": [
      "cloud",
      "devops",
      "backend"
    ],
    "url": "https://docs.docker.com/get-started/",
    "description": "Hands-on introduction to containerizing applications."
  },
  {
    "id": "r10",
    "title": "Kubernetes Basics",
    "category": "Course",
    "tags": [
      "cloud",
      "devops"
    ],
    "url": "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    "description": "Interactive tutorial covering core Kubernetes concepts."
  },
  {
    "id": "r11",
    "title": "Terraform Documentation",
    "category": "Documentation",
    "tags": [
      "cloud",
      "devops"
    ],
    "url": "https://developer.hashicorp.com/terraform/docs",
    "description": "Official reference for infrastructure as code with Terraform."
  },
  {
    "id": "r12",
    "title": "Google ML Crash Course",
    "category": "Course",
    "tags": [
      "ai-engineer",
      "machine-learning"
    ],
    "url": "https://developers.google.com/machine-learning/crash-course",
    "description": "A fast-paced, practical introduction to machine learning."
  },
  {
    "id": "r13",
    "title": "Deep Learning Book",
    "category": "Documentation",
    "tags": [
      "ai-engineer",
      "machine-learning"
    ],
    "url": "https://www.deeplearningbook.org",
    "description": "The foundational textbook on deep learning theory and practice."
  },
  {
    "id": "r14",
    "title": "Prompting Guide",
    "category": "Documentation",
    "tags": [
      "ai-engineer"
    ],
    "url": "https://www.promptingguide.ai",
    "description": "A practical guide to prompt engineering techniques for LLMs."
  },
  {
    "id": "r15",
    "title": "Pandas Documentation",
    "category": "Documentation",
    "tags": [
      "data-analyst",
      "ai-engineer"
    ],
    "url": "https://pandas.pydata.org/docs/",
    "description": "Official reference for data manipulation and analysis in Python."
  },
  {
    "id": "r16",
    "title": "Storytelling with Data",
    "category": "Article",
    "tags": [
      "data-analyst"
    ],
    "url": "https://www.storytellingwithdata.com",
    "description": "Principles for communicating data clearly and persuasively."
  },
  {
    "id": "r17",
    "title": "Nielsen Norman Group Articles",
    "category": "Article",
    "tags": [
      "uiux"
    ],
    "url": "https://www.nngroup.com/articles/",
    "description": "Research-backed articles on usability and UX best practice."
  },
  {
    "id": "r18",
    "title": "Figma Learn",
    "category": "Course",
    "tags": [
      "uiux"
    ],
    "url": "https://help.figma.com",
    "description": "Official tutorials for prototyping and design collaboration in Figma."
  },
  {
    "id": "r19",
    "title": "Refactoring UI",
    "category": "Course",
    "tags": [
      "uiux",
      "frontend"
    ],
    "url": "https://www.refactoringui.com",
    "description": "Practical visual design tips for developers and designers."
  },
  {
    "id": "r20",
    "title": "Kotlin Documentation",
    "category": "Documentation",
    "tags": [
      "mobile"
    ],
    "url": "https://kotlinlang.org/docs/home.html",
    "description": "Official language reference for Android and cross-platform development."
  },
  {
    "id": "r21",
    "title": "Material Design Guidelines",
    "category": "Documentation",
    "tags": [
      "mobile",
      "uiux"
    ],
    "url": "https://m3.material.io",
    "description": "Google's design system for building consistent mobile interfaces."
  },
  {
    "id": "r22",
    "title": "Linux Journey",
    "category": "Course",
    "tags": [
      "cybersecurity",
      "cloud",
      "devops"
    ],
    "url": "https://linuxjourney.com",
    "description": "A friendly, structured path to Linux command line fluency."
  },
  {
    "id": "r23",
    "title": "PTES Penetration Testing Standard",
    "category": "Documentation",
    "tags": [
      "cybersecurity"
    ],
    "url": "http://www.pentest-standard.org",
    "description": "A standardized methodology for conducting penetration tests."
  },
  {
    "id": "r24",
    "title": "Google SRE Book",
    "category": "Documentation",
    "tags": [
      "devops",
      "cloud"
    ],
    "url": "https://sre.google/sre-book/table-of-contents/",
    "description": "Google's field guide to running large-scale, reliable systems."
  },
  {
    "id": "r25",
    "title": "Unity Learn",
    "category": "Course",
    "tags": [
      "game-dev"
    ],
    "url": "https://learn.unity.com",
    "description": "Official learning platform for building games with Unity."
  },
  {
    "id": "r26",
    "title": "Game Programming Patterns",
    "category": "Documentation",
    "tags": [
      "game-dev"
    ],
    "url": "https://gameprogrammingpatterns.com",
    "description": "Reusable design patterns specifically for building games."
  },
  {
    "id": "r27",
    "title": "Git Handbook",
    "category": "Documentation",
    "tags": [
      "frontend",
      "backend",
      "fullstack",
      "mobile",
      "devops"
    ],
    "url": "https://guides.github.com/introduction/git-handbook/",
    "description": "A concise introduction to Git fundamentals and workflows."
  },
  {
    "id": "r28",
    "title": "web.dev by Google",
    "category": "Article",
    "tags": [
      "frontend"
    ],
    "url": "https://web.dev",
    "description": "Guidance and best practices for building modern, performant websites."
  },
  {
    "id": "r29",
    "title": "Anthropic API Documentation",
    "category": "Documentation",
    "tags": [
      "ai-engineer"
    ],
    "url": "https://docs.claude.com",
    "description": "Official reference for building applications with the Claude API."
  },
  {
    "id": "r30",
    "title": "Khan Academy Statistics",
    "category": "Course",
    "tags": [
      "data-analyst",
      "machine-learning"
    ],
    "url": "https://www.khanacademy.org/math/statistics-probability",
    "description": "Free, structured lessons covering statistics fundamentals."
  },
  {
    "id": "r31",
    "title": "Traversy Media Web Dev Crash Courses",
    "category": "Video",
    "tags": [
      "frontend",
      "backend",
      "fullstack"
    ],
    "url": "https://www.youtube.com/@TraversyMedia",
    "description": "Fast-paced video crash courses covering the web development stack."
  },
  {
    "id": "r32",
    "title": "3Blue1Brown Neural Networks",
    "category": "Video",
    "tags": [
      "ai-engineer",
      "machine-learning"
    ],
    "url": "https://www.3blue1brown.com/topics/neural-networks",
    "description": "Visual, intuition-first video series explaining how neural networks work."
  },
  {
    "id": "r33",
    "title": "NetworkChuck Cybersecurity Basics",
    "category": "Video",
    "tags": [
      "cybersecurity",
      "cloud"
    ],
    "url": "https://www.youtube.com/@NetworkChuck",
    "description": "Beginner-friendly videos on networking and cybersecurity fundamentals."
  }
];
