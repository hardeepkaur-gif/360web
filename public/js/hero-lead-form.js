(function () {
  "use strict";

  var form = document.getElementById("heroLeadForm");
  if (!form) return;

  var success = document.getElementById("heroLeadSuccess");
  var submitBtn = document.getElementById("heroLeadSubmit");
  var defaultBtnHtml = submitBtn ? submitBtn.innerHTML : "";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var fd = new FormData(form);
    var payload = {
      formType: "lead",
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      services: String(fd.get("services") || "").trim(),
      hp_ref_x7: String(fd.get("hp_ref_x7") || "").trim(),
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Verifying…";
    }

    var turnstile =
      window.siteTurnstile && typeof window.siteTurnstile.getToken === "function"
        ? window.siteTurnstile
        : null;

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
        if (submitBtn) submitBtn.textContent = "Sending…";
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
          if (data.warning) throw new Error("Email could not be sent. Please try again or call us.");
          return data;
        });
      })
      .then(function () {
        window.location.href = "/thank-you";
      })
      .catch(function (err) {
        window.alert(err.message || "Something went wrong. Please try again.");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = defaultBtnHtml;
        }
      })
      .finally(function () {
        if (turnstile && typeof turnstile.reset === "function") {
          turnstile.reset(form);
        }
      });
  });
})();
