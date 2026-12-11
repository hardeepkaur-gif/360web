(function () {
  "use strict";

  var form = document.getElementById("cs-audit-form");
  if (!form) return;

  // Ensure honeypot exists without touching the real "website" input.
  if (!form.querySelector('input[name="hp_ref_x7"]')) {
    var hp = document.createElement("div");
    hp.className = "form-hp";
    hp.setAttribute("aria-hidden", "true");
    hp.setAttribute(
      "style",
      "position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden;",
    );
    hp.innerHTML =
      '<label for="cs-audit-hp-ref-x7">Website</label>' +
      '<input type="text" name="hp_ref_x7" id="cs-audit-hp-ref-x7" value="" tabindex="-1" autocomplete="off" />';
    form.insertBefore(hp, form.firstChild);
  }

  var btn = document.getElementById("cs-audit-submit");
  var ok = document.getElementById("cs-audit-ok");
  var err = document.getElementById("cs-audit-err");
  var defaultHtml = btn ? btn.innerHTML : "";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (ok) ok.hidden = true;
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }

    var fd = new FormData(form);
    var website = String(fd.get("website") || "").trim();
    var message = String(fd.get("message") || "").trim();
    if (!message) {
      message = "Free audit request from Real Estate Agents London case study.";
    }
    if (website) message += "\n\nWebsite: " + website;

    if (btn) {
      btn.disabled = true;
      btn.textContent = "Verifying…";
    }

    var turnstile =
      window.siteTurnstile && typeof window.siteTurnstile.getToken === "function"
        ? window.siteTurnstile
        : null;

    var payload = {
      formType: "contact",
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      company: website,
      message: message,
      hp_ref_x7: String(fd.get("hp_ref_x7") || "").trim(),
    };

    Promise.resolve()
      .then(function () {
        return turnstile ? turnstile.getToken(form) : "";
      })
      .then(function (token) {
        if (window.__TURNSTILE_SITE_KEY__ && !token) {
          throw new Error(
            "Verification could not load. Please refresh and try again.",
          );
        }
        if (btn) btn.textContent = "Sending…";
        payload.turnstileToken = token || "";
        return fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      })
      .then(function (res) {
        return res.json().then(function (data) {
          if (!res.ok) throw new Error(data.error || "Failed to send. Please try again.");
          return data;
        });
      })
      .then(function () {
        form.reset();
        if (ok) ok.hidden = false;
      })
      .catch(function (error) {
        if (err) {
          err.textContent = error.message || "Something went wrong. Please try again.";
          err.hidden = false;
        }
      })
      .finally(function () {
        if (turnstile && typeof turnstile.reset === "function") {
          turnstile.reset(form);
        }
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = defaultHtml;
        }
      });
  });
})();
