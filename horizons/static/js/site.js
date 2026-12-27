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
  var PLATE_CX = 268;
  var PLATE_CY = 336;

  function solarNoonAltitude(date) {
    var startOfYear = new Date(date.getFullYear(), 0, 0);
    var dayIndex = Math.floor((date - startOfYear) / 86400000);
    var declDeg = 23.44 * Math.sin((2 * Math.PI * (284 + dayIndex)) / 365);
    var altitude = 90 - Math.abs(SHANGHAI_LAT - declDeg);
    return Math.max(5, Math.min(89, altitude));
  }

  function initSolarPlate() {
    var plates = document.querySelectorAll(".plate-svg[data-solar-plate]");
    if (!plates.length) {
      return;
    }
    var altitude = solarNoonAltitude(new Date());
    var rad = (altitude * Math.PI) / 180;
    var cosA = Math.cos(rad);
    var sinA = Math.sin(rad);
    var x0 = PLATE_CX + 66 * cosA;
    var y0 = PLATE_CY - 66 * sinA;
    var x1 = PLATE_CX + 208 * cosA;
    var y1 = PLATE_CY - 208 * sinA;
    var ax = PLATE_CX + 118 * cosA;
    var ay = PLATE_CY - 118 * sinA;
    var arcD = "M" + (PLATE_CX + 118) + " " + PLATE_CY +
      "A118 118 0 0 0 " + ax.toFixed(1) + " " + ay.toFixed(1);

    [].forEach.call(plates, function (svg) {
      var line = svg.querySelector(".js-solar-line");
      var arc = svg.querySelector(".js-solar-arc");
      var dot = svg.querySelector(".js-solar-target");
      var title = svg.querySelector(".js-solar-title");
      var value = svg.querySelector(".js-solar-value");
      var meta = svg.querySelector(".js-solar-meta");
      if (line) {
        line.setAttribute("x1", x0.toFixed(1));
        line.setAttribute("y1", y0.toFixed(1));
        line.setAttribute("x2", x1.toFixed(1));
        line.setAttribute("y2", y1.toFixed(1));
      }
      if (arc) {
        arc.setAttribute("d", arcD);
      }
      if (dot) {
        dot.setAttribute("cx", x1.toFixed(1));
        dot.setAttribute("cy", y1.toFixed(1));
      }
      // Label block sits along a parallel offset of the ray (r=149, +42 normal toward
      // zenith): solver-verified to stay inside the inner limb and clear of degree labels.
      var bx = PLATE_CX + 149 * cosA - 42 * sinA;
      var by = PLATE_CY - 149 * sinA - 42 * cosA;
      if (title) {
        title.setAttribute("x", bx.toFixed(1));
        title.setAttribute("y", (by - 6).toFixed(1));
      }
      if (value) {
        value.setAttribute("x", bx.toFixed(1));
        value.setAttribute("y", (by + 11).toFixed(1));
        value.textContent = "h ≈ " + altitude.toFixed(1) + "°";
      }
      if (meta) {
        meta.textContent = "上海 31.23°N · 正午 " + altitude.toFixed(1) + "°";
      }
      svg.setAttribute("aria-label",
        "地平观测图：面向东方的观测视角，左北 N、右南 S；量角天球仪上朱红半日升于水平基准线；" +
        "沿半径引出的直虚线表示按上海纬度 31.23°N 与今日日期近似计算的正午太阳高度角，约 " +
        altitude.toFixed(1) + " 度。");
    });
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
          ignoredClasses: ["toc-list", "toc-summary", "reading-figure"]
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
    var checkButton = document.getElementById("check-answers");
    var checkResultEl = document.getElementById("check-result");
    var ratingStatusEl = document.getElementById("difficulty-status");
    var ratingInputs = [].slice.call(quizRoot.querySelectorAll('input[data-role="difficulty-rating"]'));
    var checked = false;
    var answerStorageKey = "cee-quiz-v1:" + articleId;

    function readSavedAnswers() {
      try {
        var raw = window.localStorage.getItem(answerStorageKey);
        var saved = raw ? JSON.parse(raw) : null;
        return saved && saved.version === 1 && saved.questions && typeof saved.questions === "object"
          ? saved : null;
      } catch (error) {
        return null;
      }
    }

    function saveAnswers() {
      try {
        var questions = Object.create(null);
        items.forEach(function (item) {
          var questionId = item.getAttribute("data-question-id");
          var confidence = item.querySelector('input[data-role="confidence"]:checked');
          questions[questionId] = {
            selected: optionInputs(item).filter(function (input) { return input.checked; })
              .map(function (input) { return input.value; }),
            confidence: confidence ? confidence.value : "sure"
          };
        });
        var ratings = {};
        ratingInputs.forEach(function (input) {
          if (input.checked) { ratings[input.getAttribute("data-dimension")] = input.value; }
        });
        window.localStorage.setItem(answerStorageKey, JSON.stringify({
          version: 1, savedAt: Date.now(), questions: questions, ratings: ratings
        }));
      } catch (error) { /* Private browsing or storage limits must not break the quiz. */ }
    }

    var savedAnswers = readSavedAnswers();

    function optionInputs(item) {
      return [].slice.call(item.querySelectorAll('input[data-role="option"]'));
    }

    function selectedIds(item) {
      return optionInputs(item)
        .filter(function (input) { return input.checked && !input.disabled; })
        .map(function (input) { return input.value; });
    }

    function confidenceState(item) {
      var input = item.querySelector('input[data-role="confidence"]:checked');
      return input ? input.value : "sure";
    }

    function shuffled(list) {
      var copy = list.slice();
      for (var i = copy.length - 1; i > 0; i -= 1) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    /* A fresh browser-side shuffle on every page load. option_id and
       data-correct travel with the input; letters and analyses are re-matched
       from option_id so the visible ordering stays internally consistent. */
    function shuffleItemOptions(item) {
      var optionWrap = item.querySelector(".quiz-options");
      if (!optionWrap) {
        return;
      }
      var labels = [].slice.call(optionWrap.querySelectorAll(".quiz-option"));
      if (labels.length < 2) {
        return;
      }
      shuffled(labels).forEach(function (label, index) {
        var key = label.querySelector(".quiz-option-key");
        if (key) {
          key.textContent = String.fromCharCode(65 + index);
        }
        optionWrap.appendChild(label);
      });
      var noteList = item.querySelector(".option-note-list");
      if (noteList) {
        var order = {};
        optionInputs(item).forEach(function (input, index) {
          order[input.value] = index;
        });
        var notes = [].slice.call(noteList.querySelectorAll(".option-note"));
        notes.sort(function (a, b) {
          var ai = order[a.getAttribute("data-option-id")];
          var bi = order[b.getAttribute("data-option-id")];
          return (typeof ai === "number" ? ai : 99) - (typeof bi === "number" ? bi : 99);
        });
        notes.forEach(function (note, index) {
          var key = note.querySelector(".option-note-key");
          if (key) {
            key.textContent = String.fromCharCode(65 + index) + ".";
          }
          noteList.appendChild(note);
        });
      }
    }

    function ratingValue(dimension) {
      var input = ratingInputs.filter(function (candidate) {
        return candidate.getAttribute("data-dimension") === dimension && candidate.checked;
      })[0];
      return input ? parseInt(input.value, 10) : null;
    }

    function collectDifficulty() {
      var knowledge = ratingValue("knowledge");
      var language = ratingValue("language");
      var count = (knowledge === null ? 0 : 1) + (language === null ? 0 : 1);
      return {
        knowledge: knowledge,
        language: language,
        count: count,
        touched: count > 0,
        complete: knowledge !== null && language !== null
      };
    }

    function updateRatingStatus() {
      if (!ratingStatusEl) {
        return;
      }
      var state = collectDifficulty();
      if (!state.touched) {
        ratingStatusEl.textContent = "尚未填写（可跳过）。";
        ratingStatusEl.removeAttribute("data-state");
      } else if (!state.complete) {
        ratingStatusEl.textContent = "已填 " + state.count + " / 2 项；两项都选后才会随反馈 JSON 提交（不影响本页判卷）。";
        ratingStatusEl.setAttribute("data-state", "pending");
      } else {
        ratingStatusEl.textContent = "已完成 2 / 2 项自评，将随反馈 JSON 提交。";
        ratingStatusEl.setAttribute("data-state", "ok");
      }
    }

    function partialRatingNote() {
      var state = collectDifficulty();
      return state.touched && !state.complete
        ? " 注意：难度自评只填了 " + state.count + " / 2 项，未写入 JSON；补齐两项或清空后再导出。"
        : "";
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

    function hideCheckedView() {
      checked = false;
      items.forEach(function (item) {
        item.querySelectorAll(".quiz-option, .option-note").forEach(function (node) {
          node.classList.remove("is-correct-answer");
          node.classList.remove("is-wrong-selected");
        });
        var result = item.querySelector('[data-role="item-result"]');
        if (result) {
          result.hidden = true;
          result.textContent = "";
          result.removeAttribute("data-state");
        }
        var analysis = item.querySelector('[data-role="analysis"]');
        if (analysis) {
          analysis.hidden = true;
        }
      });
      if (checkResultEl) {
        checkResultEl.textContent = "";
        checkResultEl.removeAttribute("data-state");
      }
      if (checkButton) {
        checkButton.textContent = "查看结果与解析（仅本页）";
      }
    }

    function gradeItem(item) {
      var state = confidenceState(item);
      var unknown = UNKNOWN_STATES.indexOf(state) !== -1;
      var selected = selectedIds(item);
      var inputs = optionInputs(item);
      var letters = {};
      inputs.forEach(function (input) {
        var label = input.closest(".quiz-option");
        var key = label ? label.querySelector(".quiz-option-key") : null;
        letters[input.value] = key ? key.textContent.trim() : "";
      });
      var correctIds = inputs
        .filter(function (input) { return input.getAttribute("data-correct") === "true"; })
        .map(function (input) { return input.value; });
      var attempted = !unknown && selected.length > 0;
      var exact = attempted && selected.length === correctIds.length &&
        selected.every(function (id) { return correctIds.indexOf(id) !== -1; });

      var message;
      if (unknown) {
        message = "已标记为完全不会（不计入本页得分）。";
      } else if (!attempted) {
        message = "未作答（不计入本页得分）。";
      } else if (exact) {
        message = "✓ 回答正确。";
      } else {
        var allSelectedCorrect = selected.every(function (id) { return correctIds.indexOf(id) !== -1; });
        var allCorrectSelected = correctIds.every(function (id) { return selected.indexOf(id) !== -1; });
        if (allSelectedCorrect && selected.length < correctIds.length) {
          message = "× 少选了正确答案。";
        } else if (allCorrectSelected && selected.length > correctIds.length) {
          message = "× 多选了选项。";
        } else {
          message = "× 回答错误。";
        }
      }
      if (state === "guessing" && attempted) {
        message += " 拿不准：不计入学习档案的掌握度提升。";
      }
      var result = item.querySelector('[data-role="item-result"]');
      if (result) {
        result.hidden = false;
        result.textContent = message;
        result.setAttribute("data-state", exact ? "correct" : (attempted ? "wrong" : "neutral"));
      }
      inputs.forEach(function (input) {
        var label = input.closest(".quiz-option");
        if (!label) {
          return;
        }
        if (input.getAttribute("data-correct") === "true") {
          label.classList.add("is-correct-answer");
        } else if (input.checked) {
          label.classList.add("is-wrong-selected");
        }
      });
      item.querySelectorAll(".option-note").forEach(function (note) {
        var optionId = note.getAttribute("data-option-id");
        if (note.getAttribute("data-correct") === "true") {
          note.classList.add("is-correct-answer");
        } else if (selected.indexOf(optionId) !== -1) {
          note.classList.add("is-wrong-selected");
        }
      });
      var lettersEl = item.querySelector('[data-role="correct-letters"]');
      if (lettersEl) {
        lettersEl.textContent = correctIds.map(function (id) { return letters[id]; })
          .filter(Boolean).join("、");
      }
      var analysis = item.querySelector('[data-role="analysis"]');
      if (analysis) {
        analysis.hidden = false;
      }
      return { attempted: attempted, correct: exact, flagged: unknown };
    }

    function checkAnswers() {
      if (!checkButton) {
        return;
      }
      if (checked) {
        hideCheckedView();
        return;
      }
      var touched = 0;
      items.forEach(function (item) {
        var state = confidenceState(item);
        var hasSelection = selectedIds(item).length > 0;
        if (state !== "sure" || hasSelection) {
          touched += 1;
        }
      });
      if (touched === 0) {
        hideCheckedView();
        if (checkResultEl) {
          checkResultEl.textContent = "还没有可判卷的作答。请先作答至少一题，或把不会的题标记为完全不会，再点击查看。答案与解析不会提前显示。";
          checkResultEl.setAttribute("data-state", "info");
        }
        return;
      }
      /* Once the final check is requested, every question reveals its answer
         and analysis. Unanswered items are explicitly marked as not counted. */
      var attempted = 0;
      var correct = 0;
      var flagged = 0;
      items.forEach(function (item) {
        var graded = gradeItem(item);
        if (graded.attempted) {
          attempted += 1;
          if (graded.correct) {
            correct += 1;
          }
        }
        if (graded.flagged) {
          flagged += 1;
        }
      });
      checked = true;
      checkButton.textContent = "收起结果与解析";
      if (checkResultEl) {
        if (attempted === 0) {
          checkResultEl.textContent = "本页判卷：暂无可判分题目（" + flagged + " 题标记为完全不会）。正确答案与解析已在本页展开；没有上传任何内容。";
          checkResultEl.setAttribute("data-state", "info");
        } else {
          checkResultEl.textContent = "本页判卷：答对 " + correct + " / " + attempted + " 题" +
            (flagged ? "，另有 " + flagged + " 题标记为完全不会" : "") +
            "。仅在本页显示，没有上传；修改作答后可重新检查。";
          checkResultEl.setAttribute("data-state", correct === attempted ? "ok" : "info");
        }
      }
    }

    items.forEach(function (item) {
      shuffleItemOptions(item);
      var saved = savedAnswers && savedAnswers.questions[item.getAttribute("data-question-id")];
      if (saved && Array.isArray(saved.selected)) {
        optionInputs(item).forEach(function (input) {
          input.checked = saved.selected.indexOf(input.value) !== -1;
        });
        item.querySelectorAll('input[data-role="confidence"]').forEach(function (input) {
          if (input.value === saved.confidence) { input.checked = true; }
        });
      }
      var confidenceInputs = [].slice.call(item.querySelectorAll('input[data-role="confidence"]'));
      confidenceInputs.forEach(function (input) {
        input.addEventListener("change", function () {
          syncItem(item);
          saveAnswers();
          if (checked) {
            hideCheckedView();
          }
        });
      });
      optionInputs(item).forEach(function (input) {
        input.addEventListener("change", function () {
          updateCount();
          saveAnswers();
          if (checked) {
            hideCheckedView();
          }
        });
      });
      syncItem(item);
    });
    ratingInputs.forEach(function (input) {
      input.addEventListener("change", function () { updateRatingStatus(); saveAnswers(); });
      if (savedAnswers && savedAnswers.ratings && savedAnswers.ratings[input.getAttribute("data-dimension")] === input.value) {
        input.checked = true;
      }
    });
    if (checkButton) {
      checkButton.addEventListener("click", checkAnswers);
    }
    updateRatingStatus();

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
      var payload = {
        format_version: 1,
        article_id: articleId,
        exported_at: new Date().toISOString(),
        responses: responses
      };
      var ratings = collectDifficulty();
      if (ratings.complete) {
        payload.difficulty_ratings = {
          knowledge_difficulty: ratings.knowledge,
          language_difficulty: ratings.language
        };
      }
      return payload;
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
        var note = partialRatingNote();
        if (total === 0) {
          setStatus(statusEl, "当前还没有作答或标记，已导出空反馈文件（responses 为空）。" + note, note ? "info" : "ok");
        } else {
          setStatus(statusEl, "已生成反馈 JSON，共 " + total + " 条作答记录。" + note, note ? "info" : "ok");
        }
      });
    }

    if (copyButton) {
      copyButton.addEventListener("click", function () {
        var payload = collectFeedbackPayload();
        copyText(JSON.stringify(payload, null, 2)).then(function () {
          var total = payload.responses.length;
          var note = partialRatingNote();
          setStatus(statusEl, (total === 0
            ? "当前还没有作答或标记，已复制空反馈 JSON（responses 为空）。"
            : "已复制反馈 JSON，共 " + total + " 条作答记录。") + note, note ? "info" : "ok");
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
      getDifficultyRatings: collectDifficulty,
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
    initReadingTime();
    initReadingProgress();
    initCitationTitles();
    initVisuals();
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
