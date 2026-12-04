export type Particle = {
  x: number;
  y: number;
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
    return window.matchMedia("(max-width: 767px)").matches ? 240 : 600;
  }

  private perCard() {
    return window.matchMedia("(max-width: 767px)").matches ? 16 : 40;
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
      const angle = Math.atan2(y - cy, x - cx) + (Math.random() - 0.5) * 0.8;
      const speed = 40 + Math.random() * 140;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        life: 0.75 + Math.random() * 0.15,
        max: 0.85,
        size: 1.2 + Math.random() * 2.2,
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
      const dist = 70 + Math.random() * 150;
      const x = tx + Math.cos(angle) * dist;
      const y = ty + Math.sin(angle) * dist;
      const max = 0.7 + Math.random() * 0.15;
      this.particles.push({
        x,
        y,
        vx: (tx - x) / max,
        vy: (ty - y) / max,
        life: max,
        max,
        size: 1.2 + Math.random() * 2,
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
      particle.vy += 28 * dt;
      particle.vx += Math.sin(particle.y * 0.02 + particle.x * 0.01) * 8 * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      const alpha = Math.max(0, particle.life / particle.max);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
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
