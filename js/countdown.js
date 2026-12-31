/**
 * NEW YEAR 2027 — COUNTDOWN & MIDNIGHT CELEBRATION ENGINE
 * Real-time countdown to Jan 1, 2027 00:00:00 (local timezone).
 * Includes smooth number transitions, 2026 -> 2027 morph animation,
 * and midnight grand celebration sequence.
 */

class CountdownEngine {
  constructor() {
    this.targetDate = new Date("January 1, 2027 00:00:00").getTime();
    this.timerInterval = null;
    this.isCelebrated = false;
    this.simulated = false;

    this.prevValues = {
      days: -1,
      hours: -1,
      minutes: -1,
      seconds: -1
    };
  }

  init() {
    this.daysEl = document.getElementById("cd-days");
    this.hoursEl = document.getElementById("cd-hours");
    this.minutesEl = document.getElementById("cd-minutes");
    this.secondsEl = document.getElementById("cd-seconds");
    this.bannerEl = document.getElementById("countdown-status-banner");
    this.celebrationCard = document.getElementById("midnight-celebration-card");

    this.update();
    this.timerInterval = setInterval(() => this.update(), 1000);

    // Event listener for "Test / Simulate Midnight" button
    const testBtn = document.getElementById("btn-simulate-midnight");
    if (testBtn) {
      testBtn.addEventListener("click", () => this.simulateMidnightCelebration());
    }
  }

  update() {
    if (this.simulated) return;

    const now = new Date().getTime();
    const distance = this.targetDate - now;

    if (distance <= 0) {
      // Midnight reached!
      this.displayZero();
      if (!this.isCelebrated) {
        this.triggerMidnightCelebration();
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    this.updateSegment(this.daysEl, days, "days");
    this.updateSegment(this.hoursEl, hours, "hours");
    this.updateSegment(this.minutesEl, minutes, "minutes");
    this.updateSegment(this.secondsEl, seconds, "seconds");
  }

  updateSegment(el, val, key) {
    if (!el) return;
    const formatted = val < 10 ? `0${val}` : `${val}`;
    if (this.prevValues[key] !== val) {
      this.prevValues[key] = val;
      el.classList.add("flip");
      el.textContent = formatted;
      setTimeout(() => el.classList.remove("flip"), 450);
    }
  }

  displayZero() {
    ["days", "hours", "minutes", "seconds"].forEach((k) => {
      const el = document.getElementById(`cd-${k}`);
      if (el) el.textContent = "00";
    });
  }

  simulateMidnightCelebration() {
    this.simulated = true;
    this.displayZero();
    this.triggerMidnightCelebration(true);
    if (window.showToast) {
      window.showToast("🎉 Midnight Celebration Activated! Welcome to 2027!");
    }
  }

  triggerMidnightCelebration(isManual = false) {
    this.isCelebrated = true;

    // 1. Show Midnight Celebration Overlay/Card
    if (this.celebrationCard) {
      this.celebrationCard.classList.add("active");
    }

    // 2. Execute 2026 -> 2027 morph transition
    this.playYearMorphAnimation();

    // 3. Trigger Grand Finale fireworks sequence
    if (window.fireworksEngine) {
      window.fireworksEngine.burstGrandFinale();
      setTimeout(() => window.fireworksEngine.burstGrandFinale(), 1800);
      setTimeout(() => window.fireworksEngine.burstGrandFinale(), 3600);
    }

    // 4. Trigger continuous confetti
    if (window.effectsEngine) {
      window.effectsEngine.triggerConfetti(9000);
    }

    // 5. Celebration Audio fanfare
    if (window.soundEngine && !window.soundEngine.isMuted) {
      window.soundEngine.playCelebrationFanfare();
    }
  }

  playYearMorphAnimation() {
    const morphContainer = document.getElementById("year-morph-container");
    const oldYear = document.getElementById("morph-old-year");
    const newYear = document.getElementById("morph-new-year");

    if (morphContainer && oldYear && newYear) {
      morphContainer.classList.add("morphing");
      oldYear.classList.add("fade-out-up");
      newYear.classList.add("glow-zoom-in");

      setTimeout(() => {
        morphContainer.classList.remove("morphing");
      }, 3500);
    }
  }
}

window.countdownEngine = new CountdownEngine();

