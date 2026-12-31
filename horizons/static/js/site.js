/* ==========================================================================
   HORIZONS · 认知演化引擎 — local-only reading interactions.
   This file performs no network requests. OAuth / community submission lives
   in static/js/community.js and is loaded only when the site enables it.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------ copyright year (runtime) */
  function paintSiteYear() {
    var current = new Date().getFullYear();
    [].forEach.call(document.querySelectorAll("[data-site-year]"), function (el) {
      var start = parseInt(el.getAttribute("data-year-start") || "", 10);
      el.textContent = start && start < current ? start + "\u2013" + current : String(current);
    });
  }
  paintSiteYear();

  /* --------------------------------------- solar altitude on Plate 01 (local) */
  // Shanghai: 31.2304° N, 121.4737° E. At local solar noon the sun's altitude is
  // h = 90° - |φ - δ|, with Cooper's declination approximation δ(N). Pure local
  // arithmetic; no network requests. View faces East (left N, right S).
  var SHANGHAI_LAT = 31.2304;

  function solarNoonAltitude(date) {
    // Use the same Shanghai calendar day for readers in every time zone.
    var local = new Date(date.getTime() + 8 * 3600000);
    var dayIndex = Math.floor((local.getTime() - Date.UTC(local.getUTCFullYear(), 0, 0)) / 86400000);
    var declDeg = 23.44 * Math.sin((2 * Math.PI * (284 + dayIndex)) / 365);
    return 90 - Math.abs(SHANGHAI_LAT - declDeg);
  }

  function initSolarPlate() {
    var plate = document.querySelector(".plate-svg[data-solar-plate]");
    if (!plate) return;
    // The ray and sight rotate together about the SVG's local origin on the horizon.
    var altitude = solarNoonAltitude(new Date());
    var degrees = altitude.toFixed(1);
    var angle = altitude * Math.PI / 180;
    var radius = 116;
    var arc = "M" + radius + " 0A" + radius + " " + radius + " 0 0 0 " +
      (radius * Math.cos(angle)).toFixed(1) + " " + (-radius * Math.sin(angle)).toFixed(1);
    plate.querySelector(".js-solar-ray").setAttribute("transform", "rotate(-" + degrees + ")");
    plate.querySelector(".js-solar-arc").setAttribute("d", arc);
    plate.querySelector(".js-solar-value").textContent = "≈ " + degrees + "°";
    var shadow = document.querySelector(".js-shadow");
    if (shadow) {
      var shadowMetres = 1 / Math.tan(angle);
      shadow.textContent = "按今天的读数估算，杆在水平地面上的影子约长 " + shadowMetres.toFixed(2) + " 米。";
    }
    plate.setAttribute("aria-label", plate.getAttribute("aria-label") + "今日约为 " + degrees + " 度。");
  }

  /* ------------------------------------------------------------------ utils */
  function pad(value, width) {
    var text = String(value);
    while (text.length < width) {
      text = "0" + text;
    }
    return text;
  }

  function setStatus(element, message, state) {
    if (!element) {
      return;
    }
    element.textContent = message;
    if (state) {
      element.setAttribute("data-state", state);
    } else {
      element.removeAttribute("data-state");
    }
  }

  function uniqueId(base, element) {
    var id = base;
    var suffix = 1;
    while (document.getElementById(id) && document.getElementById(id) !== element) {
      suffix += 1;
      id = base + "-" + suffix;
    }
    return id;
  }

  /* ------------------------------------------------------- KaTeX (local lib) */
  function renderMath() {
    if (typeof window.renderMathInElement !== "function") {
      return;
    }
    var roots = [
      document.getElementById("article-body")
    ];
    roots.forEach(function (root) {
      if (!root) {
        return;
      }
      try {
        window.renderMathInElement(root, {
          delimiters: [
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false },
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          strict: "ignore",
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"],
          ignoredClasses: ["toc-list", "toc-summary", "reading-figure"]
        });
      } catch (error) {
        /* A malformed formula must never break reading interactions. */
      }
    });
  }

  /* ----------------------------------------------------------- table of contents */
  function initToc() {
    var toc = document.getElementById("toc");
    var list = document.getElementById("toc-list");
    var body = document.getElementById("article-body");
    if (!toc || !list || !body) {
      return;
    }
    var headings = [].slice.call(body.querySelectorAll("h2, h3"));
    var entries = [];

    if (!headings.length) {
      var empty = document.createElement("li");
      empty.className = "toc-empty";
      empty.textContent = "本文暂无分节小标题";
      list.appendChild(empty);
    }

    var section = 0;
    var sub = 0;
    headings.forEach(function (heading) {
      var level = heading.tagName.toLowerCase() === "h2" ? "h2" : "h3";
      if (level === "h2") {
        section += 1;
        sub = 0;
      } else {
        sub += 1;
      }
      var base = level === "h2" ? "sec-" + pad(section, 2) : "sec-" + pad(section, 2) + "-" + sub;
      if (!heading.id) {
        heading.id = uniqueId(base, heading);
      }
      var title = (heading.textContent || "").replace(/\s+/g, " ").trim();
      if (!title) {
        return;
      }
      var label = level === "h2" ? pad(section, 2) + " · " + title : pad(section, 2) + "." + sub + " " + title;

      var li = document.createElement("li");
      li.className = "toc-" + level;
      var link = document.createElement("a");
      link.href = "#" + heading.id;
      link.setAttribute("data-toc-target", heading.id);
      link.textContent = label;
      li.appendChild(link);
      list.appendChild(li);
      entries.push({ id: heading.id, element: heading });

      var anchor = document.createElement("a");
      anchor.className = "heading-anchor";
      anchor.href = "#" + heading.id;
      anchor.setAttribute("aria-label", "本小节链接：" + title);
      anchor.textContent = "§";
      heading.appendChild(anchor);
    });

    /* TOC is a collapsible menu on narrow screens and always open on desktop. */
    var desktop = window.matchMedia("(min-width: 1000px)");
    function syncTocOpen(mq) {
      toc.open = !!mq.matches;
    }
    syncTocOpen(desktop);
    if (desktop.addEventListener) {
      desktop.addEventListener("change", syncTocOpen);
    }

    var links = [].slice.call(list.querySelectorAll("a[data-toc-target]"));
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 999px)").matches) {
          toc.open = false;
        }
      });
    });

    var activeId = "";
    function setActive(id) {
      if (!id || id === activeId) {
        return;
      }
      activeId = id;
      links.forEach(function (link) {
        var isCurrent = link.getAttribute("data-toc-target") === id;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if (!entries.length) {
      return;
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (records) {
        records.forEach(function (record) {
          if (record.isIntersecting) {
            setActive(record.target.id);
          }
        });
      }, { rootMargin: "-8% 0px -72% 0px", threshold: 0 });
      entries.forEach(function (entry) {
        observer.observe(entry.element);
      });
    }
    setActive(entries[0].id);
  }

  /* --------------------------------------------------------- reading progress */
  function initReadingProgress() {
    var bar = document.getElementById("reading-progress");
    var body = document.getElementById("article-body");
    var percent = document.getElementById("reading-percent");
    if (!bar && !percent) {
      return;
    }
    var queued = false;
    function update() {
      queued = false;
      var ratio = 0;
      if (body) {
        var rect = body.getBoundingClientRect();
        var viewport = window.innerHeight || document.documentElement.clientHeight || 1;
        var total = rect.height - viewport * 0.4;
        if (total > 1) {
          ratio = (-rect.top + viewport * 0.1) / total;
        } else if (rect.top <= 0) {
          ratio = 1;
        }
        ratio = Math.max(0, Math.min(1, ratio));
      }
      if (bar) {
        bar.style.width = (ratio * 100).toFixed(1) + "%";
      }
      if (percent) {
        percent.textContent = Math.round(ratio * 100) + "%";
      }
    }
    function requestUpdate() {
      if (queued) {
        return;
      }
      queued = true;
      window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
  }

  /* ------------------------------------------------ citation link annotations */
  function initCitationTitles() {
    var links = [].slice.call(document.querySelectorAll('.article-body a[href^="#source-"]'));
    links.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var target = href.length > 1 ? document.getElementById(href.slice(1)) : null;
      if (!target) {
        return;
      }
      var title = target.querySelector(".source-title");
      if (title) {
        link.setAttribute("title", "来源：" + (title.textContent || "").trim());
      }
    });
  }

  /* ------------------------------------------------------- archive filtering */
  function initArchiveFilters() {
    var keyword = document.getElementById("filter-keyword");
    var discipline = document.getElementById("filter-discipline");
    var count = document.getElementById("filter-count");
    var empty = document.getElementById("filter-empty");
    if (!keyword && !discipline) {
      return;
    }
    var cards = [].slice.call(document.querySelectorAll("[data-article-card]"));
    var groups = [].slice.call(document.querySelectorAll("[data-year-group]"));

    function applyFilters() {
      var query = keyword ? keyword.value.trim().toLowerCase() : "";
      var selectedDiscipline = discipline ? discipline.value : "";
      var shown = 0;
      cards.forEach(function (card) {
        var haystack = ((card.getAttribute("data-search") || "") + " " +
          (card.getAttribute("data-disciplines") || "")).toLowerCase();
        var disciplines = (card.getAttribute("data-disciplines") || "").split(/\s+/);
        var matchesQuery = !query || haystack.indexOf(query) !== -1;
        var matchesDiscipline = !selectedDiscipline || disciplines.indexOf(selectedDiscipline) !== -1;
        var visible = matchesQuery && matchesDiscipline;
        card.hidden = !visible;
        if (visible) {
          shown += 1;
        }
      });
      groups.forEach(function (group) {
        var remaining = group.querySelectorAll("[data-article-card]:not([hidden])").length;
        group.hidden = remaining === 0;
      });
      if (count) {
        count.textContent = "显示 " + shown + " / " + cards.length + " 篇";
      }
      if (empty) {
        empty.hidden = shown !== 0 || cards.length === 0;
      }
    }

    if (keyword) {
      keyword.addEventListener("input", applyFilters);
      if (location.hash === "#filter-keyword") keyword.focus();
    }
    if (discipline) {
      discipline.addEventListener("change", applyFilters);
    }
    applyFilters();
  }

  function initKnowledgeSearch() {
    var panel = document.getElementById("index-search");
    if (!panel) return;
    var input = document.getElementById("index-query");
    var status = document.getElementById("index-count");
    var items = Array.from(document.querySelectorAll(".knowledge-item"), function (item) {
      return { element: item, text: item.textContent.toLowerCase() };
    });
    function filter() {
      var query = input.value.toLowerCase().trim();
      var matches = 0;
      items.forEach(function (row) {
        row.element.hidden = !row.text.includes(query);
        if (!row.element.hidden) matches++;
      });
      status.textContent = query ? "找到 " + matches + " 条" : "";
      document.querySelectorAll(".page-knowledge .section").forEach(function (section) {
        section.hidden = !!query && !section.querySelector(".knowledge-item:not([hidden])");
      });
    }
    // A relation can point outside the current search results.
    function revealTarget() {
      if (!input.value) return;
      input.value = "";
      filter();
    }
    document.querySelectorAll(".page-knowledge main a[href^='#']").forEach(function (link) {
      link.addEventListener("click", revealTarget);
    });
    window.addEventListener("hashchange", revealTarget);
    input.addEventListener("input", filter);
    panel.hidden = false;
    filter();
  }

  function initSurvey() {
    var root = document.getElementById("survey-root");
    if (!root) return;
    var form = document.getElementById("reading-survey");
    var articleId = root.dataset.articleId;
    var key = "cee-survey-v2:" + articleId;
    var status = document.getElementById("survey-status");
    var statusEl = document.getElementById("export-status");
    var exportButton = document.getElementById("export-feedback");
    var copyButton = document.getElementById("copy-feedback");
    var attempted = false, canSave = true;

    function refresh() {
      var completed = 0, firstMissing;
      form.querySelectorAll(".survey-item").forEach(function (field) {
        var groups = field.querySelectorAll(".survey-domain");
        var missing = false;
        (groups.length ? groups : [field]).forEach(function (group) {
          var empty = !group.querySelector("input:checked");
          group.classList.toggle("incomplete", attempted && empty);
          if (empty) {
            missing = true;
            if (!firstMissing) firstMissing = group;
          }
        });
        if (!missing) completed++;
      });
      status.textContent = "已填 " + completed + " / 9" +
        (canSave ? "" : " · 无法保存本机草稿");
      return firstMissing;
    }

    function collectFeedbackPayload() {
      attempted = true;
      var missing = refresh();
      if (missing) {
        status.textContent += " · 请补齐标出的项目";
        missing.scrollIntoView({ block: "center" });
        missing.querySelector("input").focus({ preventScroll: true });
        return null;
      }
      var survey = { familiarity: {}, issues: [], changes: [] };
      new FormData(form).forEach(function (value, name) {
        if (name.startsWith("domain-")) survey.familiarity[name.slice(7)] = Number(value);
        else if (name === "issues" || name === "changes") survey[name].push(value);
        else survey[name] = Number(value);
      });
      return {format_version: 2, article_id: articleId,
        exported_at: new Date().toISOString(), survey: survey};
    }

    function choose(input) {
      if (input.type === "checkbox" && input.checked) {
        Array.from(form.elements.namedItem(input.name)).forEach(function (other) {
          if (other !== input && (input.value === "none" || other.value === "none")) {
            other.checked = false;
          }
        });
      }
    }
    try {
      var saved = JSON.parse(localStorage.getItem(key) || "[]");
      form.querySelectorAll("input").forEach(function (input) {
        input.checked = saved.includes(input.name + ":" + input.value);
        choose(input);
      });
    } catch (error) { canSave = false; }
    form.addEventListener("change", function (event) {
      choose(event.target);
      try {
        var selected = Array.from(form.querySelectorAll("input:checked"),
          function (input) { return input.name + ":" + input.value; });
        localStorage.setItem(key, JSON.stringify(selected));
        canSave = true;
      } catch (error) { canSave = false; }
      setStatus(statusEl, "", "info");
      refresh();
    });
    form.addEventListener("reset", function (event) {
      event.preventDefault();
      form.querySelectorAll("input").forEach(function (input) { input.checked = false; });
      try { localStorage.removeItem(key); } catch (error) { canSave = false; }
      attempted = false;
      setStatus(statusEl, "", "info");
      refresh();
    });
    refresh();

    function legacyCopyText(text) {
      return new Promise(function (resolve, reject) {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.top = "0";
        area.style.left = "-9999px";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.focus();
        area.select();
        var copied = false;
        try {
          copied = document.execCommand("copy");
        } catch (error) {
          copied = false;
        }
        document.body.removeChild(area);
        if (copied) {
          resolve();
        } else {
          reject(new Error("copy-command-failed"));
        }
      });
    }

    function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).catch(function () {
          /* Permission denied or focus restrictions: try the legacy path. */
          return legacyCopyText(text);
        });
      }
      return legacyCopyText(text);
    }

    if (exportButton) {
      exportButton.addEventListener("click", function () {
        var payload = collectFeedbackPayload();
        if (!payload) return;
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "feedback-" + (payload.article_id || "article") + ".json";
        anchor.style.display = "none";
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        window.setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
        setStatus(statusEl, "已下载问卷 JSON。", "ok");
      });
    }

    if (copyButton) {
      copyButton.addEventListener("click", function () {
        var payload = collectFeedbackPayload();
        if (!payload) return;
        copyText(JSON.stringify(payload, null, 2)).then(function () {
          setStatus(statusEl, "已复制问卷 JSON。", "ok");
        }).catch(function () {
          setStatus(statusEl, "浏览器未允许写入剪贴板，请改用“下载反馈 JSON”。", "error");
        });
      });
    }


    /* Small public bridge used by community.js (kept separate so this file
       stays strictly local and network-free). */
    window.CognitiveEngine = {
      version: "3.0.0",
      collectFeedback: collectFeedbackPayload,
      setExportStatus: function (message, state) {
        setStatus(statusEl, message, state);
      }
    };
  }

  /* --------------------------------------------------------------------- boot */
  function initVisuals() {
    document.querySelectorAll("figure.visual-explore").forEach(function (figure) {
      var controls = figure.querySelector(".visual-controls");
      var slider = controls.querySelector("input");
      var toggle = controls.querySelector("button");
      var cases = figure.querySelectorAll(".visual-series > li");
      function showCase() {
        var i = Number(slider.value) - 1;
        slider.setAttribute("aria-valuetext", cases[i].querySelector(".visual-label").textContent);
        cases.forEach(function (item, index) {
          item.hidden = !slider.disabled && index !== i;
        });
      }
      slider.addEventListener("input", showCase);
      toggle.addEventListener("click", function () {
        slider.disabled = !slider.disabled;
        toggle.setAttribute("aria-expanded", String(slider.disabled));
        toggle.textContent = slider.disabled ? "逐项查看" : "全部展开";
        showCase();
      });
      showCase();
      controls.hidden = false;
    });
    document.querySelectorAll(".visual-photo img").forEach(function (img) {
      function unavailable() {
        // Keep the caption, credit and file link when a remote thumbnail vanishes.
        img.parentElement.hidden = true;
      }
      img.addEventListener("error", unavailable);
      if (img.complete && !img.naturalWidth) {
        unavailable();
      }
    });
  }

  function init() {
    initSolarPlate();
    initToc();
    initReadingProgress();
    initCitationTitles();
    initVisuals();
    initArchiveFilters();
    initKnowledgeSearch();
    initSurvey();
    renderMath();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
