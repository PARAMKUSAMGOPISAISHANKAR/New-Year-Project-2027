/**
 * NEW YEAR 2027 — MAIN APPLICATION CONTROLLER
 * Coordinates UI, 3D iOS Glassmorphism Control Panel, Toast Notifications,
 * Navigation, Fullscreen, and System Initializations.
 */

// Toast notification helper
window.showToast = function (message, duration = 3000) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast-pill";
  toast.innerHTML = `<span class="toast-dot"></span><span class="toast-text">${message}</span>`;
  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => toast.classList.add("show"));

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, duration);
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Sub-engines
  if (window.effectsEngine) window.effectsEngine.init();
  if (window.fireworksEngine) window.fireworksEngine.init();
  if (window.countdownEngine) window.countdownEngine.init();
  if (window.themesManager) window.themesManager.init();
  if (window.greetingEngine) window.greetingEngine.init();
  if (window.resolutionsManager) window.resolutionsManager.init();
  if (window.memoriesGallery) window.memoriesGallery.init();

  // 2. Setup Loading Screen dismissal
  const loader = document.getElementById("app-loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("fade-out");
      setTimeout(() => loader.style.display = "none", 600);
    }, 700);
  }

  // 3. Navigation & Mobile Menu
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      mobileToggle.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.classList.remove("active");
      });
    });
  }

  // Active section scroll spy
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");
      const navItem = document.querySelector(`.nav-link[href*="${sectionId}"]`);
      if (navItem) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navItem.classList.add("active");
        } else {
          navItem.classList.remove("active");
        }
      }
    });

    // Back to top button
    const backToTop = document.getElementById("back-to-top-btn");
    if (backToTop) {
      if (window.pageYOffset > 400) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }
  });

  const backToTopBtn = document.getElementById("back-to-top-btn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 4. CONTROL PANEL ACTIONS
  // Launch Fireworks Button
  const btnLaunchFw = document.getElementById("cp-btn-launch");
  if (btnLaunchFw) {
    btnLaunchFw.addEventListener("click", () => {
      if (window.fireworksEngine) {
        window.fireworksEngine.launchRandom();
        window.showToast("🚀 Firework Launched!");
      }
    });
  }

  // Dedicated Style Buttons in Fireworks Showroom
  document.querySelectorAll("[data-firework-style]").forEach(btn => {
    btn.addEventListener("click", () => {
      const style = btn.getAttribute("data-firework-style");
      if (window.fireworksEngine) {
        const x = window.innerWidth * (0.25 + Math.random() * 0.5);
        const y = window.innerHeight * (0.2 + Math.random() * 0.35);
        window.fireworksEngine.launchAt(x, y, style);
        window.showToast(`✨ Launched: ${style.toUpperCase()} Firework!`);
      }
    });
  });

  // Pause / Resume Fireworks
  const btnPauseResume = document.getElementById("cp-btn-pause-resume");
  if (btnPauseResume) {
    btnPauseResume.addEventListener("click", () => {
      if (window.fireworksEngine) {
        const isRunning = window.fireworksEngine.togglePauseResume();
        btnPauseResume.innerHTML = isRunning 
          ? `<span class="btn-icon">⏸️</span> Pause Fireworks`
          : `<span class="btn-icon">▶️</span> Resume Fireworks`;
        window.showToast(isRunning ? "Fireworks resumed." : "Fireworks paused.");
      }
    });
  }

  // Intensity Switcher
  const intensitySelect = document.getElementById("fireworks-intensity-select");
  if (intensitySelect) {
    intensitySelect.addEventListener("change", (e) => {
      if (window.fireworksEngine) {
        window.fireworksEngine.setIntensity(e.target.value);
        window.showToast(`Fireworks intensity set to: ${e.target.value.toUpperCase()}`);
      }
    });
  }

  // Grand Finale Button
  const btnGrandFinale = document.getElementById("cp-btn-grand-finale");
  if (btnGrandFinale) {
    btnGrandFinale.addEventListener("click", () => {
      if (window.fireworksEngine) {
        window.fireworksEngine.burstGrandFinale();
        window.showToast("🎆 Grand Finale Fireworks Spectacle!");
      }
    });
  }

  // Toggle Stars
  const btnToggleStars = document.getElementById("cp-btn-toggle-stars");
  if (btnToggleStars) {
    btnToggleStars.addEventListener("click", () => {
      if (window.effectsEngine) {
        const active = window.effectsEngine.toggleStars();
        btnToggleStars.classList.toggle("btn-active", active);
        window.showToast(active ? "✨ Night stars visible" : "Stars hidden");
      }
    });
  }

  // Toggle Background Effects (Particles, Stardust)
  const btnToggleEffects = document.getElementById("cp-btn-toggle-effects");
  if (btnToggleEffects) {
    btnToggleEffects.addEventListener("click", () => {
      if (window.effectsEngine) {
        const active = window.effectsEngine.toggleEffects();
        btnToggleEffects.classList.toggle("btn-active", active);
        window.showToast(active ? "🌟 Background particles active" : "Background particles off");
      }
    });
  }

  // Audio / Music Controls
  const btnMusicToggle = document.getElementById("cp-btn-music-toggle");
  const musicVolumeSlider = document.getElementById("cp-music-volume");
  const musicStatusBadge = document.getElementById("music-status-badge");
  const btnMuteSound = document.getElementById("cp-btn-mute-sound");

  if (btnMusicToggle) {
    btnMusicToggle.addEventListener("click", () => {
      if (window.soundEngine) {
        const isPlaying = window.soundEngine.toggleMusic();
        btnMusicToggle.innerHTML = isPlaying 
          ? `<span class="btn-icon">🎵</span> Stop Music`
          : `<span class="btn-icon">🎶</span> Play Music`;
        if (musicStatusBadge) {
          musicStatusBadge.textContent = isPlaying ? "Playing Chimes & Chords" : "Muted / Stopped";
          musicStatusBadge.classList.toggle("playing", isPlaying);
        }
        window.showToast(isPlaying ? "🎶 Festive celebration music started!" : "Music stopped.");
      }
    });
  }

  if (musicVolumeSlider) {
    musicVolumeSlider.addEventListener("input", (e) => {
      if (window.soundEngine) {
        window.soundEngine.setVolume(e.target.value);
      }
    });
  }

  if (btnMuteSound) {
    btnMuteSound.addEventListener("click", () => {
      if (window.soundEngine) {
        const isMuted = window.soundEngine.toggleMute();
        btnMuteSound.innerHTML = isMuted 
          ? `<span class="btn-icon">🔇</span> Unmute Sound`
          : `<span class="btn-icon">🔊</span> Mute All SFX`;
        window.showToast(isMuted ? "Audio muted." : "Audio unmuted.");
      }
    });
  }

  // Change Theme Button (Cycle)
  const btnChangeTheme = document.getElementById("cp-btn-change-theme");
  if (btnChangeTheme) {
    btnChangeTheme.addEventListener("click", () => {
      if (window.themesManager) {
        window.themesManager.cycleNextTheme();
      }
    });
  }

  // Enter Fullscreen
  const btnFullscreen = document.getElementById("cp-btn-fullscreen");
  if (btnFullscreen) {
    btnFullscreen.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
          window.showToast("Fullscreen error: " + err.message);
        });
        btnFullscreen.innerHTML = `<span class="btn-icon">🔲</span> Exit Fullscreen`;
        window.showToast("Entered Fullscreen Celebration Mode!");
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
          btnFullscreen.innerHTML = `<span class="btn-icon">⛶</span> Fullscreen Mode`;
        }
      }
    });
  }

  // Restart Celebration
  const btnRestart = document.getElementById("cp-btn-restart");
  if (btnRestart) {
    btnRestart.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.fireworksEngine) {
        window.fireworksEngine.burstGrandFinale();
      }
      if (window.effectsEngine) {
        window.effectsEngine.triggerConfetti(5000);
      }
      if (window.countdownEngine) {
        window.countdownEngine.playYearMorphAnimation();
      }
      window.showToast("🔄 Celebration Recharged & Relaunched!");
    });
  }

  // 5. GLOBAL KEYBOARD SHORTCUTS
  window.addEventListener("keydown", (e) => {
    // Ignore keyboard shortcuts when typing in inputs/textareas
    if (e.target.matches("input, textarea, select")) return;

    if (e.code === "Space") {
      e.preventDefault();
      if (window.fireworksEngine) {
        window.fireworksEngine.launchRandom();
        window.showToast("🚀 Spacebar Pyrotechnic Burst!");
      }
    } else if (e.key >= "1" && e.key <= "7") {
      const styles = ["traditional", "golden", "heart", "star", "circular", "multistage", "grand"];
      const style = styles[parseInt(e.key, 10) - 1];
      if (window.fireworksEngine && style) {
        const x = window.innerWidth * (0.2 + Math.random() * 0.6);
        const y = window.innerHeight * (0.15 + Math.random() * 0.45);
        window.fireworksEngine.launchAt(x, y, style);
        window.showToast(`✨ Shortcut Key [${e.key}]: ${style.toUpperCase()}`);
      }
    } else if (e.code === "KeyM") {
      if (window.soundEngine) {
        const isPlaying = window.soundEngine.toggleMusic();
        window.showToast(isPlaying ? "🎶 Music Started [M]" : "Music Stopped [M]");
      }
    } else if (e.code === "KeyT") {
      if (window.themesManager) {
        window.themesManager.cycleNextTheme();
      }
    } else if (e.code === "KeyC") {
      if (window.effectsEngine) {
        window.effectsEngine.triggerConfetti(3500);
        window.showToast("🎊 Confetti Cannon Triggered! [C]");
      }
    } else if (e.code === "KeyF") {
      if (btnFullscreen) btnFullscreen.click();
    } else if (e.key === "?" || e.code === "Slash" || e.code === "KeyH") {
      const modal = document.getElementById("shortcuts-modal");
      if (modal) modal.classList.toggle("active");
    } else if (e.key === "Escape") {
      const modal = document.getElementById("shortcuts-modal");
      if (modal && modal.classList.contains("active")) {
        modal.classList.remove("active");
      }
    }
  });

  // 6. SHORTCUTS MODAL BUTTON
  const shortcutsBtn = document.getElementById("shortcuts-floating-btn");
  const shortcutsClose = document.getElementById("shortcuts-close-btn");
  const shortcutsModal = document.getElementById("shortcuts-modal");

  if (shortcutsBtn && shortcutsModal) {
    shortcutsBtn.addEventListener("click", () => {
      shortcutsModal.classList.add("active");
    });
  }

  if (shortcutsClose && shortcutsModal) {
    shortcutsClose.addEventListener("click", () => {
      shortcutsModal.classList.remove("active");
    });
  }

  if (shortcutsModal) {
    shortcutsModal.addEventListener("click", (e) => {
      if (e.target === shortcutsModal) {
        shortcutsModal.classList.remove("active");
      }
    });
  }

  // 7. 3D iOS GLASS CARD TILT (DESKTOP)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".glass-card").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateX = -(y / (rect.height / 2)) * 3;
        const rotateY = (x / (rect.width / 2)) * 3;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    });
  }
});

