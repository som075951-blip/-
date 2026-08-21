/**
 * Romantic & Golden Celebration Canvas Engine
 * Safe, performant, and guaranteed crash-free in all iframe and mobile environments.
 */

interface ConfettiOptions {
  particleCount?: number;
  angle?: number;
  spread?: number;
  startVelocity?: number;
  decay?: number;
  gravity?: number;
  drift?: number;
  ticks?: number;
  origin?: { x?: number; y?: number };
  colors?: string[];
  shapes?: ('circle' | 'square' | 'heart' | 'star')[];
  scalar?: number;
  zIndex?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  shape: 'circle' | 'square' | 'heart' | 'star';
  size: number;
  alpha: number;
  decay: number;
  gravity: number;
  drift: number;
  tick: number;
  maxTicks: number;
}

class CelebrationEngine {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private particles: Particle[] = [];
  private animationFrame: number | null = null;

  private initCanvas(zIndex = 99999): boolean {
    if (typeof window === 'undefined' || typeof document === 'undefined') return false;

    if (!this.canvas || !document.body.contains(this.canvas)) {
      this.canvas = document.createElement('canvas');
      this.canvas.id = 'shams-celebration-canvas';
      this.canvas.style.position = 'fixed';
      this.canvas.style.top = '0';
      this.canvas.style.left = '0';
      this.canvas.style.width = '100vw';
      this.canvas.style.height = '100vh';
      this.canvas.style.pointerEvents = 'none';
      this.canvas.style.zIndex = `${zIndex}`;
      document.body.appendChild(this.canvas);
      this.ctx = this.canvas.getContext('2d');
    }

    if (this.canvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = window.innerWidth * dpr;
      this.canvas.height = window.innerHeight * dpr;
      if (this.ctx) {
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }

    return !!this.ctx;
  }

  public fire(options: ConfettiOptions = {}): void {
    if (!this.initCanvas(options.zIndex || 99999) || !this.ctx) return;

    const {
      particleCount = 50,
      angle = 90,
      spread = 60,
      startVelocity = 45,
      decay = 0.92,
      gravity = 1,
      drift = 0,
      ticks = 200,
      origin = { x: 0.5, y: 0.5 },
      colors = ['#FFD85A', '#F5B72C', '#FF9D35', '#FF4D6D', '#FF2E63', '#FFFFFF'],
      shapes = ['circle', 'square', 'heart', 'star'],
      scalar = 1,
    } = options;

    const originX = (origin.x ?? 0.5) * window.innerWidth;
    const originY = (origin.y ?? 0.5) * window.innerHeight;
    const radAngle = (angle * Math.PI) / 180;
    const radSpread = (spread * Math.PI) / 180;

    for (let i = 0; i < particleCount; i++) {
      const pAngle = radAngle + (Math.random() - 0.5) * radSpread;
      const velocity = startVelocity * (0.6 + Math.random() * 0.8);

      this.particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(pAngle) * velocity,
        vy: -Math.sin(pAngle) * velocity,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        size: (Math.random() * 8 + 6) * scalar,
        alpha: 1,
        decay,
        gravity: gravity * 0.5,
        drift,
        tick: 0,
        maxTicks: ticks,
      });
    }

    if (this.animationFrame === null) {
      this.animate();
    }
  }

  private drawHeart(ctx: CanvasRenderingContext2D, size: number): void {
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(0, topCurveHeight);
    ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
    ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.5, 0, size);
    ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.5, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
    ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
    ctx.closePath();
    ctx.fill();
  }

  private drawStar(ctx: CanvasRenderingContext2D, size: number): void {
    ctx.beginPath();
    const spikes = 5;
    const outerRadius = size;
    const innerRadius = size * 0.45;
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;

    ctx.moveTo(0, -outerRadius);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(Math.cos(rot) * outerRadius, Math.sin(rot) * outerRadius);
      rot += step;
      ctx.lineTo(Math.cos(rot) * innerRadius, Math.sin(rot) * innerRadius);
      rot += step;
    }
    ctx.lineTo(0, -outerRadius);
    ctx.closePath();
    ctx.fill();
  }

  private animate = (): void => {
    if (!this.ctx || !this.canvas) return;

    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      p.vx *= p.decay;
      p.vy *= p.decay;
      p.vy += p.gravity;
      p.vx += p.drift;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.tick++;

      if (p.tick > p.maxTicks * 0.6) {
        p.alpha = Math.max(0, 1 - (p.tick - p.maxTicks * 0.6) / (p.maxTicks * 0.4));
      }

      if (p.alpha <= 0 || p.y > window.innerHeight + 50) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rotation);
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;

      if (p.shape === 'heart') {
        this.drawHeart(this.ctx, p.size);
      } else if (p.shape === 'star') {
        this.drawStar(this.ctx, p.size * 0.7);
      } else if (p.shape === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        // square / ribbon
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      }

      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animationFrame = requestAnimationFrame(this.animate);
    } else {
      if (this.canvas && document.body.contains(this.canvas)) {
        document.body.removeChild(this.canvas);
      }
      this.canvas = null;
      this.ctx = null;
      this.animationFrame = null;
    }
  };

  public reset(): void {
    this.particles = [];
    if (this.animationFrame !== null) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
    if (this.canvas && document.body.contains(this.canvas)) {
      document.body.removeChild(this.canvas);
    }
    this.canvas = null;
    this.ctx = null;
  }
}

const engine = new CelebrationEngine();

export const triggerConfetti = (options?: ConfettiOptions): void => {
  try {
    engine.fire(options);
  } catch (err) {
    console.warn('Confetti engine error suppressed:', err);
  }
};

export const triggerRomanticFireworks = (): void => {
  try {
    // Left Burst - Golden & Warm Ruby
    engine.fire({
      particleCount: 40,
      angle: 60,
      spread: 65,
      startVelocity: 50,
      origin: { x: 0.12, y: 0.8 },
      colors: ['#FFD85A', '#F5B72C', '#FF4D6D', '#FF2E63', '#FFFFFF'],
      shapes: ['heart', 'star', 'circle'],
      scalar: 1.2,
      ticks: 220,
    });

    // Right Burst - Radiant Gold & Rose
    engine.fire({
      particleCount: 40,
      angle: 120,
      spread: 65,
      startVelocity: 50,
      origin: { x: 0.88, y: 0.8 },
      colors: ['#FFD85A', '#F5B72C', '#FF4D6D', '#FF9D35', '#FFFFFF'],
      shapes: ['heart', 'star', 'circle'],
      scalar: 1.2,
      ticks: 220,
    });

    // Center fountain after 180ms
    setTimeout(() => {
      engine.fire({
        particleCount: 55,
        spread: 85,
        startVelocity: 42,
        origin: { x: 0.5, y: 0.65 },
        colors: ['#FFD85A', '#F5B72C', '#FF2E63', '#FFF6D5', '#FF9D35'],
        shapes: ['heart', 'star', 'circle', 'square'],
        scalar: 1.3,
        ticks: 240,
      });
    }, 180);
  } catch (err) {
    console.warn('Romantic fireworks trigger error:', err);
  }
};

export default triggerConfetti;
