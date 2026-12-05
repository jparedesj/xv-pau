/**
 * ============================================================================
 *  POLVO DE ESTRELLAS & LUCIÉRNAGAS DE CRISTAL (HTML5 CANVAS 60FPS)
 * ============================================================================
 *  - Crea partículas etéreas color plata, perla y lavanda con destello suave.
 *  - Incluye ráfaga celebratoria burst() para el ritual de apertura y el RSVP.
 *  - Respeta prefers-reduced-motion y pausa automáticamente al ocultar pestaña.
 * ============================================================================
 */

(function () {
  class StarlightField {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext('2d') : null;
      this.particles = [];
      this.burstParticles = [];
      this.rafId = null;
      this.width = 0;
      this.height = 0;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.pointer = { x: -999, y: -999 };
      this.palette = [
        '255, 255, 255',
        '226, 214, 255',
        '199, 181, 252',
        '216, 226, 248'
      ];

      if (!this.ctx) return;
      this.resize();
      this.seedParticles();
      this.bindEvents();
      if (!this.reducedMotion) {
        this.start();
      } else {
        this.drawStaticFrame();
      }
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    seedParticles() {
      const count = this.width < 768 ? 34 : 62;
      this.particles = Array.from({ length: count }, () => this.createParticle());
    }

    createParticle() {
      const isDiamond = Math.random() < 0.28;
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: isDiamond ? 1.8 + Math.random() * 2.2 : 0.9 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.08 - Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.02,
        alpha: 0.2 + Math.random() * 0.55,
        color: this.palette[Math.floor(Math.random() * this.palette.length)],
        diamond: isDiamond
      };
    }

    burst(originX, originY, amount = 46) {
      if (this.reducedMotion || !this.ctx) return;
      const cx = typeof originX === 'number' ? originX : this.width / 2;
      const cy = typeof originY === 'number' ? originY : this.height / 2;
      for (let i = 0; i < amount; i += 1) {
        const angle = (Math.PI * 2 * i) / amount + (Math.random() - 0.5) * 0.35;
        const velocity = 1.6 + Math.random() * 4.4;
        this.burstParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 0.7,
          r: 1.6 + Math.random() * 2.8,
          life: 1,
          decay: 0.012 + Math.random() * 0.014,
          color: this.palette[Math.floor(Math.random() * this.palette.length)],
          diamond: Math.random() < 0.65
        });
      }
    }

    drawDiamond(x, y, size, color, alpha) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, -size * 1.8);
      ctx.quadraticCurveTo(size * 0.2, -size * 0.2, size * 1.8, 0);
      ctx.quadraticCurveTo(size * 0.2, size * 0.2, 0, size * 1.8);
      ctx.quadraticCurveTo(-size * 0.2, size * 0.2, -size * 1.8, 0);
      ctx.quadraticCurveTo(-size * 0.2, -size * 0.2, 0, -size * 1.8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawParticle(p, alpha) {
      if (p.diamond) {
        this.drawDiamond(p.x, p.y, p.r, p.color, alpha);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
        this.ctx.fill();
      }
    }

    drawStaticFrame() {
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.particles.forEach((p) => this.drawParticle(p, p.alpha * 0.6));
    }

    tick() {
      this.ctx.clearRect(0, 0, this.width, this.height);

      for (let i = 0; i < this.particles.length; i += 1) {
        const p = this.particles[i];
        p.phase += p.speed;
        p.x += p.vx + Math.sin(p.phase) * 0.09;
        p.y += p.vy;

        // Sutil atracción luminosa cerca del cursor
        const dx = this.pointer.x - p.x;
        const dy = this.pointer.y - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 18000 && distSq > 16) {
          p.x -= dx * 0.0025;
          p.y -= dy * 0.0025;
        }

        if (p.y < -16) {
          p.y = this.height + 16;
          p.x = Math.random() * this.width;
        }
        if (p.x < -16) p.x = this.width + 16;
        if (p.x > this.width + 16) p.x = -16;

        const twinkle = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(p.phase * 2));
        this.drawParticle(p, p.alpha * twinkle);
      }

      // Partículas de ráfaga celebratoria
      for (let i = this.burstParticles.length - 1; i >= 0; i -= 1) {
        const b = this.burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.97;
        b.vy = b.vy * 0.97 + 0.035;
        b.life -= b.decay;

        if (b.life <= 0) {
          this.burstParticles.splice(i, 1);
          continue;
        }
        this.drawParticle(b, b.life * 0.95);
      }

      this.rafId = window.requestAnimationFrame(() => this.tick());
    }

    start() {
      if (this.rafId) return;
      this.tick();
    }

    stop() {
      if (!this.rafId) return;
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    bindEvents() {
      let resizeTimer = null;
      window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          this.resize();
          this.seedParticles();
          if (this.reducedMotion) this.drawStaticFrame();
        }, 160);
      });

      window.addEventListener(
        'mousemove',
        (e) => {
          this.pointer.x = e.clientX;
          this.pointer.y = e.clientY;
        },
        { passive: true }
      );

      document.addEventListener('visibilitychange', () => {
        if (this.reducedMotion) return;
        if (document.hidden) {
          this.stop();
        } else {
          this.start();
        }
      });
    }
  }

  window.StarlightField = StarlightField;
})();
