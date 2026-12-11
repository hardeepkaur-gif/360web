(function () {
  "use strict";

  var SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  var TOKEN_MAX_AGE_MS = 4 * 60 * 1000;
  var ATTEMPT_TIMEOUT_MS = 30000;
  var scriptPromise = null;
  var widgets = new WeakMap();

  function siteKey() {
    try {
      return String(window.__TURNSTILE_SITE_KEY__ || "").trim();
    } catch (_) {
      return "";
    }
  }

  function loadScript() {
    if (window.turnstile && typeof window.turnstile.render === "function") {
      return Promise.resolve();
    }
    if (scriptPromise) return scriptPromise;

    scriptPromise = new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[data-turnstile-api="1"]');
      if (existing) {
        existing.addEventListener("load", function () {
          resolve();
        });
        existing.addEventListener("error", function () {
          reject(new Error("Turnstile script failed to load"));
        });
        if (window.turnstile) resolve();
        return;
      }

      var s = document.createElement("script");
      s.src = SCRIPT_URL;
      s.async = true;
      s.defer = true;
      s.dataset.turnstileApi = "1";
      s.onload = function () {
        resolve();
      };
      s.onerror = function () {
        reject(new Error("Turnstile script failed to load"));
      };
      document.head.appendChild(s);
    }).catch(function (err) {
      scriptPromise = null;
      throw err;
    });

    return scriptPromise;
  }

  function ensureContainer(form) {
    var el = form.querySelector("[data-turnstile-slot]");
    if (el) return el;
    el = document.createElement("div");
    el.setAttribute("data-turnstile-slot", "1");
    form.appendChild(el);
    return el;
  }

  function freshToken(entry) {
    if (!entry || !entry.token || !entry.tokenAt) return "";
    if (Date.now() - entry.tokenAt > TOKEN_MAX_AGE_MS) {
      entry.token = "";
      entry.tokenAt = 0;
      return "";
    }
    return entry.token;
  }

  function ensureWidget(form, key) {
    var entry = widgets.get(form);
    if (entry && typeof entry.widgetId !== "undefined") return entry;

    var container = ensureContainer(form);
    container.innerHTML = "";

    entry = {
      widgetId: undefined,
      token: "",
      tokenAt: 0,
      inFlight: null,
      executing: false,
      hasRun: false,
      waiters: [],
    };

    entry.widgetId = window.turnstile.render(container, {
      sitekey: key,
      appearance: "interaction-only",
      execution: "execute",
      callback: function (token) {
        entry.executing = false;
        entry.token = token || "";
        entry.tokenAt = entry.token ? Date.now() : 0;
        var waiters = entry.waiters.splice(0, entry.waiters.length);
        waiters.forEach(function (w) {
          if (entry.token) w.resolve(entry.token);
          else w.reject(new Error("Empty Turnstile token"));
        });
        entry.inFlight = null;
      },
      "error-callback": function () {
        entry.executing = false;
        entry.token = "";
        entry.tokenAt = 0;
        var waiters = entry.waiters.splice(0, entry.waiters.length);
        waiters.forEach(function (w) {
          w.reject(new Error("Turnstile error"));
        });
        entry.inFlight = null;
      },
      "expired-callback": function () {
        entry.token = "";
        entry.tokenAt = 0;
      },
      "timeout-callback": function () {
        entry.executing = false;
        entry.token = "";
        entry.tokenAt = 0;
        var waiters = entry.waiters.splice(0, entry.waiters.length);
        waiters.forEach(function (w) {
          w.reject(new Error("Turnstile timeout"));
        });
        entry.inFlight = null;
      },
    });

    widgets.set(form, entry);
    return entry;
  }

  function runExecute(entry) {
    if (entry.executing) return;
    entry.executing = true;
    entry.token = "";
    entry.tokenAt = 0;
    try {
      // Reuse path: reset first, then a single execute().
      if (entry.hasRun) {
        window.turnstile.reset(entry.widgetId);
      }
      entry.hasRun = true;
      window.turnstile.execute(entry.widgetId);
    } catch (err) {
      entry.executing = false;
      throw err;
    }
  }

  function getToken(form) {
    var key = siteKey();
    if (!key || !form) {
      return Promise.resolve("");
    }

    return loadScript()
      .then(function () {
        if (!window.turnstile || typeof window.turnstile.render !== "function") {
          throw new Error("Turnstile unavailable");
        }

        var entry = ensureWidget(form, key);
        var cached = freshToken(entry);
        if (cached) return cached;

        if (entry.inFlight) return entry.inFlight;

        entry.inFlight = new Promise(function (resolve, reject) {
          var settled = false;
          var timer = setTimeout(function () {
            if (settled) return;
            settled = true;
            entry.executing = false;
            entry.inFlight = null;
            entry.waiters = entry.waiters.filter(function (w) {
              return w.resolve !== resolve;
            });
            reject(new Error("Turnstile timeout"));
          }, ATTEMPT_TIMEOUT_MS);

          entry.waiters.push({
            resolve: function (token) {
              if (settled) return;
              settled = true;
              clearTimeout(timer);
              resolve(token);
            },
            reject: function (err) {
              if (settled) return;
              settled = true;
              clearTimeout(timer);
              reject(err || new Error("Turnstile failed"));
            },
          });

          try {
            runExecute(entry);
          } catch (err) {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            entry.inFlight = null;
            reject(err);
          }
        });

        return entry.inFlight;
      })
      .catch(function () {
        return "";
      });
  }

  function reset(form) {
    if (!form) return;
    var entry = widgets.get(form);
    if (!entry) return;
    entry.token = "";
    entry.tokenAt = 0;
    entry.inFlight = null;
    entry.executing = false;
    entry.waiters = [];
    try {
      if (
        window.turnstile &&
        typeof window.turnstile.reset === "function" &&
        typeof entry.widgetId !== "undefined"
      ) {
        window.turnstile.reset(entry.widgetId);
      }
    } catch (_) {
      /* ignore */
    }
  }

  function bindPrefetch(form) {
    if (!form || form.dataset.turnstilePrefetchBound === "1") return;
    form.dataset.turnstilePrefetchBound = "1";

    function prefetch() {
      if (!siteKey()) return;
      getToken(form);
    }

    form.addEventListener("focusin", prefetch, { once: false });
    form.addEventListener("input", prefetch, { once: false });
  }

  function watchForms() {
    var forms = document.querySelectorAll(
      "#heroLeadForm, #contactForm, #simpleContactForm, #cs-audit-form",
    );
    for (var i = 0; i < forms.length; i++) bindPrefetch(forms[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchForms, { once: true });
  } else {
    watchForms();
  }

  window.siteTurnstile = {
    getToken: getToken,
    reset: reset,
    bindPrefetch: bindPrefetch,
  };
})();
