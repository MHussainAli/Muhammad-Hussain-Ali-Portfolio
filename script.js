/* ==========================================================================
   MUHAMMAD HUSSAIN ALI — PORTFOLIO INTERACTIONS
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "color-scheme";

  /* ------------------------------------------------------------------------
     1. Footer Year & Active Nav Link
     ------------------------------------------------------------------------ */
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-menu a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  /* ------------------------------------------------------------------------
     2. Conditional Popover Polyfill & Adaptive Responsive Navigation
     ------------------------------------------------------------------------ */
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
  }

  const header = document.querySelector(".site-header");
  const headerInner = document.querySelector(".header-inner");
  const siteMenu = document.getElementById("site-menu");

  if (header && headerInner && siteMenu) {
    let lastHeaderWidth = 0;

    const updateNavLayout = (forceMeasure = false) => {
      const currentWidth = header.getBoundingClientRect().width;
      const isCurrentlyWide = header.classList.contains("is-wide");

      if (!forceMeasure && !isCurrentlyWide && currentWidth <= lastHeaderWidth) {
        lastHeaderWidth = currentWidth;
        return;
      }
      lastHeaderWidth = currentWidth;

      let wasOpen = false;
      try {
        wasOpen = siteMenu.matches(":popover-open") || siteMenu.classList.contains(":popover-open");
      } catch (e) {
        wasOpen = siteMenu.classList.contains(":popover-open");
      }

      header.classList.add("is-measuring", "is-wide");
      siteMenu.removeAttribute("popover");

      const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

      if (fitsInline) {
        header.classList.add("is-wide");
        siteMenu.removeAttribute("popover");
      } else {
        header.classList.remove("is-wide");
        siteMenu.setAttribute("popover", "auto");
        if (wasOpen && typeof siteMenu.showPopover === "function") {
          try {
            siteMenu.showPopover();
          } catch (e) {}
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    updateNavLayout(true);

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(() => updateNavLayout(false));
      observer.observe(header);
      observer.observe(siteMenu);
    } else {
      window.addEventListener("resize", () => updateNavLayout(true));
    }

    siteMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (!header.classList.contains("is-wide") && typeof siteMenu.hidePopover === "function") {
          try {
            siteMenu.hidePopover();
          } catch (e) {}
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Two-State Theme Toggle (Respects System Preference by Default)
     ------------------------------------------------------------------------ */
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.querySelector("[data-theme-toggle]");
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

  const getSystemScheme = () => (darkMedia.matches ? "dark" : "light");

  const getStoredScheme = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null;
    }
  };

  const applyThemeMeta = (storedValue) => {
    if (!metaColorScheme) return;
    metaColorScheme.setAttribute("content", storedValue ?? "light dark");
    if (themeToggleBtn) {
      const active = storedValue ?? getSystemScheme();
      const next = active === "dark" ? "light" : "dark";
      themeToggleBtn.setAttribute("aria-label", `Switch to ${next} theme`);
      themeToggleBtn.setAttribute("title", `Switch to ${next} theme`);
    }
  };

  applyThemeMeta(getStoredScheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const systemScheme = getSystemScheme();
      const currentRendered = getStoredScheme() ?? systemScheme;
      const targetScheme = currentRendered === "dark" ? "light" : "dark";

      try {
        if (targetScheme === systemScheme) {
          localStorage.removeItem(STORAGE_KEY);
          applyThemeMeta(null);
        } else {
          localStorage.setItem(STORAGE_KEY, targetScheme);
          applyThemeMeta(targetScheme);
        }
      } catch (e) {
        applyThemeMeta(targetScheme);
      }
    });
  }

  darkMedia.addEventListener("change", () => {
    applyThemeMeta(getStoredScheme());
  });

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      applyThemeMeta(getStoredScheme());
    }
  });

  /* ------------------------------------------------------------------------
     4. Project Category Filters (projects.html)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const projectCards = document.querySelectorAll(".project-card[data-category]");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });

        projectCards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(/\s+/);
          const matches = filter === "all" || categories.includes(filter);
          card.hidden = !matches;
          if (matches) {
            card.classList.add("is-visible");
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Copy Email & Contact Form Composer (contact.html)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-copy]").forEach((copyBtn) => {
    copyBtn.addEventListener("click", async () => {
      const value = copyBtn.getAttribute("data-copy");
      if (!value) return;
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        copyBtn.textContent = "Copied!";
      } catch (e) {
        copyBtn.textContent = value;
      }
      window.setTimeout(() => {
        copyBtn.textContent = original;
      }, 2000);
    });
  });

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = (contactForm.querySelector("#contact-name")?.value || "").trim();
      const email = (contactForm.querySelector("#contact-email")?.value || "").trim();
      const subject = (contactForm.querySelector("#contact-subject")?.value || "").trim();
      const message = (contactForm.querySelector("#contact-message")?.value || "").trim();

      const setStatus = (text, isError = false) => {
        formStatus.textContent = text;
        formStatus.classList.toggle("is-error", isError);
      };

      if (!name) {
        setStatus("Please enter your name.", true);
        contactForm.querySelector("#contact-name")?.focus();
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("Please enter a valid email address.", true);
        contactForm.querySelector("#contact-email")?.focus();
        return;
      }
      if (!subject) {
        setStatus("Please enter a subject.", true);
        contactForm.querySelector("#contact-subject")?.focus();
        return;
      }
      if (!message) {
        setStatus("Please write your message.", true);
        contactForm.querySelector("#contact-message")?.focus();
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl =
        `mailto:hussainbinfarooque@gmail.com` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      setStatus("Opening your email client with the pre-filled message...");
      window.location.href = mailtoUrl;
    });
  }

  /* ------------------------------------------------------------------------
     6. Subtle Scroll Reveal (Opt-In, Reduced-Motion Safe)
     ------------------------------------------------------------------------ */
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll("[data-reveal]");

  if (!prefersReduced && "IntersectionObserver" in window && revealItems.length > 0) {
    document.documentElement.classList.add("reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    // Safety net: ensure all sections are visible if observer doesn't fire
    window.setTimeout(() => {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }, 1500);
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
