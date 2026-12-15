/* IAES CAS Student Hub — navigation, motion and small UI enhancements.
   No dependencies. All motion respects prefers-reduced-motion. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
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
      // Force layout before enabling the sliding transition.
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

  /* Mobile navigation. */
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

  /* Reading progress and header state, updated on one animation frame. */
  var progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  var progressBar = document.createElement("span");
  progress.appendChild(progressBar);
  document.body.insertBefore(progress, document.body.firstChild);

  var toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", t("backToTop"));
  toTop.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></svg>';
  document.body.appendChild(toTop);

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  document.addEventListener("cas:langchange", function () {
    toTop.setAttribute("aria-label", t("backToTop"));
    if (toggle && header) {
      toggle.setAttribute("aria-label", header.classList.contains("is-open") ? t("closeMenu") : t("openMenu"));
    }
  });

  var scrollTicking = false;
  function updateScrollUI() {
    scrollTicking = false;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
    toTop.classList.toggle("is-visible", window.scrollY > 640);

    if (!reduceMotion) {
      var hero = document.querySelector(".hero");
      if (hero) {
        var heroExit = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.85)));
        hero.style.setProperty("--hero-exit", heroExit.toFixed(3));
      }
      var pageHero = document.querySelector(".page-hero");
      if (pageHero) {
        var pageExit = Math.min(1, Math.max(0, window.scrollY / (pageHero.offsetHeight * 0.85)));
        pageHero.style.setProperty("--page-exit", pageExit.toFixed(3));
      }
    }
  }

  function requestScrollUI() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  updateScrollUI();
  window.addEventListener("scroll", requestScrollUI, { passive: true });
  window.addEventListener("resize", requestScrollUI, { passive: true });

  /* Decide which blocks animate in. Content is always visible without JS. */
  var revealSet = new Set();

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

  /* Reading-column blocks animate as they enter the viewport. */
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

  function settleAfter(el, delay) {
    window.setTimeout(function () {
      el.classList.add("is-settled");
    }, delay);
  }

  /* Failsafe: once an entrance animation has had time to finish, make sure
     the final state is applied even if animation frames were throttled. */
  document
    .querySelectorAll(".hero-copy > *, .hero-visual, .page-hero .container > *")
    .forEach(function (el) {
      settleAfter(el, 1700);
    });

  function settleReveal(el) {
    var targets = el.classList.contains("is-stagger") ? Array.prototype.slice.call(el.children) : [el];
    targets.forEach(function (target, index) {
      settleAfter(target, 1500 + Math.min(index, 8) * 40);
    });
    el.querySelectorAll(".quote-rule, .stage-list").forEach(function (target) {
      settleAfter(target, 1700);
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
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );

      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    }
  }

  /* Count the "CAS at a glance" numbers up when they first appear. */
  var counters = Array.from(document.querySelectorAll("[data-count]"));
  if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
    var animateCounter = function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (isNaN(target)) return;
      var duration = 1300;
      var startTime = null;
      var finished = false;

      function finish() {
        if (finished) return;
        finished = true;
        el.textContent = String(target);
      }

      function frame(now) {
        if (finished) return;
        if (startTime === null) startTime = now;
        var progressValue = Math.min(1, (now - startTime) / duration);
        var eased = 1 - Math.pow(1 - progressValue, 4);
        el.textContent = String(Math.round(target * eased));
        if (progressValue < 1) window.requestAnimationFrame(frame);
        else finish();
      }

      window.setTimeout(finish, duration + 500);
      window.requestAnimationFrame(frame);
    };

    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          counterObserver.unobserve(entry.target);
          animateCounter(entry.target);
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  /* Subtle pointer tilt on the hero "CAS at a glance" card. */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".hero-visual").forEach(function (visual) {
      var card = visual.querySelector(".glance-card");
      if (!card) return;

      visual.addEventListener("pointermove", function (event) {
        var rect = visual.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-y", (x * 7).toFixed(2) + "deg");
        card.style.setProperty("--tilt-x", (-y * 6).toFixed(2) + "deg");
        var cardRect = card.getBoundingClientRect();
        var glareX = ((event.clientX - cardRect.left) / cardRect.width) * 100;
        var glareY = ((event.clientY - cardRect.top) / cardRect.height) * 100;
        card.style.setProperty("--glare-x", glareX.toFixed(1) + "%");
        card.style.setProperty("--glare-y", glareY.toFixed(1) + "%");
      });

      visual.addEventListener("pointerleave", function () {
        card.style.setProperty("--tilt-y", "0deg");
        card.style.setProperty("--tilt-x", "0deg");
      });
    });

    /* A soft spotlight follows the pointer across interactive cards. */
    var spotlightSelector = ".feature-card, .strand-card, .outcome-card, .level-card, .next-card";
    document.querySelectorAll(spotlightSelector).forEach(function (card) {
      card.classList.add("spotlight");
    });

    document.addEventListener("pointermove", function (event) {
      var card = event.target.closest ? event.target.closest(".spotlight") : null;
      if (!card) return;
      var rect = card.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width) * 100;
      var y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", x.toFixed(1) + "%");
      card.style.setProperty("--my", y.toFixed(1) + "%");
    }, { passive: true });
  }

  /* Highlight the current section in the "On this page" list. */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  var tocSections = tocLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if (tocSections.length && "IntersectionObserver" in window && !reduceMotion) {
    var tocObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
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
