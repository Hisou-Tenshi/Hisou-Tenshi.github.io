/* ==========================================================================
   HORIZONS · 学习档案 relay (optional community feedback)
   Loaded only when the renderer provides an enabled `community` mapping.
   Reads its endpoint configuration from the inert JSON block
   #community-config. A tab-bound feedback credential supports browsers
   that block third-party cookies. GitHub tokens remain on the Worker.
   ========================================================================== */
(function () {
  "use strict";

  function readConfig() {
    var holder = document.getElementById("community-config");
    if (!holder) {
      return null;
    }
    var config;
    try {
      config = JSON.parse(holder.textContent || "{}");
    } catch (error) {
      return null;
    }
    if (!config || config.enabled !== true) {
      return null;
    }
    return {
      enabled: true,
      apiBase: String(config.api_base || "").replace(/\/+$/, ""),
      oauthLoginUrl: String(config.oauth_login_url || ""),
      siteOrigin: String(config.site_origin || window.location.origin || "")
    };
  }

  function boot() {
    var config = readConfig();
    if (!config) {
      return;
    }
    var panel = document.getElementById("community-feedback");
    if (!panel) {
      return;
    }
    var submitButton = document.getElementById("community-submit");
    var signinLink = document.getElementById("community-signin");
    var identity = document.getElementById("community-identity");
    var loginLabel = document.getElementById("community-login");
    var avatarInitial = document.getElementById("community-avatar-initial");
    var status = document.getElementById("community-status");
    var sessionToken = "";
    var ticket = new URLSearchParams(window.location.hash.slice(1)).get("cee_ticket");
    if (ticket) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    try {
      var verifier = window.sessionStorage.getItem("cee-login-verifier");
      if (ticket && verifier) {
        window.sessionStorage.removeItem("cee-login-verifier");
        window.sessionStorage.setItem("cee-community-session", ticket + "." + verifier);
      }
      sessionToken = window.sessionStorage.getItem("cee-community-session") || "";
    } catch (error) { /* Cookie authentication is still available. */ }

    var busy = false;
    var authenticated = false;
    var currentLogin = "";

    function endpoint(path) {
      return config.apiBase + path;
    }

    function setPanelStatus(message, state) {
      if (!status) {
        return;
      }
      status.textContent = message;
      if (state) {
        status.setAttribute("data-state", state);
      } else {
        status.removeAttribute("data-state");
      }
    }

    function syncExportStatus(message, state) {
      if (window.CognitiveEngine && typeof window.CognitiveEngine.setExportStatus === "function") {
        window.CognitiveEngine.setExportStatus(message, state);
      }
    }

    /* Sign-in anchor: get the OAuth flow started, then come back to exactly
       this article (fragment stripped so the return target is clean). */
    function setSigninHref(challenge) {
      if (!signinLink) {
        return;
      }
      var base = config.oauthLoginUrl || endpoint("/api/auth/login");
      var current = window.location.href.split("#")[0];
      if (challenge) { current += "#cee_challenge=" + challenge; }
      try {
        var url = new URL(base, window.location.href);
        url.searchParams.set("return_to", current);
        signinLink.setAttribute("href", url.toString());
      } catch (error) {
        var separator = base.indexOf("?") === -1 ? "?" : "&";
        signinLink.setAttribute("href", base + separator + "return_to=" + encodeURIComponent(current));
      }
      signinLink.setAttribute("rel", "nofollow");
    }
    setSigninHref();

    function applySignedOut(message, state) {
      authenticated = false;
      currentLogin = "";
      if (identity) {
        identity.hidden = true;
      }
      if (loginLabel) {
        loginLabel.textContent = "";
      }
      if (signinLink) {
        signinLink.hidden = false;
      }
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "提交到我的学习档案";
      }
      setPanelStatus(message, state || "info");
    }

    function applySignedIn(login) {
      authenticated = true;
      currentLogin = login || "";
      if (identity) {
        identity.hidden = false;
      }
      if (loginLabel) {
        loginLabel.textContent = currentLogin || "GitHub 用户";
      }
      if (avatarInitial) {
        avatarInitial.textContent = (currentLogin || "G").charAt(0).toUpperCase();
      }
      if (signinLink) {
        signinLink.hidden = true;
      }
      if (submitButton && !busy) {
        submitButton.disabled = false;
        submitButton.textContent = "提交到我的学习档案";
      }
      setPanelStatus("已连接学习档案服务（" + (currentLogin || "GitHub") +
        "）。作答先保存在本页，点击提交后才会发送。", "ok");
    }

    function applyPending() {
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "正在提交…";
        submitButton.setAttribute("aria-busy", "true");
      }
      panel.setAttribute("aria-busy", "true");
      setPanelStatus("正在提交到学习档案，请稍候…", "pending");
    }

    function applyPendingDone() {
      if (submitButton) {
        submitButton.removeAttribute("aria-busy");
      }
      panel.removeAttribute("aria-busy");
    }

    function request(path, options) {
      var opts = options || {};
      opts.method = opts.method || "GET";
      opts.credentials = "include";
      opts.headers = opts.headers || {};
      opts.headers["Accept"] = "application/json";
      if (sessionToken) { opts.headers["Authorization"] = "Bearer " + sessionToken; }
      var controller = null;
      if (typeof AbortController === "function") {
        controller = new AbortController();
        opts.signal = controller.signal;
      }
      var timer = window.setTimeout(function () {
        if (controller) {
          controller.abort();
        }
      }, 20000);
      return window.fetch(endpoint(path), opts).then(function (response) {
        window.clearTimeout(timer);
        return response.json().catch(function () { return null; }).then(function (data) {
          return { response: response, data: data || {} };
        });
      }, function (error) {
        window.clearTimeout(timer);
        throw error;
      });
    }

    function describeNetworkFailure(error) {
      if (error && error.name === "AbortError") {
        return "请求超时";
      }
      return "网络连接失败";
    }

    function refreshSession() {
      return request("/api/me", { method: "GET" }).then(function (result) {
        var response = result.response;
        var data = result.data;
        if (response.ok && data && data.authenticated === true) {
          applySignedIn(typeof data.login === "string" ? data.login : "");
        } else if (response.status === 401 || (response.ok && data && data.authenticated === false)) {
          if (sessionToken) {
            sessionToken = "";
            try { window.sessionStorage.removeItem("cee-community-session"); } catch (error) {}
          }
          applySignedOut("尚未登录。请先用 GitHub 登录，再提交到你的学习档案。", "info");
        } else if (response.ok) {
          applySignedOut("尚未登录。请先用 GitHub 登录，再提交到你的学习档案。", "info");
        } else if (response.status === 404) {
          applySignedOut("学习档案接口暂不可用（404）。你仍可下载或复制反馈 JSON，稍后再试。", "error");
        } else {
          applySignedOut("学习档案服务暂时不可用（HTTP " + response.status +
            "）。你仍可下载或复制反馈 JSON。", "error");
        }
      }).catch(function (error) {
        applySignedOut(describeNetworkFailure(error) +
          "，暂时无法确认登录状态。你仍可下载或复制反馈 JSON。", "error");
      });
    }

    function submit() {
      if (busy) {
        return;
      }
      if (!authenticated) {
        applySignedOut("请先用 GitHub 登录，再提交到你的学习档案。", "info");
        return;
      }
      if (!window.CognitiveEngine || typeof window.CognitiveEngine.collectFeedback !== "function") {
        setPanelStatus("页面脚本尚未就绪，请刷新后重试。", "error");
        return;
      }
      var payload = window.CognitiveEngine.collectFeedback();
      var ratings = typeof window.CognitiveEngine.getDifficultyRatings === "function"
        ? window.CognitiveEngine.getDifficultyRatings()
        : null;
      if (ratings && ratings.touched && !ratings.complete) {
        setPanelStatus("两项难度自评只填了 " + ratings.count + " / 2 项。请补齐两项，或清空自评后再提交；你的作答仍在当前页面。", "error");
        return;
      }
      busy = true;
      applyPending();
      request("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (result) {
        var response = result.response;
        var data = result.data;
        busy = false;
        applyPendingDone();
        if (response.status === 401) {
          applySignedOut("登录状态已失效，反馈尚未提交。请重新登录 GitHub 后再提交；你的作答仍保留在本页。", "error");
          return;
        }
        if (!response.ok) {
          var reason = data && typeof data.message === "string" && data.message ? data.message : "";
          if (response.status === 403) {
            applySignedOut("当前 GitHub 账号暂无提交权限，反馈尚未提交。" +
              (reason ? "（" + reason + "）" : "") + " 你的作答仍保留在本页，可下载或复制反馈 JSON。", "error");
            return;
          }
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "重新提交到我的学习档案";
          }
          setPanelStatus("提交失败（HTTP " + response.status + "）" +
            (reason ? "：" + reason : "。") + " 你的作答仍保留在本页，可下载或复制反馈 JSON 后重试。", "error");
          syncExportStatus("提交到学习档案未成功（HTTP " + response.status + "），本地作答仍在；可下载或复制反馈 JSON。", "error");
          return;
        }
        if (!data || data.ok !== true) {
          var rejected = data && typeof data.message === "string" && data.message
            ? data.message
            : "服务端未接受本次反馈。";
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "重新提交到我的学习档案";
          }
          setPanelStatus("提交未成功：" + rejected + " 你的作答仍保留在本页。", "error");
          syncExportStatus("提交到学习档案未成功，但本地作答仍在；可继续下载或复制反馈 JSON。", "error");
          return;
        }
        var feedbackId = data.feedback_id ? String(data.feedback_id) : "";
        var queued = data.queued === true || data.status === "queued" ||
          (typeof data.message === "string" && /queue|queued|入队|排队/i.test(data.message));
        var message;
        if (queued) {
          message = "已安全入队" + (feedbackId ? "（反馈编号 " + feedbackId + "）" : "") +
            "，稍后写入你的学习档案。你的本地作答仍保留在本页，可继续修改、导出或复制 JSON。";
        } else {
          message = "已提交到你的学习档案" + (feedbackId ? "（反馈编号 " + feedbackId + "）" : "") +
            "。你的本地作答仍保留在本页，可继续修改、导出或复制 JSON。";
        }
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "再次提交到我的学习档案";
        }
        panel.setAttribute("data-last-feedback-id", feedbackId);
        setPanelStatus(message, "ok");
        syncExportStatus(message, "ok");
      }).catch(function (error) {
        busy = false;
        applyPendingDone();
        setPanelStatus(describeNetworkFailure(error) +
          "，反馈尚未提交，作答仍保留在本页。可稍后重试，或下载 / 复制反馈 JSON。", "error");
        syncExportStatus("提交到学习档案未成功（网络异常），本地作答仍在；可下载或复制反馈 JSON。", "error");
        if (authenticated && submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "重新提交到我的学习档案";
        }
      });
    }

    if (submitButton) {
      submitButton.addEventListener("click", submit);
    }
    if (signinLink) {
      signinLink.addEventListener("click", async function (event) {
        setPanelStatus("正在前往 GitHub 登录，完成后会回到这篇文章…", "pending");
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) { return; }
        event.preventDefault();
        try {
          var bytes = window.crypto.getRandomValues(new Uint8Array(32));
          var proof = Array.from(bytes, function (n) { return n.toString(16).padStart(2, "0"); }).join("");
          var digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(proof));
          var challenge = btoa(String.fromCharCode.apply(null, new Uint8Array(digest)))
            .replace(/[+]/g, "-").replace(/[/]/g, "_").replace(/=+$/, "");
          window.sessionStorage.setItem("cee-login-verifier", proof);
          setSigninHref(challenge);
        } catch (error) { setSigninHref(); }
        window.location.assign(signinLink.href);
      });
    }

    applySignedOut("正在确认登录状态…", "info");
    refreshSession();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
