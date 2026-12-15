/* IAES CAS Student Hub — navigation and restrained, Apple-style motion.
   No dependencies. All motion respects prefers-reduced-motion. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fallbackLabels = {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "Back to top"
  };

  function t(key) {
    if (window.CAS_I18N && typeof window.CAS_I18N.t === "function") {
      return window.CAS_I18N.t(key) || fallbackLabels[key] || "";
    }
    return fallbackLabels[key] || "";
  }

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var langSwitch = document.getElementById("lang-switch");

  /* Current page in the primary navigation. */
  var currentPage = document.body.getAttribute("data-page");
  if (currentPage) {
    document.querySelectorAll(".site-nav a[data-nav]").forEach(function (link) {
      if (link.getAttribute("data-nav") === currentPage) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* Header hairline after scrolling. */
  var scrollTicking = false;
  function updateHeader() {
    scrollTicking = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  function requestHeaderUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateHeader);
  }
  updateHeader();
  window.addEventListener("scroll", requestHeaderUpdate, { passive: true });

  /* Sliding glass indicator for the desktop navigation. */
  var navPill = null;
  var activeNavLink = null;
  if (nav) {
    activeNavLink = (currentPage && nav.querySelector('a[data-nav="' + currentPage + '"]')) || null;
    if (!activeNavLink) activeNavLink = nav.querySelector("a");
  }

  function moveNavPill(link) {
    if (!nav || !navPill || !link || window.innerWidth <= 1080) return;
    var navRect = nav.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();
    navPill.style.setProperty("--pill-w", (linkRect.width + 20).toFixed(1) + "px");
    navPill.style.setProperty("--pill-x", (linkRect.left - navRect.left - 10).toFixed(1) + "px");
  }

  function refreshNavPill(instant) {
    if (!nav) return;
    if (window.innerWidth <= 1080) {
      if (navPill) {
        navPill.classList.remove("is-ready");
        navPill.style.opacity = "0";
      }
      nav.classList.remove("has-pill");
      return;
    }
    if (!navPill) {
      navPill = document.createElement("span");
      navPill.className = "nav-pill";
      navPill.setAttribute("aria-hidden", "true");
      nav.insertBefore(navPill, nav.firstChild);
      instant = true;
    }
    nav.classList.add("has-pill");
    navPill.style.opacity = "1";
    if (instant) navPill.classList.remove("is-ready");
    if (activeNavLink) moveNavPill(activeNavLink);
    if (instant) {
      void navPill.offsetWidth;
      window.requestAnimationFrame(function () {
        if (navPill) navPill.classList.add("is-ready");
      });
    }
  }

  if (nav) {
    window.requestAnimationFrame(function () {
      refreshNavPill(true);
    });
    nav.addEventListener("pointerover", function (event) {
      var link = event.target.closest ? event.target.closest("a") : null;
      if (link) moveNavPill(link);
    });
    nav.addEventListener("pointerleave", function () {
      if (activeNavLink) moveNavPill(activeNavLink);
    });
    nav.addEventListener("focusin", function (event) {
      var link = event.target.closest ? event.target.closest("a") : null;
      if (link) moveNavPill(link);
    });
    nav.addEventListener("focusout", function () {
      if (activeNavLink) moveNavPill(activeNavLink);
    });
    document.addEventListener("cas:langchange", function () {
      window.requestAnimationFrame(function () {
        refreshNavPill(true);
      });
    });
    window.addEventListener("resize", function () {
      refreshNavPill(true);
    });
  }

  /* Mobile navigation sheet. */
  function setNav(open) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? t("closeMenu") : t("openMenu"));
    if (open && langSwitch) langSwitch.open = false;
  }

  function closeNav(returnFocus) {
    if (!header || !header.classList.contains("is-open")) return;
    setNav(false);
    if (returnFocus && toggle) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!header.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav(true);
    });

    document.addEventListener("click", function (event) {
      if (!header.classList.contains("is-open")) return;
      if (!header.contains(event.target)) closeNav(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080) closeNav(false);
    });
  }

  /* Decide which blocks fade up on scroll. Content is always visible without JS.
     Scroll reveals run on desktop only so phones stay perfectly smooth. */
  var revealSet = new Set();
  var enableScrollReveals = !reduceMotion && window.innerWidth > 1080;

  function queueReveal(el, stagger) {
    if (!el) return;
    el.classList.add("reveal");
    if (stagger) {
      el.classList.add("is-stagger");
      Array.prototype.forEach.call(el.children, function (child, index) {
        child.style.setProperty("--i", String(index));
      });
    }
    revealSet.add(el);
  }

  if (enableScrollReveals) {
    document.querySelectorAll(".reveal").forEach(function (el) {
      var stagger = el.matches(".card-grid, .stats-grid, .outcome-grid, .level-grid");
      if (stagger) {
        el.classList.add("is-stagger");
        Array.prototype.forEach.call(el.children, function (child, index) {
          child.style.setProperty("--i", String(index));
        });
      }
      revealSet.add(el);
    });

    document.querySelectorAll(".prose > section, .prose > .strand-section, .prose .next-card").forEach(function (section) {
      if (section.querySelector(".faq-list")) return;
      var grids = section.querySelectorAll(":scope > .outcome-grid, :scope > .level-grid, :scope > .card-grid, :scope > .trust-list, :scope > .faq-list");
      if (grids.length) {
        grids.forEach(function (grid) {
          queueReveal(grid, true);
        });
      } else {
        queueReveal(section, false);
      }
    });

    document.querySelectorAll(".faq-list").forEach(function (list) {
      Array.prototype.forEach.call(list.querySelectorAll(".faq-item"), function (item, index) {
        item.style.setProperty("--i", String(index));
        queueReveal(item, false);
      });
    });
  }

  function settleAfter(el, delay) {
    window.setTimeout(function () {
      el.classList.add("is-settled");
    }, delay);
  }

  /* Failsafe: if animation frames were throttled, apply the final state. */
  document
    .querySelectorAll(".hero-copy > *, .hero-visual, .page-hero .container > *")
    .forEach(function (el) {
      settleAfter(el, 1300);
    });

  function settleReveal(el) {
    var targets = el.classList.contains("is-stagger") ? Array.prototype.slice.call(el.children) : [el];
    targets.forEach(function (target, index) {
      settleAfter(target, 1200 + Math.min(index, 8) * 40);
    });
    el.querySelectorAll(".quote-rule, .stage-list").forEach(function (target) {
      settleAfter(target, 1300);
    });
  }

  var revealItems = Array.from(revealSet);
  if (revealItems.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            settleReveal(entry.target);
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0, rootMargin: "0px 0px 10% 0px" }
      );

      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    }
  }

  /* Highlight the current section in the "On this page" list. */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var tocSections = tocLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  var toc = tocLinks.length ? tocLinks[0].closest(".toc") : null;

  if (tocSections.length && "IntersectionObserver" in window && !reduceMotion) {
    var tocObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeHref = "#" + entry.target.id;
          tocLinks.forEach(function (link) {
            var isActive = link.getAttribute("href") === activeHref;
            link.classList.toggle("is-active", isActive);
            if (!isActive || !toc) return;
            if (toc.scrollWidth <= toc.clientWidth + 4) return;
            var targetLeft = link.offsetLeft - (toc.clientWidth - link.offsetWidth) / 2;
            if (typeof toc.scrollTo === "function") {
              toc.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
            } else {
              toc.scrollLeft = Math.max(0, targetLeft);
            }
          });
        });
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    tocSections.forEach(function (section) {
      tocObserver.observe(section);
    });
  }

  /* Footer year. */
  var year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });
})();
