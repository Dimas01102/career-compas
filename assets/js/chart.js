const ChartUtil = {
  getCSSVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  },

  setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, w: rect.width, h: rect.height };
  },

  /** Bar chart: data = [{ label, value }] */
  bar(canvas, data, { color, max } = {}) {
    const { ctx, w, h } = this.setupCanvas(canvas);
    ctx.clearRect(0, 0, w, h);
    const barColor = color || this.getCSSVar('--color-accent');
    const textColor = this.getCSSVar('--color-text-secondary');
    const maxVal = max || Math.max(...data.map((d) => d.value), 1);
    const padBottom = 24;
    const padTop = 10;
    const gap = 12;
    const barW = (w - gap * (data.length - 1)) / data.length;

    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';

    data.forEach((d, i) => {
      const x = i * (barW + gap);
      const barH = Math.max(((h - padBottom - padTop) * d.value) / maxVal, 2);
      const y = h - padBottom - barH;
      ctx.fillStyle = barColor;
      const r = 4;
      ctx.beginPath();
      ctx.moveTo(x, y + barH);
      ctx.lineTo(x, y + r);
      ctx.arcTo(x, y, x + r, y, r);
      ctx.lineTo(x + barW - r, y);
      ctx.arcTo(x + barW, y, x + barW, y + r, r);
      ctx.lineTo(x + barW, y + barH);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = textColor;
      ctx.fillText(d.label, x + barW / 2, h - 6);
    });
  },

  /** Line chart: data = [{ label, value }] */
  line(canvas, data, { color } = {}) {
    const { ctx, w, h } = this.setupCanvas(canvas);
    ctx.clearRect(0, 0, w, h);
    const lineColor = color || this.getCSSVar('--color-accent');
    const textColor = this.getCSSVar('--color-text-secondary');
    const borderColor = this.getCSSVar('--color-border');
    const padBottom = 24;
    const padTop = 14;
    const padX = 6;
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const stepX = (w - padX * 2) / (data.length - 1 || 1);

    // gridlines
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const y = padTop + ((h - padBottom - padTop) / 3) * i;
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(w - padX, y);
      ctx.stroke();
    }

    const points = data.map((d, i) => ({
      x: padX + i * stepX,
      y: padTop + (h - padBottom - padTop) * (1 - d.value / maxVal),
    }));

    // area fill
    ctx.beginPath();
    ctx.moveTo(points[0].x, h - padBottom);
    points.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(points[points.length - 1].x, h - padBottom);
    ctx.closePath();
    ctx.fillStyle = lineColor + '1A';
    ctx.fill();

    // line
    ctx.beginPath();
    points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // dots
    points.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = lineColor;
      ctx.fill();
    });

    // labels
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    data.forEach((d, i) => ctx.fillText(d.label, points[i].x, h - 6));
  },

  /** Donut chart: data = [{ label, value, color }] */
  donut(canvas, data) {
    const { ctx, w, h } = this.setupCanvas(canvas);
    ctx.clearRect(0, 0, w, h);
    const total = data.reduce((s, d) => s + d.value, 0) || 1;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) / 2 - 6;
    const inner = radius * 0.62;
    let angle = -Math.PI / 2;

    if (data.every((d) => d.value === 0)) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = this.getCSSVar('--color-border');
      ctx.lineWidth = radius - inner;
      ctx.stroke();
      return;
    }

    data.forEach((d) => {
      const slice = (d.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, (radius + inner) / 2, angle, angle + slice);
      ctx.strokeStyle = d.color;
      ctx.lineWidth = radius - inner;
      ctx.lineCap = 'butt';
      ctx.stroke();
      angle += slice;
    });
  },

  /** Progress ring for a single percentage value (0-100) */
  ring(canvas, pct, color) {
    const { ctx, w, h } = this.setupCanvas(canvas);
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) / 2 - 6;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = this.getCSSVar('--color-border');
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + (pct / 100) * Math.PI * 2);
    ctx.strokeStyle = color || this.getCSSVar('--color-accent');
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.font = '600 18px Inter, sans-serif';
    ctx.fillStyle = this.getCSSVar('--color-text-primary');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${pct}%`, cx, cy);
  },
};
