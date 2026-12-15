/* IAES CAS Student Hub — four-language support (EN default, ZH, RU, KK).
   English is the source HTML. Other languages are loaded from /i18n/<lang>.json
   and applied to the same ordered list of text units on each page. */
(function () {
  "use strict";

  var UNIT_SELECTOR = [
    "p",
    "h1",
    "h2",
    "h3",
    ".eyebrow",
    ".badge",
    ".button",
    ".card-link",
    ".text-link",
    ".next-label",
    ".next-card strong",
    ".toc a",
    ".toc-label",
    ".site-nav a",
    ".skip-link",
    ".footer-col h2",
    ".footer-col a",
    ".footer-copy",
    ".footer-brand p",
    ".stat span",
    ".stats-note",
    ".float-chip",
    ".glance-head > span:first-child",
    ".glance-row strong",
    ".glance-row div span",
    ".glance-foot span",
    ".trust-item strong",
    ".trust-item span",
    ".level-label",
    ".quote blockquote",
    ".quote cite",
    ".faq-item summary",
    "th",
    "td",
    "caption",
    "li"
  ].join(",");

  /* Units that contain their own nested translatable controls. */
  var NESTED_CONTROLS = ".button, .card-link, .text-link, .badge, .next-card";
  var BLOCK_CHILDREN = "h1,h2,h3,p,div,ul,ol,section,article,table";

  function getText(el) {
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }

  function collectUnits(root) {
    var candidates = Array.prototype.slice.call(root.querySelectorAll(UNIT_SELECTOR));
    var out = [];
    var chosen = new Set();

    candidates.forEach(function (el) {
      if (el.closest("svg, script, style, template, [data-no-i18n]")) return;
      if (el.tagName === "LI" && el.querySelector(BLOCK_CHILDREN)) return;
      if (el.querySelector(NESTED_CONTROLS)) return;

      var parent = el.parentElement;
      while (parent) {
        if (chosen.has(parent)) return;
        parent = parent.parentElement;
      }

      if (!getText(el)) return;
      out.push(el);
      chosen.add(el);
    });

    return out;
  }

  function unitData(el) {
    var hasSvg = !!el.querySelector("svg");
    if (hasSvg) {
      return { type: "text", source: getText(el) };
    }
    return { type: "html", source: el.innerHTML.trim() };
  }

  function applyUnit(el, type, value) {
    if (typeof value !== "string") return;
    if (type === "text") {
      var nodes = Array.prototype.slice.call(el.childNodes).filter(function (node) {
        return node.nodeType === 3 && node.nodeValue && node.nodeValue.trim();
      });
      if (nodes.length) {
        nodes[0].nodeValue = value;
        for (var i = 1; i < nodes.length; i++) nodes[i].nodeValue = "";
      } else {
        el.textContent = value;
      }
    } else {
      el.innerHTML = value;
    }
  }

  /* Expose extraction helpers for the translation build script. */
  window.CAS_I18N_UNITS = {
    selector: UNIT_SELECTOR,
    collect: collectUnits,
    data: unitData
  };

  if (window.CAS_I18N_EXTRACT) return;

  var LANGS = ["en", "zh", "ru", "kk"];
  var LANG_ATTR = { en: "en", zh: "zh-Hans", ru: "ru", kk: "kk" };
  var SHORT = { en: "EN", zh: "中文", ru: "RU", kk: "KZ" };
  var STORAGE_KEY = "iaes-cas-lang-v2";
  var LEGACY_STORAGE_KEY = "iaes-cas-lang";
  var EN_UI = {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Choose language",
    brandHome: "IAES CAS Student Hub — home",
    backToTop: "Back to top",
    primaryNav: "Primary",
    footerCopy: "International Astana English School №81 · CAS Student Hub",
    stageWhat: "What you do",
    stageHow: "How to document it in SANA"
  };

  var currentLang = "en";
  var currentUi = Object.assign({}, EN_UI);
  var cache = {};
  var pageMap = null;
  var units = [];
  var pageKey = "home";
  var metaEl = null;
  var enMeta = { title: "", desc: "" };

  function t(key) {
    return currentUi[key] || EN_UI[key] || "";
  }

  function safeStorageGet() {
    try {
      // Clear the old preference key so every visitor starts in English
      // until they explicitly choose another language in this version.
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      var value = window.localStorage.getItem(STORAGE_KEY);
      return LANGS.indexOf(value) !== -1 ? value : null;
    } catch (err) {
      return null;
    }
  }

  function safeStorageSet(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* Storage can be unavailable in private or restricted contexts. */
    }
  }

  function applyChromeLabels() {
    var nav = document.getElementById("site-nav");
    if (nav) nav.setAttribute("aria-label", t("primaryNav"));
    var switchEl = document.getElementById("lang-switch");
    if (switchEl) {
      var summary = switchEl.querySelector("summary");
      var shortLabel = switchEl.querySelector(".lang-current");
      if (summary) summary.setAttribute("aria-label", t("language") + " — " + (shortLabel ? shortLabel.textContent : "EN"));
      var menu = switchEl.querySelector(".lang-menu");
      if (menu) menu.setAttribute("aria-label", t("language"));
    }
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    if (toggle) {
      var open = !!(header && header.classList.contains("is-open"));
      toggle.setAttribute("aria-label", open ? t("closeMenu") : t("openMenu"));
    }
    var top = document.querySelector(".to-top");
    if (top) top.setAttribute("aria-label", t("backToTop"));
    document.querySelectorAll(".footer-copy").forEach(function (el) {
      el.textContent = t("footerCopy");
    });
    document.querySelectorAll("[data-label-key]").forEach(function (el) {
      el.setAttribute("data-label", t(el.getAttribute("data-label-key")));
    });
  }

  function updateControls(lang) {
    var current = document.querySelector(".lang-current");
    if (current) current.textContent = SHORT[lang] || "EN";
    document.querySelectorAll(".lang-menu [data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
  }

  function applyLanguage(lang, data) {
    var strings = data && data.strings ? data.strings : null;
    var ids = pageMap && pageMap.pages && pageMap.pages[pageKey] ? pageMap.pages[pageKey] : null;
    units.forEach(function (unit, index) {
      var value = unit.en;
      if (lang !== "en" && strings && ids) {
        var id = ids[index];
        if (typeof id === "number" && typeof strings[id] === "string") {
          value = strings[id];
        }
      }
      applyUnit(unit.el, unit.type, value);
    });

    var meta = data && data.meta ? data.meta[pageKey] : null;
    document.title = meta && meta.title ? meta.title : enMeta.title;
    if (metaEl) {
      metaEl.setAttribute("content", meta && meta.description ? meta.description : enMeta.desc);
    }

    currentUi = Object.assign({}, EN_UI, data && data.ui ? data.ui : {});
    currentLang = lang;
    document.documentElement.lang = LANG_ATTR[lang] || "en";
    updateControls(lang);
    applyChromeLabels();
    document.dispatchEvent(new CustomEvent("cas:langchange", { detail: { lang: lang } }));
  }

  function loadSourceMap() {
    if (cache.map) {
      pageMap = cache.map;
      return Promise.resolve(cache.map);
    }
    return fetch("/i18n/source-map.json", { cache: "no-cache" }).then(function (response) {
      if (!response.ok) throw new Error("Source map unavailable");
      return response.json();
    }).then(function (json) {
      cache.map = json;
      pageMap = json;
      return json;
    });
  }

  function loadLanguage(lang) {
    if (cache[lang]) return Promise.resolve(cache[lang]);
    return fetch("/i18n/" + lang + ".json", { cache: "no-cache" }).then(function (response) {
      if (!response.ok) throw new Error("Translation file unavailable");
      return response.json();
    }).then(function (json) {
      cache[lang] = json;
      return json;
    });
  }

  function prepareLanguage(lang) {
    return loadSourceMap().then(function () {
      return loadLanguage(lang);
    });
  }

  function setLanguage(lang, animate) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    if (lang === currentLang) {
      updateControls(lang);
      return Promise.resolve(true);
    }

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isDesktop = window.matchMedia("(min-width: 1081px)").matches;
    var shouldAnimate = !!animate && !reduce && isDesktop;
    var safetyTimer = null;
    if (shouldAnimate) {
      document.body.classList.add("lang-switching");
      safetyTimer = window.setTimeout(function () {
        document.body.classList.remove("lang-switching");
      }, 1600);
    }

    var request = lang === "en" ? Promise.resolve(null) : prepareLanguage(lang);
    return request.then(function (data) {
      if (safetyTimer) window.clearTimeout(safetyTimer);
      applyLanguage(lang, data);
      safeStorageSet(lang);
      if (animate) {
        try {
          var url = new URL(window.location.href);
          if (lang === "en") url.searchParams.delete("lang");
          else url.searchParams.set("lang", lang);
          window.history.replaceState(null, "", url.toString());
        } catch (err) {
          /* URL updates are a convenience; ignore restricted contexts. */
        }
      }
      if (shouldAnimate) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            document.body.classList.remove("lang-switching");
          });
        });
      } else {
        document.body.classList.remove("lang-switching");
      }
      return true;
    }).catch(function () {
      if (safetyTimer) window.clearTimeout(safetyTimer);
      document.body.classList.remove("lang-switching");
      updateControls(currentLang);
      return false;
    });
  }

  function initI18n() {
    pageKey = (document.body && document.body.getAttribute("data-page")) || "home";
    metaEl = document.querySelector('meta[name="description"]');
    enMeta = {
      title: document.title,
      desc: metaEl ? metaEl.getAttribute("content") || "" : ""
    };

    units = collectUnits(document).map(function (el) {
      var data = unitData(el);
      return { el: el, type: data.type, en: data.source };
    });

    var switchEl = document.getElementById("lang-switch");

    document.querySelectorAll(".lang-menu [data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function (event) {
        event.preventDefault();
        var lang = btn.getAttribute("data-lang");
        if (switchEl) switchEl.open = false;
        setLanguage(lang, true);
      });
    });

    if (switchEl) {
      document.addEventListener("click", function (event) {
        if (switchEl.open && !switchEl.contains(event.target)) switchEl.open = false;
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && switchEl.open) {
          switchEl.open = false;
          var summary = switchEl.querySelector("summary");
          if (summary) summary.focus();
        }
      });
      switchEl.addEventListener("toggle", function () {
        if (!switchEl.open) return;
        var header = document.querySelector(".site-header");
        var toggle = document.querySelector(".nav-toggle");
        if (header && header.classList.contains("is-open")) {
          header.classList.remove("is-open");
          document.body.classList.remove("nav-open");
          if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", t("openMenu"));
          }
        }
      });
    }

    applyChromeLabels();
    var urlLang = null;
    try {
      urlLang = new URLSearchParams(window.location.search).get("lang");
    } catch (err) {
      urlLang = null;
    }
    var saved = safeStorageGet();
    if (LANGS.indexOf(urlLang) !== -1) {
      saved = urlLang;
      safeStorageSet(saved);
    }
    if (saved && saved !== "en") {
      setLanguage(saved, false);
    } else {
      applyLanguage("en", null);
    }
  }

  window.CAS_I18N = {
    t: t,
    getLang: function () { return currentLang; },
    setLanguage: setLanguage
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initI18n);
  } else {
    initI18n();
  }
})();
