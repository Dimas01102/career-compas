const LABELS = {
  difficulty: { Beginner: 'Pemula', Intermediate: 'Menengah', Advanced: 'Lanjutan' },
  category: { Article: 'Artikel', Video: 'Video', Documentation: 'Dokumentasi', Course: 'Kursus' },
};

function labelDifficulty(v) { return LABELS.difficulty[v] || v; }
function labelCategory(v) { return LABELS.category[v] || v; }

function debounce(fn, wait = 200) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function timeAgo(iso) {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'baru saja';
  if (mins < 60) return `${mins} menit lalu`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} jam lalu`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} hari lalu`;
  return formatDate(iso);
}

function iconMarkup(name, cls = 'icon') {
  return `<i data-lucide="${name}" class="${cls}"></i>`;
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

/* Toasts */
function ensureToastStack() {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
  }
  return stack;
}

const TOAST_ICONS = { success: 'check-circle-2', warning: 'alert-triangle', danger: 'x-circle', info: 'info' };

function showToast({ type = 'info', title, desc = '', duration = 4000 }) {
  const stack = ensureToastStack();
  const el = document.createElement('div');
  el.className = `toast toast--${type} animate-slide-up`;
  el.innerHTML = `
    <i data-lucide="${TOAST_ICONS[type] || 'info'}" class="toast__icon"></i>
    <div>
      <div class="toast__title">${title}</div>
      ${desc ? `<div class="toast__desc">${desc}</div>` : ''}
    </div>
    <button class="toast__close" aria-label="Tutup notifikasi"><i data-lucide="x" class="icon"></i></button>
  `;
  stack.appendChild(el);
  refreshIcons();
  const remove = () => {
    el.style.transition = 'opacity 150ms ease, transform 150ms ease';
    el.style.opacity = '0';
    el.style.transform = 'translateX(12px)';
    setTimeout(() => el.remove(), 160);
  };
  el.querySelector('.toast__close').addEventListener('click', remove);
  if (duration) setTimeout(remove, duration);
}

// function fireConfetti
function fireConfetti() {
  const canvas = document.createElement('canvas');
  canvas.className = 'confetti-canvas';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const colors = ['#2563EB', '#16A34A', '#F59E0B', '#DC2626', '#111827'];
  const particles = Array.from({ length: 120 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 120,
    y: canvas.height * 0.3,
    vx: (Math.random() - 0.5) * 8,
    vy: Math.random() * -8 - 4,
    size: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    vr: (Math.random() - 0.5) * 10,
    gravity: 0.25,
  }));
  let frame = 0;
  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    if (frame < 130) {
      requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  }
  requestAnimationFrame(tick);
}

function slugToTitle(slug) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
