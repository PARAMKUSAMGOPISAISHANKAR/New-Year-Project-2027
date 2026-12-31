/**
 * NEW YEAR 2027 — RESOLUTIONS & DREAMS MANAGER
 * "MY DREAMS FOR 2027"
 * Add, edit, check/complete, delete, progress tracking, and localStorage persistence.
 */

class ResolutionsManager {
  constructor() {
    this.storageKey = "ny2027_resolutions";
    this.resolutions = [];
    this.listContainer = null;
    this.inputField = null;
    this.categorySelect = null;
    this.progressBar = null;
    this.progressText = null;
    this.statsBadge = null;

    this.defaultGoals = [
      { id: "def-1", text: "Master cutting-edge AI & advanced Web technologies in 2027", category: "Career", completed: false },
      { id: "def-2", text: "Launch 3 standout digital projects & open-source solutions", category: "Projects", completed: true },
      { id: "def-3", text: "Maintain optimal physical fitness, daily meditation & mindfulness", category: "Health", completed: false },
      { id: "def-4", text: "Explore 2 breathtaking international travel destinations", category: "Travel", completed: false },
      { id: "def-5", text: "Read 24 transformative books on leadership & creativity", category: "Personal", completed: false }
    ];
  }

  init() {
    this.listContainer = document.getElementById("resolutions-list");
    this.inputField = document.getElementById("resolution-input");
    this.categorySelect = document.getElementById("resolution-category");
    this.progressBar = document.getElementById("resolutions-progress-bar");
    this.progressText = document.getElementById("resolutions-progress-text");
    this.statsBadge = document.getElementById("resolutions-badge");
    this.activeFilter = "All";

    const filterTabs = document.querySelectorAll(".filter-tab");
    filterTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        filterTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        this.activeFilter = tab.getAttribute("data-filter") || "All";
        this.render();
      });
    });

    const form = document.getElementById("resolution-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        this.addResolution();
      });
    }

    this.load();
    this.render();
  }

  load() {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        this.resolutions = JSON.parse(data);
      } else {
        this.resolutions = [...this.defaultGoals];
        this.save();
      }
    } catch (e) {
      this.resolutions = [...this.defaultGoals];
    }
  }

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.resolutions));
    } catch (e) {
      console.warn("Could not save to localStorage", e);
    }
    this.updateProgress();
  }

  addResolution() {
    if (!this.inputField) return;
    const text = this.inputField.value.trim();
    if (!text) return;

    const category = this.categorySelect ? this.categorySelect.value : "Personal";
    const newGoal = {
      id: "res_" + Date.now(),
      text: text,
      category: category,
      completed: false,
      createdAt: new Date().toLocaleDateString()
    };

    this.resolutions.unshift(newGoal);
    this.save();
    this.render();

    this.inputField.value = "";
    if (window.showToast) {
      window.showToast("🎯 New 2027 resolution added!");
    }
  }

  toggleComplete(id) {
    const item = this.resolutions.find(r => r.id === id);
    if (!item) return;

    item.completed = !item.completed;
    this.save();
    this.render();

    if (item.completed) {
      if (window.showToast) {
        window.showToast("🎉 Goal completed! You are conquering 2027!");
      }
      if (window.soundEngine) {
        window.soundEngine.playChime(880);
      }
      if (window.effectsEngine) {
        window.effectsEngine.triggerConfetti(1500);
      }
    }
  }

  editResolution(id) {
    const item = this.resolutions.find(r => r.id === id);
    if (!item) return;

    const newText = prompt("Edit your 2027 Dream / Resolution:", item.text);
    if (newText !== null && newText.trim() !== "") {
      item.text = newText.trim();
      this.save();
      this.render();
      if (window.showToast) {
        window.showToast("✏️ Resolution updated!");
      }
    }
  }

  deleteResolution(id) {
    if (!confirm("Remove this 2027 resolution?")) return;
    this.resolutions = this.resolutions.filter(r => r.id !== id);
    this.save();
    this.render();
    if (window.showToast) {
      window.showToast("🗑️ Resolution removed.");
    }
  }

  updateProgress() {
    if (!this.progressBar || !this.progressText) return;
    const total = this.resolutions.length;
    const completed = this.resolutions.filter(r => r.completed).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    this.progressBar.style.width = `${percentage}%`;
    this.progressText.textContent = `${completed} of ${total} Goals Achieved (${percentage}%)`;

    if (this.statsBadge) {
      this.statsBadge.textContent = `${percentage}% Conquered`;
    }
  }

  render() {
    if (!this.listContainer) return;
    this.listContainer.innerHTML = "";

    const itemsToDisplay = this.activeFilter === "All"
      ? this.resolutions
      : this.resolutions.filter(r => r.category === this.activeFilter);

    if (itemsToDisplay.length === 0) {
      this.listContainer.innerHTML = `
        <div class="empty-state glass-subcard">
          <span class="empty-icon">🌟</span>
          <p>No ${this.activeFilter === "All" ? "" : this.activeFilter + " "}goals yet! Add your inspiring dreams above.</p>
        </div>
      `;
      this.updateProgress();
      return;
    }

    itemsToDisplay.forEach(item => {
      const card = document.createElement("div");
      card.className = `resolution-item glass-subcard ${item.completed ? "is-completed" : ""}`;
      card.setAttribute("data-id", item.id);

      const categoryColors = {
        Career: "badge-career",
        Projects: "badge-projects",
        Health: "badge-health",
        Travel: "badge-travel",
        Personal: "badge-personal"
      };

      card.innerHTML = `
        <div class="resolution-checkbox-wrap">
          <button type="button" class="res-checkbox" aria-label="Toggle completed" title="${item.completed ? 'Mark incomplete' : 'Mark completed'}">
            ${item.completed ? '✓' : ''}
          </button>
        </div>
        <div class="resolution-content">
          <div class="resolution-badges">
            <span class="res-category-badge ${categoryColors[item.category] || 'badge-personal'}">${item.category || 'General'}</span>
          </div>
          <p class="resolution-text">${this.escapeHTML(item.text)}</p>
        </div>
        <div class="resolution-actions">
          <button type="button" class="res-btn-action res-btn-edit" title="Edit goal" aria-label="Edit">
            ✏️
          </button>
          <button type="button" class="res-btn-action res-btn-delete" title="Delete goal" aria-label="Delete">
            🗑️
          </button>
        </div>
      `;

      // Event listeners
      card.querySelector(".res-checkbox").addEventListener("click", () => this.toggleComplete(item.id));
      card.querySelector(".res-btn-edit").addEventListener("click", () => this.editResolution(item.id));
      card.querySelector(".res-btn-delete").addEventListener("click", () => this.deleteResolution(item.id));

      this.listContainer.appendChild(card);
    });

    this.updateProgress();
  }

  escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
}

window.resolutionsManager = new ResolutionsManager();

