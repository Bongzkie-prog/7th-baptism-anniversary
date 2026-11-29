    // Step 1: Allowed Names & Per-Person Customization
    const RECIPIENT_PROFILES = {
        "krystel joanna": {
        displayName: "Krystel Joanna",
    giftSubtitle: "Krystel Joanna, someone special deserves a little reminder today.",
    calloutLabel: "✦ A Special Note for Krystel Joanna ✦",
    calloutText: "Thank you for all your efforts and dedication in serving Jehovah. I know that balancing your school responsibilities while serving as a regular pioneer in our congregation isn't always easy. It takes a lot of time, energy, and commitment, but seeing you remain faithful and continue giving your best to Jehovah despite your busy schedule makes me genuinely happy and proud of you. I hope you always find the strength and joy to keep going. Never forget that Jehovah sees and deeply values all your efforts.",
    photoSrc: "kc-kj.jpg",
    photoCaption: "7 Years of Faith — Nov. 30, 2019 – 2026"
      },
    "karel cyra": {
        displayName: "Karel Cyra",
    giftSubtitle: "Karel Cyra, someone special deserves a little reminder today.",
    calloutLabel: "✦ A Special Note for Karel Cyra ✦",
    calloutText: "Thank you for all your efforts, sacrifices, and dedication to Jehovah. I know it may not always be easy, especially with all the challenges and struggles you face, but despite everything, you continue to remain faithful and committed to Him. I hope you always find joy in serving Jehovah, even during difficult times. Remember that He sees every effort you make, even those little things that others may not notice. Jehovah sees and appreciates everything you do for Him.",
    photoSrc: "kc-kj.jpg",
    photoCaption: "7 Years of Faith — Nov. 30, 2019 – 2026"
      }
    };

    // Step 2: Accepted 2019 Regional Convention Theme Answers
    const ACCEPTED_THEMES = [
    "ti ayat saan a pulos agpatingga",
    "love never fails",
    "ang pag-ibig ay hindi kailanman nabibigo"
    ];

    const nameScreen = document.getElementById("nameScreen");
    const nameForm = document.getElementById("nameForm");
    const nameInput = document.getElementById("nameInput");
    const nameError = document.getElementById("nameError");

    const themeScreen = document.getElementById("themeScreen");
    const themeGreeting = document.getElementById("themeGreeting");
    const lockForm = document.getElementById("lockForm");
    const passcodeInput = document.getElementById("passcodeInput");
    const lockError = document.getElementById("lockError");

    const fingerprintScreen = document.getElementById("fingerprintScreen");
    const fingerprintPrompt = document.getElementById("fingerprintPrompt");
    const fingerprintPad = document.getElementById("fingerprintPad");
    const fingerprintRingFill = document.getElementById("fingerprintRingFill");
    const fingerprintStatus = document.getElementById("fingerprintStatus");

    const unwrapButton = document.getElementById("unwrapButton");
    const giftBox = document.getElementById("giftBox");
    const giftScreen = document.getElementById("giftScreen");
    const giftSubtitle = document.getElementById("giftSubtitle");

    const letterScreen = document.getElementById("letterScreen");
    const recipientPill = document.getElementById("recipientPill");
    const photoWrapper = document.getElementById("photoWrapper");
    const letterPhoto = document.getElementById("letterPhoto");
    const photoCaption = document.getElementById("photoCaption");

    const verseToggle = document.getElementById("verseToggle");
    const verseBox = document.getElementById("verseBox");
    const saveKeepsakeBtn = document.getElementById("saveKeepsakeBtn");
    const replayGiftBtn = document.getElementById("replayGiftBtn");
    const burstLayer = document.getElementById("burstLayer");

    let activeProfile = null;
    let scanTimer = null;
    let scanProgress = 0;
    let scanCompleted = false;
    let isUnwrapped = false;

    const RING_CIRCUMFERENCE = 352;
    const SCAN_DURATION_MS = 1800;

    function normalizeText(value) {
      return value
    .trim()
    .toLowerCase()
    .replace(/[!?.]+$/g, "")
    .replace(/\s+/g, " ");
    }

    function applyRecipientPersonalization(profile) {
        giftSubtitle.textContent = profile.giftSubtitle;
    recipientPill.textContent = `Especially for ${profile.displayName} ♡`;

    if (profile.photoSrc) {
        letterPhoto.src = profile.photoSrc;
    photoCaption.textContent = profile.photoCaption || "";
    photoWrapper.classList.remove("hidden");
      } else {
        photoWrapper.classList.add("hidden");
      }
    }

    // STEP 1 HANDLER: Validate Name
    nameForm.addEventListener("submit", (event) => {
        event.preventDefault();

    const entered = normalizeText(nameInput.value);
    const matchedProfile = RECIPIENT_PROFILES[entered];

    if (matchedProfile) {
        activeProfile = matchedProfile;
    applyRecipientPersonalization(activeProfile);
    nameError.textContent = "";
    themeGreeting.textContent = `Hello, ${activeProfile.displayName}!`;
    nameScreen.classList.add("hidden");
    themeScreen.classList.remove("hidden");
    passcodeInput.focus();
      } else {
        nameError.textContent = "Wala sa listahan ang pangalang iyan—subukan ulit.";
    nameScreen.classList.remove("shake");
    void nameScreen.offsetWidth;
    nameScreen.classList.add("shake");
    nameInput.focus();
    nameInput.select();
      }
    });

    // STEP 2 HANDLER: Validate 2019 Convention Theme
    lockForm.addEventListener("submit", (event) => {
        event.preventDefault();

    const entered = normalizeText(passcodeInput.value);
    const isCorrect = ACCEPTED_THEMES.some(
        (ans) => normalizeText(ans) === entered
    );

    if (isCorrect) {
        lockError.textContent = "";
    fingerprintPrompt.textContent = `Pindutin nang matagal ang fingerprint para buksan ang regalo, ${activeProfile.displayName}.`;
    themeScreen.classList.add("hidden");
    fingerprintScreen.classList.remove("hidden");
    fingerprintPad.focus();
      } else {
        lockError.textContent = "Hindi pa tama ang tema—subukan ulit.";
    themeScreen.classList.remove("shake");
    void themeScreen.offsetWidth;
    themeScreen.classList.add("shake");
    passcodeInput.focus();
    passcodeInput.select();
      }
    });

    // STEP 3 HANDLER: Hold Fingerprint to Unlock Gift
    function updateRing(progress) {
      const clamped = Math.min(1, Math.max(0, progress));
    const offset = RING_CIRCUMFERENCE * (1 - clamped);
    fingerprintRingFill.style.strokeDashoffset = offset;
    }

    function startFingerprintScan(event) {
      if (event) event.preventDefault();
    if (scanCompleted || scanTimer) return;

    const startTime = Date.now() - scanProgress * SCAN_DURATION_MS;
    fingerprintPad.classList.add("scanning");
    fingerprintStatus.textContent = "Scanning fingerprint... huwag bitawan";

      scanTimer = setInterval(() => {
        const elapsed = Date.now() - startTime;
    scanProgress = Math.min(1, elapsed / SCAN_DURATION_MS);
    updateRing(scanProgress);

        if (scanProgress >= 1) {
        clearInterval(scanTimer);
    scanTimer = null;
    scanCompleted = true;
    fingerprintStatus.textContent = "Verified! Binubuksan ang regalo...";

          setTimeout(() => {
        fingerprintScreen.classList.add("hidden");
    giftScreen.classList.remove("hidden");
    window.scrollTo({top: 0, behavior: "smooth" });
          }, 450);
        }
      }, 30);
    }

    function stopFingerprintScan() {
      if (scanCompleted || !scanTimer) return;
    clearInterval(scanTimer);
    scanTimer = null;
    scanProgress = 0;
    updateRing(0);
    fingerprintPad.classList.remove("scanning");
    fingerprintStatus.textContent = "Binitiwan nang maaga—pindutin nang matagal ulit.";
    }

    fingerprintPad.addEventListener("mousedown", startFingerprintScan);
    fingerprintPad.addEventListener("touchstart", startFingerprintScan, {passive: false });
    fingerprintPad.addEventListener("keydown", (event) => {
      if (event.code === "Space" || event.code === "Enter") {
        startFingerprintScan(event);
      }
    });
    fingerprintPad.addEventListener("keyup", (event) => {
      if (event.code === "Space" || event.code === "Enter") {
        stopFingerprintScan();
      }
    });
    window.addEventListener("mouseup", stopFingerprintScan);
    window.addEventListener("touchend", stopFingerprintScan);
    window.addEventListener("touchcancel", stopFingerprintScan);
    window.addEventListener("blur", stopFingerprintScan);

    // Celebratory Particle Burst
    function triggerCelebrationBurst() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const symbols = ["✿", "✧", "♡", "❀"];
    const colors = ["#a992d0", "#bd839d", "#619DC6", "#c9b6e8"];
    const count = 26;

    for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
    el.className = "burst-particle";
    el.textContent = symbols[i % symbols.length];
    el.style.color = colors[i % colors.length];
    el.style.left = `${45 + (Math.random() - 0.5) * 20}%`;
    el.style.top = `${45 + (Math.random() - 0.5) * 15}%`;
    el.style.fontSize = `${16 + Math.random() * 14}px`;

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 120 + Math.random() * 220;
    el.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * distance - 40}px`);
    el.style.setProperty("--rot", `${(Math.random() - 0.5) * 260}deg`);
    el.style.animationDelay = `${Math.random() * 0.25}s`;

    burstLayer.appendChild(el);
        setTimeout(() => el.remove(), 3100);
      }
    }

    // UNWRAP GIFT BOX
    unwrapButton.addEventListener("click", () => {
      if (isUnwrapped) return;
    isUnwrapped = true;
    unwrapButton.disabled = true;
    giftBox.classList.add("opening");
    triggerCelebrationBurst();

      setTimeout(() => {
        giftScreen.classList.add("disappear");
      }, 350);

      setTimeout(() => {
        giftScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");
    letterScreen.setAttribute("tabindex", "-1");
    letterScreen.focus();
    letterScreen.scrollIntoView({behavior: "smooth", block: "start" });
      }, 1100);
    });

    // REPLAY GIFT ANIMATION
    replayGiftBtn.addEventListener("click", () => {
        isUnwrapped = false;
    unwrapButton.disabled = false;
    giftBox.classList.remove("opening");
    giftScreen.classList.remove("disappear", "hidden");
    letterScreen.classList.add("hidden");
    window.scrollTo({top: 0, behavior: "smooth" });
    });

    // PROVERBS 17:17 VERSE TOGGLE
    verseToggle.addEventListener("click", () => {
      const isHidden = verseBox.classList.toggle("hidden");
    verseToggle.setAttribute("aria-expanded", String(!isHidden));
    });

// SAVE KEEPSAKE IMAGE (PNG via Canvas)
saveKeepsakeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-mode");
    const recipientName = activeProfile ? activeProfile.displayName : "Friend";
    const noteText = activeProfile
        ? activeProfile.calloutText
        : "Seven years of walking faithfully with Jehovah is worth celebrating.";

    const canvas = document.createElement("canvas");
    const width = 900;
    const height = 1120;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    if (isDark) {
        bgGrad.addColorStop(0, "#12182b");
        bgGrad.addColorStop(1, "#2b1d42");
    } else {
        bgGrad.addColorStop(0, "#a3d6f8");
        bgGrad.addColorStop(1, "#c9b6e8");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Card
    const pad = 60;
    ctx.fillStyle = isDark ? "#1b1726" : "#fffdf9";
    ctx.beginPath();
    ctx.roundRect(pad, pad, width - pad * 2, height - pad * 2, 24);
    ctx.fill();
    ctx.strokeStyle = isDark ? "rgba(185, 158, 240, 0.35)" : "#f2dce5";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Header text
    ctx.textAlign = "center";
    ctx.fillStyle = isDark ? "#cbb4f7" : "#a992d0";
    ctx.font = "bold 18px Arial, sans-serif";
    ctx.fillText("✦  NOVEMBER 30, 2019 – NOVEMBER 30, 2026  ✦", width / 2, 145);

    ctx.fillStyle = isDark ? "#e6b8cf" : "#bd839d";
    ctx.font = "44px Georgia, serif";
    ctx.fillText("Happy 7th Baptism Anniversary!", width / 2, 220);

    ctx.fillStyle = isDark ? "#decbff" : "#7d61a8";
    ctx.font = "italic 26px Georgia, serif";
    ctx.fillText(`For ${recipientName} ♡`, width / 2, 275);

    // Divider
    ctx.strokeStyle = isDark ? "rgba(185, 158, 240, 0.22)" : "#f0dce5";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(220, 315);
    ctx.lineTo(width - 220, 315);
    ctx.stroke();

    // Word-wrap helper
    function drawWrappedText(text, x, startY, maxWidth, lineHeight) {
        const words = text.split(" ");
        let line = "";
        let y = startY;
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + " ";
            if (ctx.measureText(testLine).width > maxWidth && n > 0) {
                ctx.fillText(line.trim(), x, y);
                line = words[n] + " ";
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line.trim(), x, y);
        return y;
    }

    ctx.fillStyle = isDark ? "#dfd0dc" : "#795d6a";
    ctx.font = "22px Arial, sans-serif";
    let nextY = drawWrappedText(noteText, width / 2, 390, 640, 38);

    nextY += 65;
    ctx.fillStyle = isDark ? "#cbb9c7" : "#806b75";
    ctx.font = "italic 21px Georgia, serif";
    nextY = drawWrappedText(
        "“A true friend shows love at all times, and is a brother who is born for times of distress.” — Proverbs 17:17",
        width / 2,
        nextY,
        620,
        34
    );

    // Signature
    ctx.fillStyle = isDark ? "#f5e6ef" : "#3a2d32";
    ctx.font = "italic 28px Georgia, serif";
    ctx.fillText("Your Best Friend,", width / 2, 860);
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText("Arjay", width / 2, 905);

    ctx.fillStyle = isDark ? "#cbb4f7" : "#a992d0";
    ctx.font = "22px Georgia, serif";
    ctx.fillText("✿  7 Years of Faith ✿", width / 2, 990);

    // Trigger download
    const link = document.createElement("a");
    const safeName = recipientName.toLowerCase().replace(/\s+/g, "-");
    link.download = `7th-baptism-anniversary-${safeName}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
});

// Dark Mode Toggle
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setDarkMode(enabled) {
    document.body.classList.toggle("dark-mode", enabled);
    if (themeToggleBtn) {
        themeToggleBtn.setAttribute("aria-pressed", String(enabled));
    }
    if (enabled) {
        if (themeIcon) themeIcon.textContent = "☀️";
        if (themeLabel) themeLabel.textContent = "Light Mode";
        if (themeMeta) themeMeta.setAttribute("content", "#12182b");
    } else {
        if (themeIcon) themeIcon.textContent = "🌙";
        if (themeLabel) themeLabel.textContent = "Dark Mode";
        if (themeMeta) themeMeta.setAttribute("content", "#a3d6f8");
    }
    try {
        localStorage.setItem("baptismAnniversaryDarkMode", enabled ? "1" : "0");
    } catch (e) { }
}

if (themeToggleBtn) {
    let savedDark = false;
    try {
        savedDark = localStorage.getItem("baptismAnniversaryDarkMode") === "1";
    } catch (e) { }
    setDarkMode(savedDark);

    themeToggleBtn.addEventListener("click", () => {
        setDarkMode(!document.body.classList.contains("dark-mode"));
    });
}