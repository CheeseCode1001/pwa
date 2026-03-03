import { type Point } from "./SnakeEngine";

interface Particle {
  x: number;
  y: number;
  alpha: number;
  size: number;
}

export class ParticleSystem {
  particles: Particle[] = [];

  spawn(position: Point) {
    for (let i = 0; i < 12; i++) {
      this.particles.push({
        x: position.x,
        y: position.y,
        alpha: 1,
        size: Math.random() * 6
      });
    }
  }

  update() {
    this.particles.forEach(p => {
      p.alpha -= 0.05;
    });
    this.particles = this.particles.filter(p => p.alpha > 0);
  }

  draw(ctx: CanvasRenderingContext2D, box: number) {
    this.particles.forEach(p => {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = "orange";
      ctx.fillRect(p.x * box, p.y * box, p.size, p.size);
    });
    ctx.globalAlpha = 1;
  }
}