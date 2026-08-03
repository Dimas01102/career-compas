const CAREERS_DATA = [
  {
    "id": "frontend",
    "name": "Frontend Developer",
    "icon": "layout-template",
    "description": "Membangun antarmuka yang disentuh orang setiap hari mengubah desain menjadi pengalaman interaktif yang cepat dan mudah diakses di browser.",
    "salary": "$55rb – $110rb",
    "duration": "4–6 bulan",
    "difficulty": "Beginner",
    "stages": 10
  },
  {
    "id": "backend",
    "name": "Backend Developer",
    "icon": "server",
    "description": "Merancang sistem di balik layar API, database, dan logika bisnis yang membuat produk tetap berjalan andal.",
    "salary": "$60rb – $120rb",
    "duration": "5–7 bulan",
    "difficulty": "Intermediate",
    "stages": 9
  },
  {
    "id": "fullstack",
    "name": "Full Stack Developer",
    "icon": "layers",
    "description": "Menguasai seluruh produk dari skema database sampai piksel di layar. Serbaguna dan selalu dicari.",
    "salary": "$65rb – $130rb",
    "duration": "7–9 bulan",
    "difficulty": "Intermediate",
    "stages": 9
  },
  {
    "id": "uiux",
    "name": "UI/UX Designer",
    "icon": "pen-tool",
    "description": "Meneliti cara orang berpikir, lalu membentuk produk berdasarkan itu wireframe, prototipe, dan antarmuka yang terasa jelas dengan sendirinya.",
    "salary": "$50rb – $105rb",
    "duration": "4–6 bulan",
    "difficulty": "Beginner",
    "stages": 7
  },
  {
    "id": "mobile",
    "name": "Mobile Developer",
    "icon": "smartphone",
    "description": "Membangun aplikasi native dan cross-platform yang hidup di saku orang, dioptimalkan untuk sentuhan, kecepatan, dan penggunaan offline.",
    "salary": "$60rb – $125rb",
    "duration": "5–7 bulan",
    "difficulty": "Intermediate",
    "stages": 8
  },
  {
    "id": "cloud",
    "name": "Cloud Engineer",
    "icon": "cloud",
    "description": "Merancang dan mengoperasikan infrastruktur yang scalable provisioning, jaringan, dan keandalan di berbagai platform cloud.",
    "salary": "$70rb – $135rb",
    "duration": "6–8 bulan",
    "difficulty": "Advanced",
    "stages": 8
  },
  {
    "id": "cybersecurity",
    "name": "Cyber Security Analyst",
    "icon": "shield",
    "description": "Melindungi sistem dan data menemukan celah sebelum diserang, dan merespons cepat saat ada insiden.",
    "salary": "$65rb – $130rb",
    "duration": "6–9 bulan",
    "difficulty": "Advanced",
    "stages": 8
  },
  {
    "id": "ai-engineer",
    "name": "AI Engineer",
    "icon": "brain-circuit",
    "description": "Membangun aplikasi bertenaga machine learning mulai dari desain prompt sampai pipeline inferensi di production.",
    "salary": "$75rb – $150rb",
    "duration": "7–10 bulan",
    "difficulty": "Advanced",
    "stages": 9
  },
  {
    "id": "data-analyst",
    "name": "Data Analyst",
    "icon": "bar-chart-3",
    "description": "Mengubah angka mentah menjadi keputusan membersihkan data, membangun dashboard, dan menceritakan kisah di balik metrik.",
    "salary": "$50rb – $100rb",
    "duration": "4–6 bulan",
    "difficulty": "Beginner",
    "stages": 7
  },
  {
    "id": "machine-learning",
    "name": "Machine Learning Engineer",
    "icon": "cpu",
    "description": "Melatih, mengevaluasi, dan merilis model dalam skala besar perpaduan matematika dan disiplin engineering agar siap production.",
    "salary": "$80rb – $155rb",
    "duration": "8–10 bulan",
    "difficulty": "Advanced",
    "stages": 9
  },
  {
    "id": "devops",
    "name": "DevOps Engineer",
    "icon": "git-branch",
    "description": "Menjembatani development dan operasional pipeline otomatis, monitoring, dan infrastructure as code.",
    "salary": "$70rb – $135rb",
    "duration": "6–8 bulan",
    "difficulty": "Advanced",
    "stages": 8
  },
  {
    "id": "game-dev",
    "name": "Game Developer",
    "icon": "gamepad-2",
    "description": "Membangun dunia tempat orang bermain sistem gameplay, rendering, dan feel yang membuat pemain terus kembali.",
    "salary": "$55rb – $115rb",
    "duration": "7–9 bulan",
    "difficulty": "Intermediate",
    "stages": 8
  }
];
const ROADMAPS_DATA = {
  "frontend": [
    {
      "id": "html",
      "title": "Dasar-Dasar HTML",
      "description": "Pelajari markup semantik, struktur dokumen, dan dasar-dasar aksesibilitas.",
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
        "Buat halaman profil pribadi dengan markup semantik",
        "Susun CV menggunakan HTML saja"
      ]
    },
    {
      "id": "css",
      "title": "Styling dengan CSS",
      "description": "Kuasai box model, flexbox, grid, dan responsive design.",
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
        "Tiru ulang landing page dari sebuah screenshot",
        "Buat tabel harga yang responsif"
      ]
    },
    {
      "id": "responsive",
      "title": "Responsive Design",
      "description": "Rancang layout yang menyesuaikan diri di berbagai breakpoint dan perangkat.",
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
        "Ubah proyek lama menjadi mobile-first",
        "Buat navbar yang responsif"
      ]
    },
    {
      "id": "git",
      "title": "Git & GitHub",
      "description": "Dasar version control: commit, branch, dan kolaborasi.",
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
        "Push repository pertamamu",
        "Latihan alur kerja feature-branch"
      ]
    },
    {
      "id": "javascript",
      "title": "Dasar-Dasar JavaScript",
      "description": "Variabel, fungsi, control flow, dan sintaks ES6+.",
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
        "Buat aplikasi to-do list",
        "Buat kalkulator sederhana"
      ]
    },
    {
      "id": "dom",
      "title": "Manipulasi DOM",
      "description": "Memilih, memperbarui, dan merespons perubahan pada halaman.",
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
        "Buat aplikasi kuis interaktif",
        "Buat galeri gambar yang dinamis"
      ]
    },
    {
      "id": "async",
      "title": "JavaScript Asynchronous",
      "description": "Promise, async/await, dan pemrograman berbasis event.",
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
        "Ambil dan tampilkan data cuaca",
        "Buat search box dengan debounce"
      ]
    },
    {
      "id": "api",
      "title": "Bekerja dengan API",
      "description": "Fetch, konvensi REST, dan menangani data dunia nyata.",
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
        "Konsumsi API publik di sebuah dashboard",
        "Buat tabel data dengan pagination"
      ]
    },
    {
      "id": "framework",
      "title": "Framework Modern (React/Vue)",
      "description": "Memecah UI jadi komponen dan mengelola state dalam skala besar.",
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
        "Bangun ulang proyek lama dengan React",
        "Buat SPA kecil dengan routing"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment",
      "description": "Merilis production build ke internet.",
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
        "Deploy portofoliomu ke URL live"
      ]
    }
  ],
  "backend": [
    {
      "id": "prog-basics",
      "title": "Dasar Pemrograman",
      "description": "Sintaks inti, struktur data, dan logika dalam bahasa backend.",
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
        "Tulis script CLI dasar"
      ]
    },
    {
      "id": "git",
      "title": "Git & Version Control",
      "description": "Branching, merging, dan alur kerja kolaboratif.",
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
        "Kelola repo dengan feature branch"
      ]
    },
    {
      "id": "http",
      "title": "HTTP & Dasar Web",
      "description": "Request, response, status code, dan header.",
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
        "Buat server HTTP mentah"
      ]
    },
    {
      "id": "databases",
      "title": "Database & SQL",
      "description": "Pemodelan relasional, query, dan indexing.",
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
        "Rancang skema untuk sebuah blog",
        "Tulis join dan agregasi yang kompleks"
      ]
    },
    {
      "id": "api-design",
      "title": "Desain REST API",
      "description": "Merancang API yang rapi, ter-versi, dan berbasis resource.",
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
        "Buat CRUD API untuk toko buku"
      ]
    },
    {
      "id": "auth",
      "title": "Autentikasi & Keamanan",
      "description": "Session, token, hashing, dan kerentanan umum.",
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
        "Tambahkan autentikasi JWT ke API-mu"
      ]
    },
    {
      "id": "orm",
      "title": "ORM & Migration",
      "description": "Memetakan objek ke tabel database dengan aman.",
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
        "Migrasikan proyek raw-SQL ke ORM"
      ]
    },
    {
      "id": "testing",
      "title": "Testing & Debugging",
      "description": "Unit test dan integration test untuk logika backend.",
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
        "Tulis test suite untuk API-mu"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment & Scaling",
      "description": "Kontainerisasi dan deploy layanan backend.",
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
        "Kontainerisasi dan deploy API-mu"
      ]
    }
  ],
  "fullstack": [
    {
      "id": "html-css",
      "title": "HTML & CSS",
      "description": "Dasar-dasar markup dan styling.",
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
        "Buat landing page statis"
      ]
    },
    {
      "id": "javascript",
      "title": "Dasar-Dasar JavaScript",
      "description": "Fitur inti bahasa dan dasar DOM.",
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
        "Buat form interaktif"
      ]
    },
    {
      "id": "frontend-framework",
      "title": "Frontend Framework",
      "description": "Pengembangan UI berbasis komponen.",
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
        "Buat SPA multi-halaman"
      ]
    },
    {
      "id": "backend-lang",
      "title": "Bahasa & Server Backend",
      "description": "Logika sisi server dan routing.",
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
        "Buat REST server"
      ]
    },
    {
      "id": "databases",
      "title": "Database",
      "description": "Pemodelan data relasional dan non-relasional.",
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
        "Rancang dan query skema yang ternormalisasi"
      ]
    },
    {
      "id": "api-integration",
      "title": "Menghubungkan Frontend & Backend",
      "description": "Fetch, state, dan penanganan error lintas stack.",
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
        "Sambungkan aplikasi React ke API buatanmu"
      ]
    },
    {
      "id": "auth",
      "title": "Autentikasi",
      "description": "Autentikasi end-to-end di client dan server.",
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
        "Tambahkan login/signup ke aplikasimu"
      ]
    },
    {
      "id": "testing",
      "title": "Testing",
      "description": "Testing di seluruh lapisan stack.",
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
        "Tulis end-to-end test untuk satu fitur"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment",
      "description": "Merilis aplikasi full-stack ke production.",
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
        "Deploy proyek capstone full-stack-mu"
      ]
    }
  ],
  "uiux": [
    {
      "id": "design-thinking",
      "title": "Design Thinking",
      "description": "Empathize, define, ideate dasar dari proses UX.",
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
        "Jalankan mini design sprint untuk masalah nyata"
      ]
    },
    {
      "id": "research",
      "title": "User Research",
      "description": "Wawancara, survei, dan sintesis insight.",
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
        "Lakukan 5 wawancara pengguna dan rangkum temuannya"
      ]
    },
    {
      "id": "wireframing",
      "title": "Wireframing",
      "description": "Struktur low-fidelity sebelum polish visual.",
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
        "Wireframe alur aplikasi mobile"
      ]
    },
    {
      "id": "visual-design",
      "title": "Visual Design",
      "description": "Warna, tipografi, dan sistem layout.",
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
        "Rancang sebuah component library"
      ]
    },
    {
      "id": "prototyping",
      "title": "Prototyping",
      "description": "Prototipe interaktif untuk menguji ide dengan cepat.",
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
        "Buat prototipe clickable di Figma"
      ]
    },
    {
      "id": "usability-testing",
      "title": "Usability Testing",
      "description": "Validasi desain dengan pengguna nyata.",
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
        "Jalankan usability test dengan moderator"
      ]
    },
    {
      "id": "handoff",
      "title": "Design System & Handoff",
      "description": "Mendokumentasikan dan menyerahkan desain ke engineer.",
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
        "Publikasikan mini design system"
      ]
    }
  ],
  "mobile": [
    {
      "id": "prog-basics",
      "title": "Dasar Pemrograman",
      "description": "Sintaks inti bahasa mobile (Swift/Kotlin/Dart).",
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
        "Buat aplikasi console sederhana"
      ]
    },
    {
      "id": "ui-basics",
      "title": "Dasar UI Mobile",
      "description": "Layout, navigasi, dan konvensi platform.",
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
        "Buat layar profil statis"
      ]
    },
    {
      "id": "state",
      "title": "State & Data Flow",
      "description": "Mengelola state UI dan data lokal.",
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
        "Buat aplikasi counter dan form"
      ]
    },
    {
      "id": "navigation",
      "title": "Navigasi & Routing",
      "description": "Alur multi-layar dan deep linking.",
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
        "Buat aplikasi multi-tab"
      ]
    },
    {
      "id": "networking",
      "title": "Networking & API",
      "description": "Mengambil dan menyimpan cache data remote.",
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
        "Buat aplikasi cuaca dengan API publik"
      ]
    },
    {
      "id": "storage",
      "title": "Local Storage & Persistence",
      "description": "Data offline-first dengan database lokal.",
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
        "Tambahkan caching offline ke aplikasimu"
      ]
    },
    {
      "id": "testing",
      "title": "Testing",
      "description": "Unit test dan UI test untuk aplikasi mobile.",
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
        "Tulis test untuk fitur inti"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment ke App Store",
      "description": "Packaging dan publish ke app store.",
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
        "Publikasikan versi beta"
      ]
    }
  ],
  "cloud": [
    {
      "id": "networking",
      "title": "Dasar Networking",
      "description": "IP, DNS, load balancing, dan firewall.",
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
        "Gambarkan topologi jaringan sederhana"
      ]
    },
    {
      "id": "linux",
      "title": "Linux & CLI",
      "description": "Kefasihan shell dan dasar administrasi sistem.",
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
        "Otomatiskan satu tugas dengan shell script"
      ]
    },
    {
      "id": "cloud-fundamentals",
      "title": "Dasar Cloud",
      "description": "Layanan inti di salah satu penyedia cloud besar.",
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
        "Deploy situs statis ke cloud storage"
      ]
    },
    {
      "id": "iac",
      "title": "Infrastructure as Code",
      "description": "Mendeklarasikan infrastruktur lewat kode.",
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
        "Provisioning VM dengan Terraform"
      ]
    },
    {
      "id": "containers",
      "title": "Container",
      "description": "Packaging aplikasi dengan Docker.",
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
        "Kontainerisasi aplikasi yang sudah ada"
      ]
    },
    {
      "id": "orchestration",
      "title": "Orchestration",
      "description": "Menjalankan container dalam skala besar dengan Kubernetes.",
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
        "Deploy aplikasi multi-service ke cluster"
      ]
    },
    {
      "id": "monitoring",
      "title": "Monitoring & Logging",
      "description": "Observability untuk sistem terdistribusi.",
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
        "Buat dashboard dan alert"
      ]
    },
    {
      "id": "security",
      "title": "Keamanan Cloud",
      "description": "IAM, secrets, dan desain least-privilege.",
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
        "Audit satu set kebijakan IAM"
      ]
    }
  ],
  "cybersecurity": [
    {
      "id": "networking",
      "title": "Dasar Networking",
      "description": "Protokol, port, dan alur paket data.",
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
        "Tangkap dan analisis traffic dengan Wireshark"
      ]
    },
    {
      "id": "os-security",
      "title": "Keamanan Sistem Operasi",
      "description": "Mengeraskan (hardening) sistem Linux dan Windows.",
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
        "Hardening satu VM baru"
      ]
    },
    {
      "id": "web-security",
      "title": "Keamanan Aplikasi Web",
      "description": "Kerentanan umum dan cara menemukannya.",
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
        "Selesaikan satu tantangan CTP web tingkat pemula"
      ]
    },
    {
      "id": "cryptography",
      "title": "Dasar Kriptografi",
      "description": "Hashing, enkripsi, dan manajemen kunci.",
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
        "Implementasikan hashing dan salting dasar"
      ]
    },
    {
      "id": "threat-modeling",
      "title": "Threat Modeling",
      "description": "Mengidentifikasi dan memprioritaskan risiko.",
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
        "Buat threat model untuk aplikasi kecil"
      ]
    },
    {
      "id": "incident-response",
      "title": "Incident Response",
      "description": "Mendeteksi, menahan, dan pulih dari insiden.",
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
        "Tulis runbook incident response"
      ]
    },
    {
      "id": "pentesting",
      "title": "Penetration Testing",
      "description": "Metodologi dan tooling ethical hacking.",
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
        "Jalankan test terarah di lingkungan lab"
      ]
    },
    {
      "id": "certs",
      "title": "Sertifikasi & Persiapan Karier",
      "description": "Membangun kredibilitas lewat sertifikasi yang diakui.",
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
        "Bangun portofolio writeup"
      ]
    }
  ],
  "ai-engineer": [
    {
      "id": "python",
      "title": "Python untuk AI",
      "description": "Python inti dan library scientific.",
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
        "Otomatiskan script pembersihan data"
      ]
    },
    {
      "id": "math",
      "title": "Dasar Matematika",
      "description": "Aljabar linear, probabilitas, dan intuisi kalkulus.",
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
        "Implementasikan operasi matriks dari nol"
      ]
    },
    {
      "id": "ml-basics",
      "title": "Dasar Machine Learning",
      "description": "Supervised learning dan evaluasi model.",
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
        "Latih classifier pada dataset publik"
      ]
    },
    {
      "id": "deep-learning",
      "title": "Deep Learning",
      "description": "Neural network dan arsitektur modern.",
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
        "Latih neural network kecil dari nol"
      ]
    },
    {
      "id": "llms",
      "title": "LLM & Prompt Engineering",
      "description": "Bekerja secara efektif dengan large language model.",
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
        "Buat summarizer berbasis prompt"
      ]
    },
    {
      "id": "apis-tools",
      "title": "API & Tooling AI",
      "description": "Mengintegrasikan API model ke dalam aplikasi.",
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
        "Buat aplikasi bertenaga LLM API"
      ]
    },
    {
      "id": "rag",
      "title": "Retrieval-Augmented Generation",
      "description": "Menyandarkan output model pada data eksternal.",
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
        "Buat chatbot RAG dari dokumenmu sendiri"
      ]
    },
    {
      "id": "evaluation",
      "title": "Evaluasi & Safety",
      "description": "Mengukur kualitas dan memitigasi kegagalan.",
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
        "Tulis eval suite untuk aplikasimu"
      ]
    },
    {
      "id": "deploy",
      "title": "Deployment",
      "description": "Merilis fitur bertenaga AI ke production.",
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
        "Deploy aplikasi AI-mu secara end-to-end"
      ]
    }
  ],
  "data-analyst": [
    {
      "id": "spreadsheets",
      "title": "Spreadsheet & Literasi Data",
      "description": "Formula, pivot table, dan statistik dasar.",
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
        "Buat ringkasan penjualan dengan pivot table"
      ]
    },
    {
      "id": "sql",
      "title": "SQL untuk Analisis",
      "description": "Query dan agregasi data relasional.",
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
        "Tulis query analitis pada database contoh"
      ]
    },
    {
      "id": "python-analysis",
      "title": "Python untuk Analisis Data",
      "description": "Pandas, pembersihan data, dan eksplorasi.",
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
        "Bersihkan dan eksplorasi dataset yang berantakan"
      ]
    },
    {
      "id": "visualization",
      "title": "Visualisasi Data",
      "description": "Memilih dan membuat chart yang tepat.",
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
        "Buat dashboard dari dataset nyata"
      ]
    },
    {
      "id": "statistics",
      "title": "Dasar Statistik",
      "description": "Distribusi, uji hipotesis, dan korelasi.",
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
        "Jalankan uji hipotesis pada data sampel"
      ]
    },
    {
      "id": "storytelling",
      "title": "Data Storytelling",
      "description": "Mengomunikasikan insight ke stakeholder.",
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
        "Presentasikan temuan dalam laporan satu halaman"
      ]
    },
    {
      "id": "bi-tools",
      "title": "Tool BI",
      "description": "Membangun dashboard di platform BI.",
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
        "Buat dashboard interaktif"
      ]
    }
  ],
  "machine-learning": [
    {
      "id": "python",
      "title": "Python & Tooling",
      "description": "Kefasihan Python dan ekosistem ML.",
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
        "Siapkan environment ML yang reproducible"
      ]
    },
    {
      "id": "math",
      "title": "Dasar Matematika",
      "description": "Aljabar linear, kalkulus, dan probabilitas.",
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
        "Turunkan gradient descent secara manual"
      ]
    },
    {
      "id": "ml-algorithms",
      "title": "Algoritma ML Inti",
      "description": "Regresi, decision tree, dan ensemble method.",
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
        "Implementasikan regresi linear dari nol"
      ]
    },
    {
      "id": "deep-learning",
      "title": "Deep Learning",
      "description": "Arsitektur neural network dan proses training.",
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
        "Latih CNN pada dataset gambar"
      ]
    },
    {
      "id": "feature-eng",
      "title": "Feature Engineering",
      "description": "Menyiapkan data untuk performa model.",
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
        "Tingkatkan model dengan feature yang lebih baik"
      ]
    },
    {
      "id": "mlops",
      "title": "Dasar MLOps",
      "description": "Experiment tracking dan reproducibility.",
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
        "Lacak eksperimen untuk satu proses training"
      ]
    },
    {
      "id": "model-serving",
      "title": "Model Serving",
      "description": "Packaging dan serving model di production.",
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
        "Serve model lewat REST endpoint"
      ]
    },
    {
      "id": "scaling",
      "title": "Scaling & Optimasi",
      "description": "Distributed training dan efisiensi inferensi.",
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
        "Profiling dan optimasi training loop yang lambat"
      ]
    },
    {
      "id": "capstone",
      "title": "Proyek Capstone",
      "description": "Sistem ML end-to-end, dari data sampai deployment.",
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
        "Rilis pipeline ML end-to-end"
      ]
    }
  ],
  "devops": [
    {
      "id": "linux",
      "title": "Linux & Scripting",
      "description": "Kefasihan shell dan dasar otomasi.",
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
        "Otomatiskan tugas berulang dengan script"
      ]
    },
    {
      "id": "git-cicd",
      "title": "Dasar Git & CI/CD",
      "description": "Pipeline otomatis untuk build dan test.",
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
        "Buat CI pipeline untuk repo contoh"
      ]
    },
    {
      "id": "containers",
      "title": "Container",
      "description": "Packaging aplikasi dengan Docker.",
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
        "Kontainerisasi aplikasi multi-service"
      ]
    },
    {
      "id": "orchestration",
      "title": "Orchestration",
      "description": "Mengelola container dengan Kubernetes.",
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
        "Deploy aplikasi ke cluster Kubernetes"
      ]
    },
    {
      "id": "iac",
      "title": "Infrastructure as Code",
      "description": "Manajemen infrastruktur secara deklaratif.",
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
        "Provisioning environment dengan Terraform"
      ]
    },
    {
      "id": "monitoring",
      "title": "Monitoring & Observability",
      "description": "Metrik, log, dan alerting.",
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
        "Instrumentasi aplikasi dengan metrik dan alert"
      ]
    },
    {
      "id": "security",
      "title": "DevSecOps",
      "description": "Keamanan yang terintegrasi ke pipeline delivery.",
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
        "Tambahkan security scanning ke pipeline"
      ]
    },
    {
      "id": "sre",
      "title": "Reliability Engineering",
      "description": "SLO, incident response, dan resiliensi.",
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
        "Definisikan SLO untuk sebuah layanan contoh"
      ]
    }
  ],
  "game-dev": [
    {
      "id": "prog-basics",
      "title": "Dasar Pemrograman",
      "description": "Sintaks inti dan logika dalam bahasa yang ramah untuk game.",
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
        "Buat mini-game console sederhana"
      ]
    },
    {
      "id": "engine-basics",
      "title": "Dasar Game Engine",
      "description": "Scene, object, dan game loop.",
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
        "Buat prototipe objek bergerak"
      ]
    },
    {
      "id": "2d-graphics",
      "title": "Grafik & Animasi 2D",
      "description": "Sprite, tilemap, dan state animasi.",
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
        "Buat prototipe platformer 2D"
      ]
    },
    {
      "id": "physics",
      "title": "Fisika & Collision",
      "description": "Rigid body, collider, dan gravitasi.",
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
        "Tambahkan pergerakan berbasis fisika ke satu level"
      ]
    },
    {
      "id": "gameplay",
      "title": "Sistem Gameplay",
      "description": "Input handling, state machine, dan scoring.",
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
        "Buat sistem scoring dan progresi level"
      ]
    },
    {
      "id": "audio-ui",
      "title": "Audio & UI",
      "description": "Integrasi sound design dan menu in-game.",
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
        "Tambahkan menu, suara, dan HUD"
      ]
    },
    {
      "id": "optimization",
      "title": "Performa & Polish",
      "description": "Optimasi frame rate dan feel permainan.",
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
        "Profiling dan optimasi satu demo build"
      ]
    },
    {
      "id": "publish",
      "title": "Publishing",
      "description": "Packaging dan merilis build yang bisa dimainkan.",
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
        "Rilis demo build yang bisa dimainkan"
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
    "description": "Referensi paling lengkap untuk teknologi platform web."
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
    "description": "Tutorial JavaScript modern dan mendalam, dari dasar sampai topik lanjutan."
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
    "description": "Referensi visual paling lengkap untuk layout CSS Grid."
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
    "description": "Dokumentasi resmi untuk membangun antarmuka dengan React."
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
    "description": "Kurikulum gratis berbasis proyek yang mencakup seluruh web stack."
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
    "description": "Panduan praktis dengan contoh untuk SQL dan PostgreSQL."
  },
  {
    "id": "r7",
    "title": "Node.js Official Guide",
    "category": "Documentation",
    "tags": [
      "backend"
    ],
    "url": "https://nodejs.org/en/docs",
    "description": "Panduan resmi untuk membangun aplikasi sisi server dengan Node.js."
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
    "description": "Daftar standar industri untuk risiko keamanan aplikasi web yang paling kritis."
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
    "description": "Pengenalan praktis untuk mengontainerisasi aplikasi."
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
    "description": "Tutorial interaktif yang mencakup konsep inti Kubernetes."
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
    "description": "Referensi resmi untuk infrastructure as code dengan Terraform."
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
    "description": "Pengenalan machine learning yang cepat dan praktis."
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
    "description": "Buku fundamental tentang teori dan praktik deep learning."
  },
  {
    "id": "r14",
    "title": "Prompting Guide",
    "category": "Documentation",
    "tags": [
      "ai-engineer"
    ],
    "url": "https://www.promptingguide.ai",
    "description": "Panduan praktis tentang teknik prompt engineering untuk LLM."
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
    "description": "Referensi resmi untuk manipulasi dan analisis data di Python."
  },
  {
    "id": "r16",
    "title": "Storytelling with Data",
    "category": "Article",
    "tags": [
      "data-analyst"
    ],
    "url": "https://www.storytellingwithdata.com",
    "description": "Prinsip-prinsip untuk mengomunikasikan data secara jelas dan meyakinkan."
  },
  {
    "id": "r17",
    "title": "Nielsen Norman Group Articles",
    "category": "Article",
    "tags": [
      "uiux"
    ],
    "url": "https://www.nngroup.com/articles/",
    "description": "Artikel berbasis riset tentang usability dan best practice UX."
  },
  {
    "id": "r18",
    "title": "Figma Learn",
    "category": "Course",
    "tags": [
      "uiux"
    ],
    "url": "https://help.figma.com",
    "description": "Tutorial resmi untuk prototyping dan kolaborasi desain di Figma."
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
    "description": "Tips desain visual praktis untuk developer dan desainer."
  },
  {
    "id": "r20",
    "title": "Kotlin Documentation",
    "category": "Documentation",
    "tags": [
      "mobile"
    ],
    "url": "https://kotlinlang.org/docs/home.html",
    "description": "Referensi bahasa resmi untuk pengembangan Android dan cross-platform."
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
    "description": "Design system dari Google untuk membangun antarmuka mobile yang konsisten."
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
    "description": "Jalur belajar yang ramah untuk kefasihan command line Linux."
  },
  {
    "id": "r23",
    "title": "PTES Penetration Testing Standard",
    "category": "Documentation",
    "tags": [
      "cybersecurity"
    ],
    "url": "http://www.pentest-standard.org",
    "description": "Metodologi terstandar untuk melakukan penetration testing."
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
    "description": "Panduan lapangan Google untuk menjalankan sistem skala besar yang andal."
  },
  {
    "id": "r25",
    "title": "Unity Learn",
    "category": "Course",
    "tags": [
      "game-dev"
    ],
    "url": "https://learn.unity.com",
    "description": "Platform belajar resmi untuk membangun game dengan Unity."
  },
  {
    "id": "r26",
    "title": "Game Programming Patterns",
    "category": "Documentation",
    "tags": [
      "game-dev"
    ],
    "url": "https://gameprogrammingpatterns.com",
    "description": "Design pattern yang bisa dipakai ulang, khusus untuk membangun game."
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
    "description": "Pengenalan ringkas untuk dasar dan alur kerja Git."
  },
  {
    "id": "r28",
    "title": "web.dev by Google",
    "category": "Article",
    "tags": [
      "frontend"
    ],
    "url": "https://web.dev",
    "description": "Panduan dan best practice untuk membangun website modern yang cepat."
  },
  {
    "id": "r29",
    "title": "Anthropic API Documentation",
    "category": "Documentation",
    "tags": [
      "ai-engineer"
    ],
    "url": "https://docs.claude.com",
    "description": "Referensi resmi untuk membangun aplikasi dengan Claude API."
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
    "description": "Materi gratis dan terstruktur tentang dasar-dasar statistik."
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
    "description": "Video crash course dengan tempo cepat yang mencakup seluruh web stack."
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
    "description": "Seri video visual yang menjelaskan cara kerja neural network secara intuitif."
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
    "description": "Video ramah pemula tentang dasar-dasar jaringan dan cybersecurity."
  }
];
