/* ==========================================================================
   HORIZONS · 认知演化引擎 — local-only reading interactions.
   This file performs no network requests. OAuth / community submission lives
   in static/js/community.js and is loaded only when the site enables it.
   ========================================================================== */
(function () {
  "use strict";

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
      document.getElementById("article-body"),
      document.getElementById("quiz-root")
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
          ignoredClasses: ["toc-list", "toc-summary"]
        });
      } catch (error) {
        /* A malformed formula must never break reading interactions. */
      }
    });
  }

  /* ------------------------------------------------------------ reading time */
  function initReadingTime() {
    var body = document.getElementById("article-body");
    var target = document.querySelector("[data-reading-time]");
    if (!body || !target) {
      return;
    }
    var characters = (body.textContent || "").replace(/\s+/g, "").length;
    if (!characters) {
      return;
    }
    var minutes = Math.max(1, Math.round(characters / 380));
    target.textContent = String(minutes);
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
    }
    if (discipline) {
      discipline.addEventListener("change", applyFilters);
    }
    applyFilters();
  }

  /* ------------------------------------------------- quiz & local feedback */
  var UNKNOWN_STATES = ["unknown_unreadable", "unknown_unsolvable"];

  function initQuiz() {
    var quizRoot = document.getElementById("quiz-root");
    if (!quizRoot) {
      return;
    }
    var articleId = quizRoot.getAttribute("data-article-id") || "";
    var items = [].slice.call(quizRoot.querySelectorAll(".quiz-item[data-question-id]"));
    var countEl = document.getElementById("quiz-count");
    var exportButton = document.getElementById("export-feedback");
    var copyButton = document.getElementById("copy-feedback");
    var statusEl = document.getElementById("export-status");

    function optionInputs(item) {
      return [].slice.call(item.querySelectorAll('input[data-role="option"]'));
    }

    function selectedIds(item) {
      return optionInputs(item)
        .filter(function (input) { return input.checked && !input.disabled; })
        .map(function (input) { return input.value; });
    }

    function confidenceState(item) {
      var checked = item.querySelector('input[data-role="confidence"]:checked');
      return checked ? checked.value : "sure";
    }

    function updateCount() {
      if (!countEl) {
        return;
      }
      var answered = 0;
      var flagged = 0;
      items.forEach(function (item) {
        var state = confidenceState(item);
        if (state !== "sure") {
          flagged += 1;
        } else if (selectedIds(item).length > 0) {
          answered += 1;
        }
      });
      countEl.textContent = "已作答 " + answered + " / " + items.length + " 题 · 另有 " + flagged + " 题标记为拿不准或完全不会";
    }

    function syncItem(item) {
      var state = confidenceState(item);
      var unknown = UNKNOWN_STATES.indexOf(state) !== -1;
      optionInputs(item).forEach(function (input) {
        if (unknown) {
          input.checked = false;
        }
        input.disabled = unknown;
      });
      item.setAttribute("data-answer-state", state);
      updateCount();
    }

    items.forEach(function (item) {
      var confidenceInputs = [].slice.call(item.querySelectorAll('input[data-role="confidence"]'));
      confidenceInputs.forEach(function (input) {
        input.addEventListener("change", function () {
          syncItem(item);
        });
      });
      optionInputs(item).forEach(function (input) {
        input.addEventListener("change", updateCount);
      });
      syncItem(item);
    });

    /* The exact FeedbackSubmission JSON schema shared with the CLI and the
       optional community relay. Only answered or flagged questions are sent. */
    function collectFeedbackPayload() {
      var responses = [];
      items.forEach(function (item) {
        var questionId = item.getAttribute("data-question-id") || "";
        if (!questionId) {
          return;
        }
        var state = confidenceState(item);
        var selected = state === "sure" || state === "guessing" ? selectedIds(item) : [];
        if (state !== "sure" || selected.length > 0) {
          responses.push({
            question_id: questionId,
            confidence_state: state,
            selected_option_ids: selected
          });
        }
      });
      return {
        format_version: 1,
        article_id: articleId,
        exported_at: new Date().toISOString(),
        responses: responses
      };
    }

    function payloadText() {
      return JSON.stringify(collectFeedbackPayload(), null, 2);
    }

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
        var total = payload.responses.length;
        if (total === 0) {
          setStatus(statusEl, "当前还没有作答或标记，已导出空反馈文件（responses 为空）。", "info");
        } else {
          setStatus(statusEl, "已生成反馈 JSON，共 " + total + " 条作答记录。", "ok");
        }
      });
    }

    if (copyButton) {
      copyButton.addEventListener("click", function () {
        var payload = collectFeedbackPayload();
        copyText(JSON.stringify(payload, null, 2)).then(function () {
          var total = payload.responses.length;
          setStatus(statusEl, total === 0
            ? "当前还没有作答或标记，已复制空反馈 JSON（responses 为空）。"
            : "已复制反馈 JSON，共 " + total + " 条作答记录。", "ok");
        }).catch(function () {
          setStatus(statusEl, "浏览器未允许写入剪贴板，请改用“下载反馈 JSON”。", "error");
        });
      });
    }

    updateCount();

    /* Small public bridge used by community.js (kept separate so this file
       stays strictly local and network-free). */
    window.CognitiveEngine = {
      version: "2.0.0",
      collectFeedback: collectFeedbackPayload,
      setExportStatus: function (message, state) {
        setStatus(statusEl, message, state);
      }
    };
  }

  /* --------------------------------------------------------------------- boot */
  function init() {
    initToc();
    initReadingTime();
    initReadingProgress();
    initCitationTitles();
    initArchiveFilters();
    initQuiz();
    renderMath();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
