/**
 * NEW YEAR 2027 — THEMES & APPEARANCE ENGINE
 * 5 Celebration Themes: Royal Gold, Purple Galaxy, Neon Celebration, Midnight Sky, Golden Sunrise.
 * Dynamic live switching without page reload, localStorage persistence, and fireworks harmonization.
 */

class ThemesManager {
  constructor() {
    this.storageKey = "ny2027_theme";
    this.currentTheme = "theme-purple-galaxy"; // Default matches style1.css aesthetic
    this.themes = [
      { id: "theme-royal-gold", name: "Royal Gold", desc: "Black & luxurious gold, warm glows", defaultStyle: "golden" },
      { id: "theme-purple-galaxy", name: "Purple Galaxy", desc: "Deep cosmic purple, starry skies", defaultStyle: "traditional" },
      { id: "theme-neon", name: "Neon Celebration", desc: "Cyberpunk cyan, hot pink & neon pulses", defaultStyle: "star" },
      { id: "theme-midnight-sky", name: "Midnight Sky", desc: "Deep navy, moonlight & silhouetted mountains", defaultStyle: "circular" },
      { id: "theme-golden-sunrise", name: "Golden Sunrise", desc: "Warm dawn orange, golden horizons", defaultStyle: "golden" }
    ];
  }

  init() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved && this.themes.some(t => t.id === saved)) {
      this.currentTheme = saved;
    }
    this.applyTheme(this.currentTheme, false);

    // Populate theme picker in settings/control panel
    const selector = document.getElementById("theme-select");
    if (selector) {
      selector.innerHTML = this.themes
        .map(t => `<option value="${t.id}" ${t.id === this.currentTheme ? "selected" : ""}>${t.name} (${t.desc})</option>`)
        .join("");

      selector.addEventListener("change", (e) => {
        this.applyTheme(e.target.value, true);
      });
    }

    // Bind quick theme buttons if present
    document.querySelectorAll("[data-set-theme]").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetTheme = btn.getAttribute("data-set-theme");
        this.applyTheme(targetTheme, true);
      });
    });
  }

  applyTheme(themeId, notify = true) {
    this.themes.forEach(t => document.body.classList.remove(t.id));
    document.body.classList.add(themeId);
    this.currentTheme = themeId;
    localStorage.setItem(this.storageKey, themeId);

    // Harmonize fireworks style
    const themeObj = this.themes.find(t => t.id === themeId);
    if (themeObj && window.fireworksEngine) {
      window.fireworksEngine.currentStyle = themeObj.defaultStyle;
    }

    // Sync select dropdown if exists
    const selector = document.getElementById("theme-select");
    if (selector && selector.value !== themeId) {
      selector.value = themeId;
    }

    if (notify && window.showToast) {
      window.showToast(`🎨 Theme changed to: ${themeObj ? themeObj.name : themeId}`);
    }
  }

  cycleNextTheme() {
    const currentIndex = this.themes.findIndex(t => t.id === this.currentTheme);
    const nextIndex = (currentIndex + 1) % this.themes.length;
    this.applyTheme(this.themes[nextIndex].id, true);
  }
}

window.themesManager = new ThemesManager();

