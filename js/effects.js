/**
 * NEW YEAR 2027 — SPECIAL CELEBRATION EFFECTS
 * Canvas Confetti, Shooting Stars, Floating Gold Particles & Cosmic Stardust
 */

class EffectsEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.confettiList = [];
    this.dustList = [];
    this.shootingStars = [];
    this.isConfettiActive = false;
    this.confettiEndTime = 0;
    this.isEffectsEnabled = true;
    this.isStarsEnabled = true;
    this.animId = null;
    this.colors = [
      "#ffd700", "#ff007f", "#00f0ff", "#76ff03", 
      "#ff9100", "#b388ff", "#ffffff", "#e040fb"
    ];
  }

  init() {
    this.canvas = document.getElementById("effects-canvas");
    if (!this.canvas) {
      this.canvas = document.createElement("canvas");
      this.canvas.id = "effects-canvas";
      this.canvas.style.position = "fixed";
      this.canvas.style.top = "0";
      this.canvas.style.left = "0";
      this.canvas.style.width = "100%";
      this.canvas.style.height = "100%";
      this.canvas.style.pointerEvents = "none";
      this.canvas.style.zIndex = "4";
      document.body.appendChild(this.canvas);
    }
    this.ctx = this.canvas.getContext("2d");
    this.resize();
    window.addEventListener("resize", () => this.resize());

    this.initDust();
    this.scheduleShootingStars();
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  initDust() {
    this.dustList = [];
    const count = window.innerWidth < 768 ? 35 : 75;
    for (let i = 0; i < count; i++) {
      this.dustList.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: 0.8 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.5,
        alpha: 0.2 + Math.random() * 0.7,
        alphaSpeed: 0.005 + Math.random() * 0.01,
        color: Math.random() > 0.4 ? "#ffd700" : "#ffffff"
      });
    }
  }

  scheduleShootingStars() {
    const launchShootingStar = () => {
      if (this.isStarsEnabled && this.isEffectsEnabled && !document.hidden) {
        this.shootingStars.push({
          x: Math.random() * window.innerWidth * 0.8,
          y: Math.random() * (window.innerHeight * 0.4),
          length: 60 + Math.random() * 90,
          speed: 9 + Math.random() * 8,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
          opacity: 1,
          thickness: 1.5 + Math.random() * 1.5
        });
      }
      setTimeout(launchShootingStar, 4000 + Math.random() * 6000);
    };
    setTimeout(launchShootingStar, 2500);
  }

  triggerConfetti(durationMs = 4000) {
    this.isConfettiActive = true;
    this.confettiEndTime = Date.now() + durationMs;
    const pieces = window.innerWidth < 768 ? 90 : 160;

    for (let i = 0; i < pieces; i++) {
      this.confettiList.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 200,
        w: 8 + Math.random() * 8,
        h: 5 + Math.random() * 6,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        vx: (Math.random() - 0.5) * 3,
        vy: 2.5 + Math.random() * 4.5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        oscillationSpeed: 0.03 + Math.random() * 0.05,
        oscillationPhase: Math.random() * Math.PI * 2,
        alpha: 1
      });
    }
  }

  toggleStars() {
    this.isStarsEnabled = !this.isStarsEnabled;
    const starsEl = document.querySelector(".stars");
    if (starsEl) {
      starsEl.style.display = this.isStarsEnabled ? "block" : "none";
    }
    return this.isStarsEnabled;
  }

  toggleEffects() {
    this.isEffectsEnabled = !this.isEffectsEnabled;
    return this.isEffectsEnabled;
  }

  startLoop() {
    const loop = () => {
      this.animId = requestAnimationFrame(loop);
      if (!this.ctx) return;

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      if (!this.isEffectsEnabled) return;

      // 1. Draw Floating Gold Dust Particles
      for (const d of this.dustList) {
        d.x += d.vx;
        d.y += d.vy;
        d.alpha += d.alphaSpeed;

        if (d.alpha > 0.95 || d.alpha < 0.15) {
          d.alphaSpeed = -d.alphaSpeed;
        }

        if (d.y < -10) {
          d.y = window.innerHeight + 10;
          d.x = Math.random() * window.innerWidth;
        }

        this.ctx.save();
        this.ctx.globalAlpha = Math.max(0, d.alpha);
        this.ctx.fillStyle = d.color;
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = d.color;
        this.ctx.beginPath();
        this.ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
      }

      // 2. Draw Shooting Stars
      for (let i = this.shootingStars.length - 1; i >= 0; i--) {
        const s = this.shootingStars[i];
        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const grad = this.ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        this.ctx.save();
        this.ctx.strokeStyle = grad;
        this.ctx.lineWidth = s.thickness;
        this.ctx.lineCap = "round";
        this.ctx.beginPath();
        this.ctx.moveTo(s.x, s.y);
        this.ctx.lineTo(tailX, tailY);
        this.ctx.stroke();
        this.ctx.restore();

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity -= 0.015;

        if (s.opacity <= 0 || s.y > window.innerHeight) {
          this.shootingStars.splice(i, 1);
        }
      }

      // 3. Draw Confetti
      if (this.confettiList.length > 0) {
        const now = Date.now();
        const shouldSpawnMore = this.isConfettiActive && now < this.confettiEndTime;

        if (shouldSpawnMore && Math.random() > 0.4) {
          this.confettiList.push({
            x: Math.random() * window.innerWidth,
            y: -15,
            w: 8 + Math.random() * 8,
            h: 5 + Math.random() * 6,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            vx: (Math.random() - 0.5) * 3,
            vy: 2.5 + Math.random() * 4.5,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 12,
            oscillationSpeed: 0.03 + Math.random() * 0.05,
            oscillationPhase: Math.random() * Math.PI * 2,
            alpha: 1
          });
        }

        for (let i = this.confettiList.length - 1; i >= 0; i--) {
          const c = this.confettiList[i];
          c.x += c.vx + Math.sin(c.oscillationPhase) * 1.5;
          c.y += c.vy;
          c.oscillationPhase += c.oscillationSpeed;
          c.rotation += c.rotationSpeed;

          if (c.y > window.innerHeight + 20) {
            this.confettiList.splice(i, 1);
            continue;
          }

          this.ctx.save();
          this.ctx.translate(c.x, c.y);
          this.ctx.rotate((c.rotation * Math.PI) / 180);
          this.ctx.fillStyle = c.color;
          this.ctx.shadowBlur = 4;
          this.ctx.shadowColor = c.color;
          this.ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
          this.ctx.restore();
        }

        if (this.confettiList.length === 0 && !shouldSpawnMore) {
          this.isConfettiActive = false;
        }
      }
    };
    loop();
  }
}

window.effectsEngine = new EffectsEngine();

