/* ==========================================================================
   Portfolio — interactions
   1. Theme (dark default, persisted)
   2. Mobile navigation
   3. Header shadow on scroll
   4. Smooth scrolling with header offset
   5. Scroll spy (active nav link)
   6. Reveal on scroll
   7. Hero role rotator
   8. Footer year
   ========================================================================== */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. THEME ---------- */
  var THEME_KEY = "portfolio-theme";
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  function storedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (err) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (err) {
      /* storage unavailable (private mode) — theme just won't persist */
    }
  }

  applyTheme(storedTheme() || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      storeTheme(next);
    });
  }

  /* ---------- 2. MOBILE NAVIGATION ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    // Close when a link is chosen, on Escape, or when resizing to desktop.
    navMenu.addEventListener("click", function (event) {
      if (event.target.closest(".nav-link")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 780) closeMenu();
    });
  }

  /* ---------- 3. HEADER SHADOW ON SCROLL ---------- */
  var siteHeader = document.getElementById("site-header");

  function onScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 4. SMOOTH SCROLLING (header offset aware) ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[href^="#"]'));

  function headerOffset() {
    return siteHeader ? siteHeader.offsetHeight + 12 : 12;
  }

  function scrollToTarget(target) {
    var top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
    window.scrollTo({
      top: top < 0 ? 0 : top,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;

      var target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      closeMenu();
      scrollToTarget(target);

      // Keep the URL and focus in sync for keyboard + screen-reader users.
      if (history.replaceState) {
        history.replaceState(null, "", id);
      }
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- 5. SCROLL SPY ---------- */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll("main section[id]")
  );

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ---------- 6. REVEAL ON SCROLL ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  revealItems.forEach(function (item) {
    var delay = item.getAttribute("data-delay");
    if (delay) item.style.setProperty("--reveal-delay", delay);
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- 7. HERO ROLE ROTATOR ---------- */
  var rotator = document.getElementById("role-rotator");
  var roles = [
    "in-memory key-value stores.",
    "thread-safe C++ services.",
    "tools that keep data private.",
    "fast, measurable systems."
  ];

  if (rotator) {
    if (prefersReducedMotion) {
      rotator.textContent = roles[0];
    } else {
      var roleIndex = 0;
      var typing = false;
      var deleting = false;

      var typeNextChar = function () {
        var word = roles[roleIndex];
        rotator.textContent = word.substring(0, rotator.textContent.length + 1);

        if (rotator.textContent === word) {
          typing = false;
          deleting = true;
          window.setTimeout(typeNextChar, 1600);
          return;
        }
        window.setTimeout(typeNextChar, 62);
      };

      var deleteNextChar = function () {
        rotator.textContent = rotator.textContent.substring(0, rotator.textContent.length - 1);

        if (rotator.textContent === "") {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(typeNextChar, 260);
          return;
        }
        window.setTimeout(deleteNextChar, 34);
      };

      var startTyping = function () {
        if (!typing && !deleting) typeNextChar();
      };

      window.setTimeout(startTyping, 400);
    }
  }

  /* ---------- 8. FOOTER YEAR ---------- */
  var yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
