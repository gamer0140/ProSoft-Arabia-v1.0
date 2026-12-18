(() => {
  "use strict";

  // 1. Anti-Clickjacking (prevent embedding the store inside unauthorized iframes)
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location.href;
    }
  } catch {
    document.body.innerHTML = "";
    return;
  }

  // 2. Casual Anti-Tamper Deterrents (context menu, image drag, DevTools shortcuts)
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("dragstart", (e) => {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });
  document.addEventListener("keydown", (e) => {
    const key = (e.key || "").toUpperCase();
    if (
      key === "F12" ||
      (e.ctrlKey && e.shiftKey && (key === "I" || key === "J" || key === "C")) ||
      (e.ctrlKey && (key === "U" || key === "S"))
    ) {
      e.preventDefault();
    }
  });

  // 3. Strict Trusted Download Origin Allowlist
  const TRUSTED_DOWNLOAD_PREFIX = "https://github.com/gamer0140/ProSoft-Arabia-v1.0/releases/download/";
  const TRUSTED_WA_PREFIX = "https://web.whatsapp.com/send?phone=966507341528";

  function isTrustedDownloadUrl(url) {
    return typeof url === "string" && url.startsWith(TRUSTED_DOWNLOAD_PREFIX);
  }

  const cfg = window.PROSOFT_CONFIG;
  const products = window.PROSOFT_PRODUCTS || [];

  const grid = document.getElementById("productsGrid");
  const searchInput = document.getElementById("searchInput");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modalBackdrop = document.getElementById("productModal");
  const modalContent = document.getElementById("modalInner");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const toastEl = document.getElementById("toast");
  const themeToggle = document.getElementById("themeToggle");

  let activeCategory = "all";
  let searchQuery = "";
  let toastTimer = null;
  let currentGalleryShots = [];
  let currentGalleryIndex = 0;

  function buildWhatsappWebUrl(customText) {
    const text = encodeURIComponent(customText || cfg.whatsappDefaultMessage);
    return `https://web.whatsapp.com/send?phone=${cfg.whatsappInternational}&text=${text}`;
  }

  // Bind & guard all WhatsApp links against tampering
  function enforceWhatsappLinks() {
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const msg = el.getAttribute("data-wa-text") || cfg.whatsappDefaultMessage;
      const expected = buildWhatsappWebUrl(msg);
      if (el.getAttribute("href") !== expected) {
        el.setAttribute("href", expected);
      }
      el.setAttribute("rel", "noopener noreferrer");
    });
  }
  enforceWhatsappLinks();

  // Monitor DOM mutations to block unauthorized link hijacking
  if (typeof MutationObserver !== "undefined") {
    const guard = new MutationObserver(() => {
      document.querySelectorAll("a[data-wa-link]").forEach((el) => {
        const href = el.getAttribute("href") || "";
        if (!href.startsWith(TRUSTED_WA_PREFIX)) {
          enforceWhatsappLinks();
        }
      });
    });
    guard.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["href"] });
  }

  // Theme Toggle (Sleek Dark Obsidian default, with clean Light mode toggle)
  const savedTheme = localStorage.getItem("prosoft-theme-v2") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("prosoft-theme-v2", next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    themeToggle.innerHTML = theme === "dark"
      ? `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
      : `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  function showToast(html) {
    if (!toastEl) return;
    toastEl.innerHTML = html;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 5000);
  }

  function handleDownload(product, versionObj) {
    const url = (versionObj?.downloadUrl || "").trim();
    if (url && isTrustedDownloadUrl(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
      showToast(`🔒 بدأ التحميل الرسمي الموثّق لـ <strong>${escapeHtml(product.name)}</strong> (${escapeHtml(versionObj.version)})...`);
    } else if (url) {
      showToast(`⚠️ تم حظر رابط غير موثّق حفاظاً على أمان جهازك.`);
    } else {
      const waUrl = buildWhatsappWebUrl(`السلام عليكم، أرغب في الحصول على رابط تحميل النسخة التجريبية المجانية لبرنامج ${product.name}.`);
      showToast(`
        <div>
          رابط تحميل <strong>${escapeHtml(product.name)}</strong> قيد التجهيز حالياً.
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer"
             style="color:#4ADE80; text-decoration:underline; margin-right:6px;">اطلبه عبر واتساب</a>
        </div>
      `);
    }
  }

  function renderProducts() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const matchesCat = activeCategory === "all" || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">لا توجد برامج مطابقة لبحثك «${escapeHtml(searchQuery)}». جرّب كلمة بحث أخرى.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card" data-id="${p.id}">
        <div class="card-top">
          <div class="app-icon" style="background: linear-gradient(135deg, ${p.accentFrom}, ${p.accentTo});">
            ${p.iconSvg}
          </div>
          <div class="card-badges">
            <span class="trial-badge">★ ${p.trialLabel}</span>
            <span class="meta-badge">${p.badge}</span>
          </div>
        </div>

        <h4 class="card-title en-font">${p.name}</h4>
        <div class="card-subtitle">${p.subtitle}</div>
        <p class="card-desc">${p.shortDesc}</p>

        <div class="card-chips">
          ${p.highlights.map((h) => `<span class="chip">${h}</span>`).join("")}
        </div>

        <div class="card-meta-row">
          <span class="en-font">${p.version} • ${p.size}</span>
          <span class="en-font">${p.platform}</span>
        </div>

        <div class="card-actions">
          <button class="btn btn-primary" data-download="${p.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            تحميل تجربة مجانية
          </button>
          <button class="btn btn-secondary" data-details="${p.id}">التفاصيل</button>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("[data-download]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = products.find((x) => x.id === btn.getAttribute("data-download"));
        if (prod) handleDownload(prod, prod.versions[0]);
      });
    });

    grid.querySelectorAll("[data-details]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = products.find((x) => x.id === btn.getAttribute("data-details"));
        if (prod) openModal(prod);
      });
    });
  }

  function openModal(p) {
    const waUrl = buildWhatsappWebUrl(`السلام عليكم، أرغب في الاستفسار عن برنامج ${p.name} (${p.subtitle}) والتجربة المجانية.`);
    const shots = Array.isArray(p.screenshots) ? p.screenshots : [];
    currentGalleryShots = shots;
    currentGalleryIndex = 0;

    const galleryHtml = shots.length > 0 ? `
      <div class="gallery-wrap">
        <div class="modal-section-title">صور من داخل النظام (${shots.length})</div>
        <div class="gallery-stage" id="galleryStage">
          <img id="galleryMainImg" src="${shots[0]}" alt="${p.name}" />
          ${shots.length > 1 ? `
            <button class="gallery-nav prev" id="galleryPrev" type="button" aria-label="السابق">‹</button>
            <button class="gallery-nav next" id="galleryNext" type="button" aria-label="التالي">›</button>
          ` : ""}
          <span class="gallery-counter en-font" id="galleryCounter">1 / ${shots.length}</span>
          <span class="gallery-zoom-hint">اضغط للتكبير 🔍</span>
        </div>
        ${shots.length > 1 ? `
          <div class="gallery-thumbs" id="galleryThumbs">
            ${shots.map((src, i) => `
              <button type="button" class="gallery-thumb ${i === 0 ? "active" : ""}" data-thumb="${i}">
                <img src="${src}" alt="${p.name} ${i + 1}" loading="lazy" />
              </button>
            `).join("")}
          </div>
        ` : ""}
      </div>
    ` : "";

    modalContent.classList.toggle("modal-single", shots.length === 0);

    const infoHtml = `
      <div class="modal-info-col">
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="trial-badge">★ ${p.trialLabel} متاحة الآن</span>
          <span class="meta-badge en-font">${p.version}</span>
          <span class="meta-badge en-font">${p.size}</span>
          <span class="meta-badge en-font">${p.platform}</span>
        </div>

        <p class="modal-desc">${p.fullDesc}</p>

        <div class="modal-section-title">أبرز المميزات</div>
        <ul class="feature-list">
          ${p.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>

        <div class="modal-section-title">النسخ المتاحة للتحميل</div>
        <div>
          ${p.versions
            .map(
              (v, idx) => `
            <div class="version-box">
              <div class="version-info">
                <strong>${v.label}</strong>
                <span class="en-font">${v.version} • ${v.size} • ${p.platform}</span>
                ${v.sha256 ? `<span class="en-font" style="display:block;font-size:10.5px;color:var(--primary);margin-top:3px;" title="${v.sha256}">🔒 SHA-256: ${v.sha256.slice(0, 20)}...</span>` : ""}
              </div>
              <button class="btn btn-primary" data-modal-dl="${idx}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                تحميل الآن
              </button>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    const bodyContent = shots.length > 0
      ? `<div class="modal-split">${infoHtml}<div class="modal-media-col">${galleryHtml}</div></div>`
      : infoHtml;

    modalContent.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-wrap">
          <div class="app-icon" style="width:48px;height:48px;background:linear-gradient(135deg, ${p.accentFrom}, ${p.accentTo});">
            ${p.iconSvg}
          </div>
          <div>
            <h3 class="en-font" style="font-size:20px;font-weight:800;">${p.name}</h3>
            <div style="font-size:13px;color:var(--primary);font-weight:700;">${p.subtitle}</div>
          </div>
        </div>
        <button class="modal-close" id="closeModalBtn" aria-label="إغلاق">✕</button>
      </div>

      <div class="modal-body">
        ${bodyContent}

        <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;padding-top:16px;border-top:1px solid var(--border);">
          <span style="font-size:13px;color:var(--text-soft);">هل تحتاج مساعدة في التثبيت أو تفعيل النسخة الكاملة؟</span>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
            تواصل عبر واتساب (${cfg.whatsappDisplay})
          </a>
        </div>
      </div>
    `;

    modalBackdrop.classList.add("open");
    document.getElementById("closeModalBtn")?.addEventListener("click", closeModal);
    modalContent.querySelectorAll("[data-modal-dl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-modal-dl"));
        handleDownload(p, p.versions[idx]);
      });
    });

    if (shots.length > 0) {
      const updateGallery = (idx) => {
        currentGalleryIndex = (idx + shots.length) % shots.length;
        const mainImg = document.getElementById("galleryMainImg");
        const counter = document.getElementById("galleryCounter");
        if (mainImg) mainImg.src = shots[currentGalleryIndex];
        if (counter) counter.textContent = `${currentGalleryIndex + 1} / ${shots.length}`;
        modalContent.querySelectorAll(".gallery-thumb").forEach((t, i) => {
          t.classList.toggle("active", i === currentGalleryIndex);
        });
        if (lightbox?.classList.contains("open") && lightboxImg) {
          lightboxImg.src = shots[currentGalleryIndex];
        }
      };

      document.getElementById("galleryPrev")?.addEventListener("click", (e) => {
        e.stopPropagation();
        updateGallery(currentGalleryIndex - 1);
      });

      document.getElementById("galleryNext")?.addEventListener("click", (e) => {
        e.stopPropagation();
        updateGallery(currentGalleryIndex + 1);
      });

      modalContent.querySelectorAll("[data-thumb]").forEach((thumb) => {
        thumb.addEventListener("click", () => {
          updateGallery(Number(thumb.getAttribute("data-thumb")));
        });
      });

      document.getElementById("galleryStage")?.addEventListener("click", () => {
        openLightbox(currentGalleryIndex);
      });
    }
  }

  function openLightbox(index) {
    if (!lightbox || !lightboxImg || currentGalleryShots.length === 0) return;
    currentGalleryIndex = (index + currentGalleryShots.length) % currentGalleryShots.length;
    lightboxImg.src = currentGalleryShots[currentGalleryIndex];
    const multi = currentGalleryShots.length > 1;
    if (lightboxPrev) lightboxPrev.style.display = multi ? "grid" : "none";
    if (lightboxNext) lightboxNext.style.display = multi ? "grid" : "none";
    lightbox.classList.add("open");
  }

  function closeLightbox() {
    lightbox?.classList.remove("open");
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox(currentGalleryIndex - 1);
  });
  lightboxNext?.addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox(currentGalleryIndex + 1);
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  function closeModal() {
    modalBackdrop.classList.remove("open");
  }

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("open")) closeLightbox();
      else closeModal();
    } else if (lightbox?.classList.contains("open")) {
      if (e.key === "ArrowLeft") openLightbox(currentGalleryIndex + 1);
      if (e.key === "ArrowRight") openLightbox(currentGalleryIndex - 1);
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-category") || "all";
      renderProducts();
    });
  });

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    renderProducts();
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  renderProducts();
})();
