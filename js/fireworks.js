/**
 * NEW YEAR 2027 — ADVANCED FIREWORKS ENGINE
 * 7 Firework Styles: Traditional Colorful, Golden Cascades, Heart-shaped,
 * Star-shaped, Circular Particle Burst, Multi-stage Burst, Grand Finale.
 * Preserves & extends mo.js bursts + Canvas trailing physics.
 */

class FireworksEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.maxParticles = 300;
    this.isPaused = false;
    this.intensity = "medium"; // 'low' | 'medium' | 'high'
    this.autoTimer = null;
    this.isAutoActive = true;
    this.currentStyle = "random";
    this.activeMoBursts = [];
    this.animFrameId = null;

    // Palette presets
    this.palettes = {
      traditional: ["#ff0055", "#00ffcc", "#ffea00", "#ff00ea", "#00aaff", "#ffffff"],
      golden: ["#ffe066", "#ffd700", "#f39c12", "#ffffff", "#fff3b0", "#d4af37"],
      heart: ["#ff1744", "#ff4081", "#f50057", "#ff80ab", "#ffffff"],
      star: ["#00e5ff", "#76ff03", "#ffea00", "#ff007f", "#ffffff"],
      neon: ["#00f0ff", "#ff0077", "#a000ff", "#00ff66", "#ffffff"]
    };
  }

  init() {
    this.canvas = document.getElementById("fireworks-canvas");
    if (!this.canvas) {
      this.canvas = document.createElement("canvas");
      this.canvas.id = "fireworks-canvas";
      this.canvas.style.position = "fixed";
      this.canvas.style.top = "0";
      this.canvas.style.left = "0";
      this.canvas.style.width = "100%";
      this.canvas.style.height = "100%";
      this.canvas.style.pointerEvents = "none";
      this.canvas.style.zIndex = "3";
      document.body.appendChild(this.canvas);
    }
    this.ctx = this.canvas.getContext("2d");
    this.resize();
    window.addEventListener("resize", () => this.resize());

    // Register custom heart shape in mojs if available
    if (window.mojs) {
      try {
        class CustomHeart extends mojs.CustomShape {
          getShape() {
            return '<path d="M50,88.9 C25.5,73 2,52 2,30 C2,13.4 15.4,0 32,0 C41.2,0 49.3,5.1 53.6,12.8 C57.9,5.1 66,0 75.2,0 C91.8,0 105.2,13.4 105.2,30 C105.2,52 81.7,73 57.2,88.9 L53.6,91.2 Z" transform="scale(0.9) translate(-4, 0)"/>';
          }
        }
        mojs.addShape("customHeart", CustomHeart);
      } catch (e) {
        // Fallback to built-in shapes
      }
    }

    this.startLoop();
    this.setAutoIntensity(this.intensity);

    // Setup interactive celebration area clicks (delegated)
    window.addEventListener("click", (e) => {
      // Don't launch if clicked inside a button, input, card or modal
      if (e.target.closest("button, input, textarea, a, .glass-card, .control-panel, .modal, .nav-container")) {
        return;
      }
      this.launchAt(e.clientX, e.clientY);
    });
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    if (window.innerWidth < 768) {
      this.maxParticles = 150;
    } else {
      this.maxParticles = 300;
    }
  }

  setIntensity(level) {
    this.intensity = level;
    this.setAutoIntensity(level);
  }

  setAutoIntensity(level) {
    if (this.autoTimer) clearInterval(this.autoTimer);
    if (!this.isAutoActive || this.isPaused) return;

    let interval = 2200;
    if (level === "low") interval = 3800;
    if (level === "high") interval = 1100;

    this.autoTimer = setInterval(() => {
      if (this.isPaused) return;
      const x = window.innerWidth * (0.15 + Math.random() * 0.7);
      const y = window.innerHeight * (0.12 + Math.random() * 0.45);
      this.launchAt(x, y, this.currentStyle);
    }, interval);
  }

  pause() {
    this.isPaused = true;
    if (this.autoTimer) clearInterval(this.autoTimer);
  }

  resume() {
    this.isPaused = false;
    this.setAutoIntensity(this.intensity);
  }

  togglePauseResume() {
    if (this.isPaused) {
      this.resume();
      return true; // resumed
    } else {
      this.pause();
      return false; // paused
    }
  }

  // --- 7 DISTINCT FIREWORK STYLES ---

  launchRandom() {
    const x = window.innerWidth * (0.2 + Math.random() * 0.6);
    const y = window.innerHeight * (0.15 + Math.random() * 0.45);
    const styles = ["traditional", "golden", "heart", "star", "circular", "multistage", "grand"];
    const style = styles[Math.floor(Math.random() * styles.length)];
    this.launchAt(x, y, style);
  }

  launchAt(x, y, styleName = null) {
    if (this.isPaused) return;
    const style = styleName && styleName !== "random" ? styleName : this.getRandomStyleName();

    if (window.soundEngine) {
      window.soundEngine.playLaunchSound();
      setTimeout(() => {
        window.soundEngine.playExplosion(style === "grand" ? "grand" : style === "golden" ? "golden" : "normal");
      }, 250);
    }

    switch (style) {
      case "golden":
        this.burstGolden(x, y);
        break;
      case "heart":
        this.burstHeart(x, y);
        break;
      case "star":
        this.burstStar(x, y);
        break;
      case "circular":
        this.burstCircular(x, y);
        break;
      case "multistage":
        this.burstMultiStage(x, y);
        break;
      case "grand":
        this.burstGrandFinale(x, y);
        break;
      case "traditional":
      default:
        this.burstTraditional(x, y);
        break;
    }

    // Add trailing canvas physics particles
    this.createCanvasTrails(x, y, style);
  }

  getRandomStyleName() {
    const styles = ["traditional", "golden", "heart", "star", "circular", "multistage"];
    return styles[Math.floor(Math.random() * styles.length)];
  }

  // 1. Traditional Colorful Burst
  burstTraditional(x, y) {
    if (!window.mojs) return;
    const colors = this.palettes.traditional;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const color2 = colors[Math.floor(Math.random() * colors.length)];

    const burst = new mojs.Burst({
      left: 0, top: 0,
      x: x, y: y,
      radius: { 10: 160 },
      count: 22,
      children: {
        shape: "circle",
        radius: { 5: 0 },
        fill: [color, color2, "#ffffff"],
        duration: 900,
        easing: "cubic.out"
      },
      onComplete: () => this.cleanupMo(burst)
    }).play();
    this.activeMoBursts.push(burst);
  }

  // 2. Golden Cascades
  burstGolden(x, y) {
    if (!window.mojs) return;
    const goldBurst = new mojs.Burst({
      left: 0, top: 0,
      x: x, y: y,
      radius: { 20: 180 },
      count: 26,
      children: {
        shape: "circle",
        radius: { 6: 0.5 },
        fill: ["#ffe066", "#ffd700", "#ffffff"],
        delay: "rand(0, 200)",
        duration: 1200,
        easing: "cubic.out"
      },
      onComplete: () => this.cleanupMo(goldBurst)
    }).play();
    this.activeMoBursts.push(goldBurst);
  }

  // 3. Heart-Shaped Fireworks
  burstHeart(x, y) {
    if (!window.mojs) return;
    const heart = new mojs.Shape({
      left: 0, top: 0,
      x: x, y: y,
      shape: "customHeart",
      radius: { 10: 75 },
      fill: "none",
      stroke: "#ff1744",
      strokeWidth: { 12: 0 },
      duration: 1000,
      easing: "cubic.out",
      onComplete: () => this.cleanupMo(heart)
    }).play();

    const particles = new mojs.Burst({
      left: 0, top: 0,
      x: x, y: y,
      radius: { 15: 110 },
      count: 16,
      children: {
        shape: "circle",
        fill: ["#ff4081", "#ffffff", "#f50057"],
        radius: { 5: 0 },
        duration: 800
      },
      onComplete: () => this.cleanupMo(particles)
    }).play();

    this.activeMoBursts.push(heart, particles);
  }

  // 4. Star-Shaped Fireworks
  burstStar(x, y) {
    if (!window.mojs) return;
    const starBurst = new mojs.Burst({
      left: 0, top: 0,
      x: x, y: y,
      radius: { 15: 170 },
      count: 14,
      children: {
        shape: "polygon",
        points: 5,
        radius: { 12: 2 },
        angle: { 0: 360 },
        fill: ["#00e5ff", "#ffea00", "#ffffff"],
        duration: 1000,
        easing: "cubic.out"
      },
      onComplete: () => this.cleanupMo(starBurst)
    }).play();
    this.activeMoBursts.push(starBurst);
  }

  // 5. Circular Particle Explosions
  burstCircular(x, y) {
    if (!window.mojs) return;
    const ring = new mojs.Shape({
      left: 0, top: 0,
      x: x, y: y,
      shape: "circle",
      fill: "none",
      stroke: "#00f0ff",
      strokeWidth: { 18: 0 },
      radius: { 10: 140 },
      duration: 850,
      easing: "cubic.out",
      onComplete: () => this.cleanupMo(ring)
    }).play();

    const burst = new mojs.Burst({
      left: 0, top: 0,
      x: x, y: y,
      radius: { 30: 150 },
      count: 30,
      children: {
        shape: "circle",
        radius: { 4: 0 },
        fill: ["#00f0ff", "#a000ff", "#ffffff"],
        duration: 800
      },
      onComplete: () => this.cleanupMo(burst)
    }).play();

    this.activeMoBursts.push(ring, burst);
  }

  // 6. Multi-stage Fireworks
  burstMultiStage(x, y) {
    this.burstTraditional(x, y);
    setTimeout(() => {
      this.burstGolden(x - 45, y - 40);
    }, 280);
    setTimeout(() => {
      this.burstCircular(x + 45, y - 30);
    }, 550);
  }

  // 7. Grand Finale Fireworks
  burstGrandFinale(centerX = null, centerY = null) {
    const cx = centerX || window.innerWidth / 2;
    const cy = centerY || window.innerHeight * 0.35;

    // Launch multiple bursts in sequence
    const offsets = [
      { dx: 0, dy: 0, style: "golden" },
      { dx: -140, dy: 40, style: "traditional" },
      { dx: 140, dy: 30, style: "star" },
      { dx: -240, dy: -30, style: "heart" },
      { dx: 240, dy: -40, style: "circular" },
      { dx: 0, dy: -80, style: "golden" }
    ];

    offsets.forEach((item, index) => {
      setTimeout(() => {
        this.launchAt(cx + item.dx, cy + item.dy, item.style);
      }, index * 260);
    });

    if (window.effectsEngine) {
      window.effectsEngine.triggerConfetti(3500);
    }
  }

  // Canvas trailing physics for sparkling debris
  createCanvasTrails(x, y, style) {
    if (this.particles.length > this.maxParticles) return;
    const count = style === "grand" ? 45 : 24;
    const colorList = this.palettes[style] || this.palettes.traditional;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 5.5;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.08 + Math.random() * 0.06,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.018,
        color: colorList[Math.floor(Math.random() * colorList.length)],
        size: 2 + Math.random() * 3
      });
    }
  }

  cleanupMo(instance) {
    const idx = this.activeMoBursts.indexOf(instance);
    if (idx !== -1) {
      this.activeMoBursts.splice(idx, 1);
    }
  }

  startLoop() {
    const loop = () => {
      this.animFrameId = requestAnimationFrame(loop);
      if (this.isPaused || !this.ctx) return;

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        this.ctx.save();
        this.ctx.globalAlpha = p.alpha;
        this.ctx.fillStyle = p.color;
        this.ctx.shadowBlur = 6;
        this.ctx.shadowColor = p.color;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
      }
    };
    loop();
  }
}

window.fireworksEngine = new FireworksEngine();

