(function () {
  "use strict";

  var SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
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

        var entry = widgets.get(form);
        if (entry && entry.token) {
          return entry.token;
        }

        return new Promise(function (resolve, reject) {
          var settled = false;
          var timer = setTimeout(function () {
            if (settled) return;
            settled = true;
            reject(new Error("Turnstile timeout"));
          }, 10000);

          function done(token) {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            if (!token) {
              reject(new Error("Empty Turnstile token"));
              return;
            }
            var current = widgets.get(form) || {};
            current.token = token;
            widgets.set(form, current);
            resolve(token);
          }

          try {
            if (entry && typeof entry.widgetId !== "undefined") {
              window.turnstile.reset(entry.widgetId);
              entry.token = "";
              widgets.set(form, entry);
              window.turnstile.execute(entry.widgetId);
              entry.resolve = done;
              entry.reject = function (err) {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                reject(err || new Error("Turnstile failed"));
              };
              return;
            }

            var container = ensureContainer(form);
            container.innerHTML = "";
            var state = {
              token: "",
              resolve: done,
              reject: function (err) {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                reject(err || new Error("Turnstile failed"));
              },
            };

            state.widgetId = window.turnstile.render(container, {
              sitekey: key,
              appearance: "interaction-only",
              callback: function (token) {
                if (state.resolve) state.resolve(token);
              },
              "error-callback": function () {
                if (state.reject) state.reject(new Error("Turnstile error"));
              },
              "expired-callback": function () {
                state.token = "";
              },
            });

            widgets.set(form, state);
            if (typeof window.turnstile.execute === "function") {
              window.turnstile.execute(state.widgetId);
            }
          } catch (err) {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            reject(err);
          }
        });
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

  window.siteTurnstile = {
    getToken: getToken,
    reset: reset,
  };
})();
