(function () {
  "use strict";

  const config = window.QUDO_CONFIG;
  if (!config) return;

  const ORIGIN_ALIASES = {
    tiktok: "tiktok",
    tt: "tiktok",
    instagram: "instagram",
    ig: "instagram",
    insta: "instagram",
    youtube: "youtube",
    yt: "youtube"
  };

  function createSvgIcon(kind) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("platform-card__icon");

    const add = (tag, attrs) => {
      const el = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
      svg.appendChild(el);
      return el;
    };

    if (kind === "youtube") {
      add("rect", { x: 2, y: 5, width: 20, height: 14, rx: 4.5, fill: "#FF0033", stroke: "#1E1915", "stroke-width": 1.6 });
      add("path", { d: "M10.2 9.2L15.4 12L10.2 14.8V9.2Z", fill: "#FFFFFF" });
    } else if (kind === "instagram") {
      add("rect", { x: 3, y: 3, width: 18, height: 18, rx: 5.5, fill: "#E1306C", stroke: "#1E1915", "stroke-width": 1.6 });
      add("circle", { cx: 12, cy: 12, r: 4.1, fill: "none", stroke: "#FFFFFF", "stroke-width": 2.1 });
      add("circle", { cx: 17.2, cy: 6.8, r: 1.25, fill: "#FFFFFF" });
    } else if (kind === "tiktok") {
      add("rect", { x: 3, y: 3, width: 18, height: 18, rx: 5.5, fill: "#1E1915" });
      add("path", {
        d: "M13.6 6.2v7.6a2.35 2.35 0 1 1-1.9-2.3V9.1a4.7 4.7 0 1 0 4.25 4.7V9.9a5.2 5.2 0 0 0 2.9.9V8.45a3 3 0 0 1-2.9-2.25h-2.35z",
        fill: "#4CC9C0",
        transform: "translate(-0.7 0.5)"
      });
      add("path", {
        d: "M13.6 6.2v7.6a2.35 2.35 0 1 1-1.9-2.3V9.1a4.7 4.7 0 1 0 4.25 4.7V9.9a5.2 5.2 0 0 0 2.9.9V8.45a3 3 0 0 1-2.9-2.25h-2.35z",
        fill: "#FFFFFF"
      });
    } else {
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2.4");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      add("path", { d: "M7 17L17 7" });
      add("path", { d: "M8 7h9v9" });
    }

    return svg;
  }

  function detectOrigin() {
    const params = new URLSearchParams(window.location.search);
    const candidates = [
      params.get("from"),
      params.get("ref"),
      params.get("utm_source")
    ];

    for (const raw of candidates) {
      if (!raw) continue;
      const normalized = raw.trim().toLowerCase();
      if (ORIGIN_ALIASES[normalized]) {
        return ORIGIN_ALIASES[normalized];
      }
    }

    if (document.referrer) {
      try {
        const host = new URL(document.referrer).hostname.toLowerCase();
        if (host.includes("tiktok.")) return "tiktok";
        if (host.includes("instagram.")) return "instagram";
        if (host.includes("youtube.") || host === "youtu.be") return "youtube";
      } catch (_err) {
        // Ignore malformed referrer URL
      }
    }

    return null;
  }

  function renderBrandCopy() {
    const titleEl = document.getElementById("brand-title");
    const handleEl = document.getElementById("brand-handle");
    const taglineEl = document.getElementById("brand-tagline");
    const emailEl = document.getElementById("business-email");
    const mailtoEl = document.getElementById("mailto-btn");

    if (titleEl) titleEl.textContent = config.brand;
    if (handleEl) handleEl.textContent = config.handle;
    if (taglineEl) taglineEl.textContent = config.tagline;
    if (emailEl) emailEl.textContent = config.email;
    if (mailtoEl) {
      mailtoEl.href = `mailto:${config.email}?subject=${encodeURIComponent(config.emailSubject)}`;
    }
  }

  function renderPlatforms() {
    const listEl = document.getElementById("platform-list");
    const bannerEl = document.getElementById("origin-banner");
    const bannerTextEl = document.getElementById("origin-banner-text");
    if (!listEl) return;

    const origin = detectOrigin();
    const baseOrder = config.defaultOrder.filter((id) => Boolean(config.platforms[id]));

    let orderedIds = baseOrder;
    if (origin && config.platforms[origin]) {
      const others = baseOrder.filter((id) => id !== origin);
      orderedIds = [...others, origin];
      if (bannerEl && bannerTextEl) {
        bannerTextEl.textContent = config.platforms[origin].fromLabel;
        bannerEl.hidden = false;
      }
    }

    const fragment = document.createDocumentFragment();

    orderedIds.forEach((id) => {
      const p = config.platforms[id];
      const isOrigin = origin === id;
      const isBoost = Boolean(origin) && !isOrigin;

      const card = document.createElement("a");
      card.className = "platform-card";
      if (isBoost) card.classList.add("platform-card--boost");
      if (isOrigin) card.classList.add("platform-card--origin");
      card.href = p.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.setAttribute("data-platform", id);

      const iconWrap = document.createElement("div");
      iconWrap.className = "platform-card__icon-wrap";
      iconWrap.style.setProperty("--icon-bg", p.accentSoft);
      iconWrap.appendChild(createSvgIcon(p.icon));

      const body = document.createElement("div");
      body.className = "platform-card__body";

      const head = document.createElement("div");
      head.className = "platform-card__head";

      const name = document.createElement("strong");
      name.className = "platform-card__name";
      name.textContent = p.name;
      head.appendChild(name);

      if (isBoost) {
        const badge = document.createElement("span");
        badge.className = "platform-badge platform-badge--boost";
        badge.textContent = "Burada da takip et";
        head.appendChild(badge);
      } else if (isOrigin) {
        const badge = document.createElement("span");
        badge.className = "platform-badge platform-badge--origin";
        badge.textContent = "Buradan geldin ✓";
        head.appendChild(badge);
      }

      const subtitle = document.createElement("span");
      subtitle.className = "platform-card__subtitle";
      subtitle.textContent = p.subtitle;

      const handle = document.createElement("span");
      handle.className = "platform-card__handle";
      handle.textContent = p.handle;

      body.appendChild(head);
      body.appendChild(subtitle);
      body.appendChild(handle);

      const arrow = document.createElement("span");
      arrow.className = "platform-card__arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.appendChild(createSvgIcon("arrow"));

      card.appendChild(iconWrap);
      card.appendChild(body);
      card.appendChild(arrow);
      fragment.appendChild(card);
    });

    listEl.replaceChildren(fragment);
  }

  function setSuggestMascot(pose) {
    const wrap = document.getElementById("suggest-mascot-wrap");
    const source = document.getElementById("suggest-mascot-source");
    const img = document.getElementById("suggest-mascot-img");
    if (!wrap || !source || !img) return;

    if (pose === "celebrating") {
      source.srcset = "assets/mascot-celebrating.webp";
      img.src = "assets/mascot-celebrating.png";
      img.alt = "Kutlama yapan Qudo baykuş maskotu";
      wrap.classList.add("is-celebrating");
    } else {
      source.srcset = "assets/mascot-thinking.webp";
      img.src = "assets/mascot-thinking.png";
      img.alt = "Düşünen Qudo baykuş maskotu";
      wrap.classList.remove("is-celebrating");
    }
  }

  function initSuggestForm() {
    const form = document.getElementById("suggest-form");
    const topicInput = document.getElementById("topic-input");
    const senderInput = document.getElementById("sender-input");
    const honeyInput = document.getElementById("field-honey");
    const counter = document.getElementById("char-counter");
    const feedback = document.getElementById("form-feedback");
    const submitBtn = document.getElementById("submit-btn");
    const submitLabel = document.getElementById("submit-btn-label");
    const successBox = document.getElementById("suggest-success");
    const resetBtn = document.getElementById("suggest-reset-btn");

    if (!form || !topicInput || !submitBtn || !successBox) return;

    const MAX_LEN = 280;
    const MIN_LEN = 4;

    const updateCounter = () => {
      if (!counter) return;
      const len = topicInput.value.length;
      counter.textContent = `${len} / ${MAX_LEN}`;
      counter.classList.toggle("is-near-limit", len >= 245);
    };

    const showError = (message, mailtoText) => {
      if (!feedback) return;
      feedback.replaceChildren();
      feedback.appendChild(document.createTextNode(message));
      if (mailtoText) {
        feedback.appendChild(document.createTextNode(" "));
        const link = document.createElement("a");
        const body = `Merhaba Qudo,\n\nKonu önerim: ${mailtoText}`;
        link.href = `mailto:${config.email}?subject=${encodeURIComponent(config.formSubject)}&body=${encodeURIComponent(body)}`;
        link.textContent = "E-posta ile gönder";
        feedback.appendChild(link);
      }
      feedback.hidden = false;
    };

    const clearError = () => {
      if (!feedback) return;
      feedback.hidden = true;
      feedback.replaceChildren();
    };

    topicInput.addEventListener("input", () => {
      updateCounter();
      if (!feedback.hidden) clearError();
    });
    updateCounter();

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearError();

      if (honeyInput && honeyInput.value.trim() !== "") {
        // Silently ignore bot submission
        form.hidden = true;
        successBox.hidden = false;
        return;
      }

      const topic = topicInput.value.trim();
      const sender = senderInput ? senderInput.value.trim() : "";

      if (topic.length < MIN_LEN) {
        showError(`Lütfen en az ${MIN_LEN} karakterlik bir konu fikri yaz.`, null);
        topicInput.focus();
        return;
      }

      submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = "Gönderiliyor...";

      try {
        const response = await fetch(config.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            _subject: config.formSubject,
            _template: "table",
            _captcha: "false",
            Konu_Fikri: topic,
            Gonderen: sender || "Anonim izleyici",
            Sayfa_Kaynagi: detectOrigin() || "Direkt ziyaret"
          })
        });

        const data = await response.json().catch(() => null);
        if (!response.ok || (data && String(data.success).toLowerCase() === "false")) {
          throw new Error("Form submit failed");
        }

        form.hidden = true;
        successBox.hidden = false;
        setSuggestMascot("celebrating");
        form.reset();
        updateCounter();
      } catch (_err) {
        showError(
          "Şu an gönderim sırasında bir sorun oluştu. Fikrini kaybetmemek için:",
          topic
        );
      } finally {
        submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = "Fikri Gönder";
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        successBox.hidden = true;
        form.hidden = false;
        clearError();
        setSuggestMascot("thinking");
        topicInput.focus();
      });
    }
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const label = document.getElementById("copy-email-label");
    const live = document.getElementById("copy-live");
    if (!btn || !label) return;

    let timerId = null;

    const copyFallback = (text) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(ta);
      }
    };

    btn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(config.email);
        } else {
          copyFallback(config.email);
        }
      } catch (_err) {
        copyFallback(config.email);
      }

      btn.classList.add("is-copied");
      label.textContent = "Kopyalandı ✓";
      if (live) live.textContent = `${config.email} panoya kopyalandı.`;

      if (timerId) window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        btn.classList.remove("is-copied");
        label.textContent = "Kopyala";
      }, 2200);
    });
  }

  renderBrandCopy();
  renderPlatforms();
  initSuggestForm();
  initCopyEmail();
})();
