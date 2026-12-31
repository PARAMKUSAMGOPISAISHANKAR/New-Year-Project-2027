/**
 * NEW YEAR 2027 — PERSONALIZED GREETINGS ENGINE
 * Dynamic Greeting Card Generator, Preview, Copy to Clipboard, and Web Share API.
 */

class GreetingEngine {
  constructor() {
    this.senderInput = null;
    this.recipientInput = null;
    this.messageInput = null;
    this.cardTitle = null;
    this.cardRecipient = null;
    this.cardMessage = null;
    this.cardSender = null;
    this.cardContainer = null;
    this.presetSelect = null;

    this.presets = [
      "May this year bring happiness, health, great adventures, and endless opportunities!",
      "Wishing you 365 days of joy, prosperity, and laughter. Cheers to an incredible 2027!",
      "Here's to new beginnings, dreams fulfilled, and wonderful memories together in 2027!",
      "May all your hard work turn into massive success and your aspirations take flight in 2027!",
      "Peace, love, and fireworks! Let's make 2027 our best and brightest chapter yet!"
    ];
  }

  init() {
    this.senderInput = document.getElementById("greet-sender");
    this.recipientInput = document.getElementById("greet-recipient");
    this.messageInput = document.getElementById("greet-message");
    this.presetSelect = document.getElementById("greet-preset-select");

    this.cardContainer = document.getElementById("generated-greeting-card");
    this.cardTitle = document.getElementById("card-display-title");
    this.cardRecipient = document.getElementById("card-display-recipient");
    this.cardMessage = document.getElementById("card-display-message");
    this.cardSender = document.getElementById("card-display-sender");

    // Populate presets
    if (this.presetSelect) {
      this.presetSelect.innerHTML = '<option value="">-- Choose an inspiring wish or write your own --</option>' +
        this.presets.map((p, idx) => `<option value="${idx}">Wish #${idx + 1}: ${p.substring(0, 42)}...</option>`).join("");

      this.presetSelect.addEventListener("change", (e) => {
        const val = e.target.value;
        if (val !== "" && this.presets[val]) {
          this.messageInput.value = this.presets[val];
          this.generate();
        }
      });
    }

    // Buttons
    const btnGenerate = document.getElementById("btn-generate-greeting");
    const btnCopy = document.getElementById("btn-copy-greeting");
    const btnShare = document.getElementById("btn-share-greeting");
    const btnReset = document.getElementById("btn-reset-greeting");
    const btnDownload = document.getElementById("btn-download-greeting");

    if (btnGenerate) btnGenerate.addEventListener("click", () => this.generate(true));
    if (btnCopy) btnCopy.addEventListener("click", () => this.copyToClipboard());
    if (btnShare) btnShare.addEventListener("click", () => this.shareGreeting());
    if (btnReset) btnReset.addEventListener("click", () => this.resetGreeting());
    if (btnDownload) btnDownload.addEventListener("click", () => this.downloadCard());

    // Live sync on input
    [this.senderInput, this.recipientInput, this.messageInput].forEach(inp => {
      if (inp) {
        inp.addEventListener("input", () => this.generate(false));
      }
    });

    // Generate initial sample
    this.generate(false);
  }

  generate(withCelebration = false) {
    const sender = this.senderInput && this.senderInput.value.trim() ? this.senderInput.value.trim() : "A Friend";
    const recipient = this.recipientInput && this.recipientInput.value.trim() ? this.recipientInput.value.trim() : "";
    const msg = this.messageInput && this.messageInput.value.trim() 
      ? this.messageInput.value.trim() 
      : "May 2027 bring you radiant joy, abundant blessings, good health, and glorious achievements!";

    if (this.cardRecipient) {
      this.cardRecipient.textContent = recipient ? `Dear ${recipient},` : "Warmest 2027 Greetings!";
    }
    if (this.cardMessage) {
      this.cardMessage.textContent = msg;
    }
    if (this.cardSender) {
      this.cardSender.textContent = `— With love & best wishes, ${sender}`;
    }

    if (withCelebration) {
      if (this.cardContainer) {
        this.cardContainer.classList.add("card-pop");
        setTimeout(() => this.cardContainer.classList.remove("card-pop"), 600);
      }
      if (window.fireworksEngine) {
        const rect = this.cardContainer.getBoundingClientRect();
        window.fireworksEngine.launchAt(rect.left + rect.width / 2, rect.top + 60, "golden");
      }
      if (window.showToast) {
        window.showToast("✨ Personalized Greeting Card Created!");
      }
    }
  }

  getFormattedGreetingText() {
    const sender = this.senderInput && this.senderInput.value.trim() ? this.senderInput.value.trim() : "A Friend";
    const recipient = this.recipientInput && this.recipientInput.value.trim() ? this.recipientInput.value.trim() : "";
    const msg = this.messageInput && this.messageInput.value.trim() 
      ? this.messageInput.value.trim() 
      : "May 2027 bring you radiant joy, abundant blessings, good health, and glorious achievements!";

    let text = `🌟 HAPPY NEW YEAR 2027! 🌟\n\n`;
    if (recipient) text += `Dear ${recipient},\n`;
    text += `${msg}\n\n`;
    text += `— With love & best wishes, ${sender}\n`;
    text += `\nCelebrated at New Year 2027 Celebration Experience ✨`;
    return text;
  }

  async copyToClipboard() {
    const text = this.getFormattedGreetingText();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      if (window.showToast) {
        window.showToast("📋 Greeting copied to clipboard!");
      }
    } catch (err) {
      if (window.showToast) window.showToast("Could not copy greeting.");
    }
  }

  async shareGreeting() {
    const text = this.getFormattedGreetingText();
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Happy New Year 2027 Greeting",
          text: text,
          url: window.location.href
        });
        if (window.showToast) window.showToast("🎉 Shared successfully!");
      } catch (err) {
        // User cancelled or share dismissed
      }
    } else {
      this.copyToClipboard();
      if (window.showToast) {
        window.showToast("Device sharing not supported. Greeting copied to clipboard instead!");
      }
    }
  }

  resetGreeting() {
    if (this.senderInput) this.senderInput.value = "";
    if (this.recipientInput) this.recipientInput.value = "";
    if (this.messageInput) this.messageInput.value = "";
    if (this.presetSelect) this.presetSelect.value = "";
    this.generate(false);
    if (window.showToast) {
      window.showToast("Greeting form reset.");
    }
  }

  downloadCard() {
    const sender = this.senderInput && this.senderInput.value.trim() ? this.senderInput.value.trim() : "A Friend";
    const recipient = this.recipientInput && this.recipientInput.value.trim() ? this.recipientInput.value.trim() : "";
    const msg = this.messageInput && this.messageInput.value.trim() 
      ? this.messageInput.value.trim() 
      : "May 2027 bring you radiant joy, abundant blessings, good health, and glorious achievements!";

    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 700;
    const ctx = canvas.getContext("2d");

    // 1. Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bgGrad.addColorStop(0, "#0a0418");
    bgGrad.addColorStop(0.5, "#2a0845");
    bgGrad.addColorStop(1, "#591854");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Decorative Gold Border
    ctx.strokeStyle = "#ffd700";
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    ctx.strokeStyle = "rgba(255, 215, 0, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, canvas.width - 104, canvas.height - 104);

    // 3. Stardust sparkles
    for (let i = 0; i < 75; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "#ffd700" : "#ffffff";
      ctx.globalAlpha = 0.2 + Math.random() * 0.7;
      ctx.beginPath();
      ctx.arc(60 + Math.random() * (canvas.width - 120), 60 + Math.random() * (canvas.height - 120), 1 + Math.random() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1.0;

    // 4. Header
    ctx.fillStyle = "#ffd700";
    ctx.font = "bold 52px serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ HAPPY NEW YEAR 2027 ✨", canvas.width / 2, 130);

    // 5. Recipient
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 34px sans-serif";
    ctx.textAlign = "center";
    const recipientText = recipient ? `Dear ${recipient},` : "Warmest 2027 Greetings!";
    ctx.fillText(recipientText, canvas.width / 2, 215);

    // 6. Wrapped Message Text
    ctx.fillStyle = "#f3e8ff";
    ctx.font = "italic 26px sans-serif";
    ctx.textAlign = "center";
    
    // Simple line wrapper
    const words = msg.split(" ");
    let line = "";
    let y = 300;
    const maxWidth = 900;
    const lineHeight = 42;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line, canvas.width / 2, y);
        line = words[n] + " ";
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, canvas.width / 2, y);

    // 7. Sender
    ctx.fillStyle = "#ef1cec";
    ctx.font = "bold 28px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`— With love & best wishes, ${sender}`, canvas.width - 90, canvas.height - 100);

    // 8. Watermark badge
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.font = "16px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("🎆 New Year 2027 Celebration Experience", 90, canvas.height - 100);

    // 9. Download trigger
    try {
      const link = document.createElement("a");
      link.download = `HappyNewYear2027_Greeting_${sender.replace(/\s+/g, '_')}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      if (window.showToast) {
        window.showToast("📥 Custom 2027 Greeting Card downloaded as PNG!");
      }
    } catch (e) {
      if (window.showToast) window.showToast("Could not download image.");
    }
  }
}

window.greetingEngine = new GreetingEngine();

