export type Particle = {
  mode: "out" | "in";
  x: number;
  y: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
};

export class Dust {
  particles: Particle[] = [];
  private raf = 0;
  private last = 0;
  private running = false;

  constructor(private canvas: HTMLCanvasElement) {}

  clear() {
    this.particles = [];
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
    const ctx = this.canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private cap() {
    return window.matchMedia("(max-width: 767px)").matches ? 280 : 720;
  }

  private perCard() {
    return window.matchMedia("(max-width: 767px)").matches ? 18 : 42;
  }

  private origin() {
    const rect = this.canvas.getBoundingClientRect();
    return rect;
  }

  disintegrate(element: HTMLElement, color: string) {
    const host = this.origin();
    const rect = element.getBoundingClientRect();
    const room = this.cap() - this.particles.length;
    const count = Math.max(0, Math.min(this.perCard(), room));
    const cx = rect.left - host.left + rect.width / 2;
    const cy = rect.top - host.top + rect.height / 2;
    for (let i = 0; i < count; i += 1) {
      const x = rect.left - host.left + Math.random() * rect.width;
      const y = rect.top - host.top + Math.random() * rect.height;
      const angle = Math.atan2(y - cy, x - cx) + (Math.random() - 0.5) * 0.7;
      const speed = 32 + Math.random() * 115;
      const max = 0.85 + Math.random() * 0.3;
      this.particles.push({
        mode: "out",
        x,
        y,
        sx: x,
        sy: y,
        tx: x,
        ty: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 18,
        life: max,
        max,
        size: 1.1 + Math.random() * 1.9,
        color,
      });
    }
    this.kick();
  }

  reconstruct(element: HTMLElement, color: string) {
    const host = this.origin();
    const rect = element.getBoundingClientRect();
    const room = this.cap() - this.particles.length;
    const count = Math.max(0, Math.min(this.perCard(), room));
    for (let i = 0; i < count; i += 1) {
      const tx = rect.left - host.left + Math.random() * rect.width;
      const ty = rect.top - host.top + Math.random() * rect.height;
      const angle = Math.random() * Math.PI * 2;
      const dist = 55 + Math.random() * 125;
      const x = tx + Math.cos(angle) * dist;
      const y = ty + Math.sin(angle) * dist;
      const max = 0.76 + Math.random() * 0.24;
      this.particles.push({
        mode: "in",
        x,
        y,
        sx: x,
        sy: y,
        tx,
        ty,
        vx: 0,
        vy: 0,
        life: max,
        max,
        size: 1.1 + Math.random() * 1.8,
        color,
      });
    }
    this.kick();
  }

  private kick() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const loop = (now: number) => {
      if (!this.running) return;
      const dt = Math.min(0.032, (now - this.last) / 1000);
      this.last = now;
      this.step(dt);
      if (this.particles.length === 0) {
        this.running = false;
        return;
      }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private step(dt: number) {
    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewW = this.canvas.width / dpr;
    const viewH = this.canvas.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);
    const next: Particle[] = [];
    for (const particle of this.particles) {
      particle.life -= dt;
      if (particle.life <= 0) continue;
      let alpha = 0;
      if (particle.mode === "in") {
        const t = 1 - particle.life / particle.max;
        const eased = 1 - Math.pow(1 - t, 3);
        particle.x = particle.sx + (particle.tx - particle.sx) * eased;
        particle.y = particle.sy + (particle.ty - particle.sy) * eased;
        alpha = Math.sin(t * Math.PI) * 0.9;
      } else {
        const drag = Math.max(0, 1 - 1.65 * dt);
        particle.vx *= drag;
        particle.vy *= drag;
        particle.vy -= 14 * dt;
        particle.vx += Math.sin(particle.y * 0.025 + particle.x * 0.015) * 10 * dt;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        const ratio = Math.max(0, particle.life / particle.max);
        alpha = ratio * ratio * 0.9;
      }
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      next.push(particle);
    }
    ctx.globalAlpha = 1;
    this.particles = next;
  }

  resize(width: number, height: number) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(width * dpr));
    this.canvas.height = Math.max(1, Math.floor(height * dpr));
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
  }
}
