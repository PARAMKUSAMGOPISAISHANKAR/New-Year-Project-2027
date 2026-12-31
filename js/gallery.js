/**
 * NEW YEAR 2027 — MEMORIES AND MOMENTS GALLERY
 * Upload personal celebration images, browser-local handling,
 * responsive gallery grid, lightbox modal, hover animations, remove option.
 */

class MemoriesGallery {
  constructor() {
    this.storageKey = "ny2027_memories";
    this.memories = [];
    this.fileInput = null;
    this.dropZone = null;
    this.galleryGrid = null;
    this.lightbox = null;
    this.lightboxImg = null;
    this.lightboxCaption = null;
    this.activeMemoryId = null;

    // Preset festive holiday memories as SVG Data URIs
    this.presets = [
      {
        id: "mem_preset_1",
        src: this.generateFestiveSVG("Midnight Fireworks Gala", "#ff007f", "#ffe066"),
        caption: "Midnight Fireworks & Sparkling Lights",
        date: "Dec 31, 2026"
      },
      {
        id: "mem_preset_2",
        src: this.generateFestiveSVG("Celebration Toast & Cheers", "#00f0ff", "#7928ca"),
        caption: "Family & Friends Festive Toast",
        date: "Jan 1, 2027"
      },
      {
        id: "mem_preset_3",
        src: this.generateFestiveSVG("Golden Hour Memories", "#f39c12", "#e74c3c"),
        caption: "Golden Hopes for a Prosperous Year",
        date: "Jan 1, 2027"
      }
    ];
  }

  generateFestiveSVG(title, col1, col2) {
    const safeId = `g_${title.replace(/[^a-zA-Z0-9]/g, '')}`;
    const safeTitle = title
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="${safeId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${col1}" />
          <stop offset="100%" stop-color="${col2}" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" rx="20" fill="#0d0722" />
      <circle cx="300" cy="200" r="160" fill="url(#${safeId})" opacity="0.35" filter="blur(30px)" />
      <circle cx="150" cy="120" r="6" fill="#fff" opacity="0.9" />
      <circle cx="450" cy="110" r="8" fill="#ffe066" opacity="0.9" />
      <circle cx="480" cy="280" r="5" fill="#00f0ff" opacity="0.8" />
      <circle cx="120" cy="290" r="7" fill="#ff77a9" opacity="0.8" />
      <path d="M300,90 L310,135 L355,145 L310,155 L300,200 L290,155 L245,145 L290,135 Z" fill="#ffe066" />
      <text x="300" y="270" fill="#ffffff" font-family="'Caveat', cursive, sans-serif" font-size="34" font-weight="bold" text-anchor="middle">${safeTitle}</text>
      <text x="300" y="315" fill="#fdbca3" font-family="sans-serif" font-size="16" letter-spacing="3" text-anchor="middle">NEW YEAR 2027 MOMENTS</text>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  init() {
    this.fileInput = document.getElementById("memory-file-input");
    this.dropZone = document.getElementById("memory-drop-zone");
    this.galleryGrid = document.getElementById("memories-gallery-grid");

    this.lightbox = document.getElementById("memory-lightbox");
    this.lightboxImg = document.getElementById("lightbox-img");
    this.lightboxCaption = document.getElementById("lightbox-caption");

    if (this.dropZone) {
      this.dropZone.addEventListener("click", () => {
        if (this.fileInput) this.fileInput.click();
      });

      this.dropZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        this.dropZone.classList.add("drag-hover");
      });

      this.dropZone.addEventListener("dragleave", () => {
        this.dropZone.classList.remove("drag-hover");
      });

      this.dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        this.dropZone.classList.remove("drag-hover");
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          this.handleFiles(e.dataTransfer.files);
        }
      });
    }

    if (this.fileInput) {
      this.fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files.length > 0) {
          this.handleFiles(e.target.files);
        }
      });
    }

    // Lightbox modal controls
    const closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.addEventListener("click", () => this.closeLightbox());
    if (this.lightbox) {
      this.lightbox.addEventListener("click", (e) => {
        if (e.target === this.lightbox) this.closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.lightbox && this.lightbox.classList.contains("active")) {
        this.closeLightbox();
      }
    });

    const deleteBtn = document.getElementById("lightbox-delete-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", () => {
        if (this.activeMemoryId) {
          this.deleteMemory(this.activeMemoryId);
          this.closeLightbox();
        }
      });
    }

    const downloadBtn = document.getElementById("lightbox-download-btn");
    if (downloadBtn) {
      downloadBtn.addEventListener("click", () => {
        if (this.activeMemoryId) {
          const item = this.memories.find(m => m.id === this.activeMemoryId);
          if (item) {
            const link = document.createElement("a");
            link.download = `${(item.caption || "2027_Celebration_Memory").replace(/\s+/g, "_")}.png`;
            link.href = item.src;
            link.click();
            if (window.showToast) window.showToast("📥 Memory photo downloaded!");
          }
        }
      });
    }

    this.load();
    this.render();
  }

  load() {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        this.memories = JSON.parse(data);
        // Refresh any cached preset SVG that had unescaped XML characters
        let updated = false;
        this.memories = this.memories.map(mem => {
          const preset = this.presets.find(p => p.id === mem.id);
          if (preset && mem.src !== preset.src) {
            updated = true;
            return { ...mem, src: preset.src };
          }
          return mem;
        });
        if (updated) this.save();
      } else {
        this.memories = [...this.presets];
        this.save();
      }
    } catch (e) {
      this.memories = [...this.presets];
    }
  }

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.memories));
    } catch (e) {
      console.warn("Storage quota reached for images or localStorage disabled", e);
    }
  }

  handleFiles(fileList) {
    Array.from(fileList).forEach(file => {
      if (!file.type.startsWith("image/")) {
        if (window.showToast) window.showToast("Please upload image files only.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const item = {
          id: "mem_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
          src: e.target.result,
          caption: file.name.replace(/\.[^/.]+$/, ""),
          date: new Date().toLocaleDateString()
        };
        this.memories.unshift(item);
        this.save();
        this.render();
        if (window.showToast) {
          window.showToast("📸 Memory photo added to 2027 Gallery!");
        }
      };
      reader.readAsDataURL(file);
    });
  }

  openLightbox(id) {
    const item = this.memories.find(m => m.id === id);
    if (!item) return;
    this.activeMemoryId = id;
    this.lightboxImg.src = item.src;
    this.lightboxCaption.textContent = `${item.caption} (${item.date || '2027'})`;
    this.lightbox.classList.add("active");
  }

  closeLightbox() {
    if (this.lightbox) {
      this.lightbox.classList.remove("active");
      this.activeMemoryId = null;
    }
  }

  deleteMemory(id) {
    this.memories = this.memories.filter(m => m.id !== id);
    this.save();
    this.render();
    if (window.showToast) {
      window.showToast("🗑️ Photo removed from gallery.");
    }
  }

  render() {
    if (!this.galleryGrid) return;
    this.galleryGrid.innerHTML = "";

    if (this.memories.length === 0) {
      this.galleryGrid.innerHTML = `
        <div class="empty-state glass-subcard full-width">
          <span class="empty-icon">📷</span>
          <p>No celebration photos yet! Drag & drop or upload your favorite moments above.</p>
        </div>
      `;
      return;
    }

    this.memories.forEach(item => {
      const card = document.createElement("div");
      card.className = "gallery-item-card glass-subcard";
      card.innerHTML = `
        <div class="gallery-img-wrapper">
          <img src="${item.src}" alt="${this.escapeHTML(item.caption)}" loading="lazy" />
          <div class="gallery-overlay">
            <span class="gallery-zoom-icon">🔍 View Fullscreen</span>
          </div>
        </div>
        <div class="gallery-caption-row">
          <span class="gallery-caption-text">${this.escapeHTML(item.caption)}</span>
          <button type="button" class="gallery-remove-btn" title="Delete photo" aria-label="Delete photo">✕</button>
        </div>
      `;

      card.querySelector(".gallery-img-wrapper").addEventListener("click", () => {
        this.openLightbox(item.id);
      });

      card.querySelector(".gallery-remove-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        if (confirm("Remove this photo from your gallery?")) {
          this.deleteMemory(item.id);
        }
      });

      this.galleryGrid.appendChild(card);
    });
  }

  escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
}

window.memoriesGallery = new MemoriesGallery();

