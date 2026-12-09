/*
 * Founding 12 sign-up form enhancement.
 *
 * - If SIGNUP_ENDPOINT is empty, this script does nothing and the form posts
 *   to FormSubmit exactly as before (the fallback).
 * - If SIGNUP_ENDPOINT is set to the Google Apps Script web app URL
 *   (https://script.google.com/macros/s/.../exec), the form is sent to it in
 *   the background and a thank-you message replaces the form on the page.
 *   Apps Script saves the row in the "Baruch Scribe Testers" sheet and sends
 *   the branded confirmation email.
 */
(function () {
  var SIGNUP_ENDPOINT = "https://script.google.com/macros/s/AKfycbx2guZ7abDXLmdXFjOluAnshXkjT7MgiUvr7oM-XT6hvcWiA93G7NUkNtPu13tsLDnPsA/exec"; // <- paste the Apps Script /exec URL here (see tester_signup/setup.md)

  if (!SIGNUP_ENDPOINT) return;

  var FIELDS = ["name", "email", "church", "role", "android", "why", "_honey"];

  // One delegated listener on the document. Nothing in the page is touched
  // until the visitor submits, so it can never disturb how the page loads.
  document.addEventListener(
    "submit",
    function (ev) {
      var form = ev.target;
      if (!form || !form.matches || !form.matches('form[action^="https://formsubmit.co/"]')) return;
      ev.preventDefault();

      var button = form.querySelector('button[type="submit"]');
      var errorEl = form.querySelector("[data-bs-error]");
      if (!errorEl) {
        errorEl = document.createElement("p");
        errorEl.setAttribute("role", "alert");
        errorEl.setAttribute("data-bs-error", "1");
        errorEl.style.cssText = "display:none;margin:0;font-size:14px;color:#9b2c2c;";
        if (button) button.parentNode.insertBefore(errorEl, button);
      }
      errorEl.style.display = "none";

      var data = new URLSearchParams();
      FIELDS.forEach(function (n) {
        var field = form.elements[n];
        if (!field) return;
        if (n === "android") {
          var checked = form.querySelector('input[name="android"]:checked');
          data.append(n, checked ? checked.value : "");
        } else {
          data.append(n, field.value || "");
        }
      });
      data.append("source", "baruchscribe.com");

      var name = (form.elements["name"].value || "").trim();
      var email = (form.elements["email"].value || "").trim();

      // Honeypot filled: a bot. Look successful, send nothing.
      if (form.elements["_honey"] && form.elements["_honey"].value) {
        showThanks(form, name, email);
        return;
      }

      var originalLabel = button ? button.textContent : "";
      if (button) {
        button.disabled = true;
        button.textContent = "Sending\u2026";
      }

      // no-cors: the browser sends the POST but we cannot read the reply.
      // A resolved promise means the request went out; a rejection means a
      // network failure.
      fetch(SIGNUP_ENDPOINT, { method: "POST", mode: "no-cors", body: data })
        .then(function () {
          showThanks(form, name, email);
        })
        .catch(function () {
          if (button) {
            button.disabled = false;
            button.textContent = originalLabel;
          }
          errorEl.textContent =
            "Sorry, that didn\u2019t go through. Please check your connection and try again.";
          errorEl.style.display = "block";
        });
    },
    true
  );

  function el(tag, css, text) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text) e.textContent = text;
    return e;
  }

  function showThanks(form, name, email) {
    var first = (name.split(/\s+/)[0] || "").trim();
    var box = el(
      "div",
      "border:1px solid rgba(157,182,201,.4);border-radius:8px;background:#fff;padding:32px;color:#324E66;"
    );
    box.setAttribute("role", "status");
    box.setAttribute("tabindex", "-1");
    box.appendChild(el("p", "margin:0 0 8px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#4d6982;font-weight:500;", "Request received"));
    box.appendChild(el("h3", "margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;font-weight:400;", first ? "Thank you, " + first + "." : "Thank you."));
    box.appendChild(el("p", "margin:0 0 16px;line-height:1.6;", "Your request for the Founding 12 is in. We\u2019ll reply to every request personally, so there is nothing else you need to do right now."));
    var p2 = el("p", "margin:0 0 16px;line-height:1.6;");
    p2.appendChild(document.createTextNode("A confirmation is on its way to "));
    p2.appendChild(el("strong", "", email || "your inbox"));
    p2.appendChild(document.createTextNode(". If you don\u2019t see it in a few minutes, check your spam folder."));
    box.appendChild(p2);
    box.appendChild(el("p", "margin:0;line-height:1.6;color:#4d6982;font-size:14px;", "Your answers go only to the Baruch Scribe team. We use them to reply to you and to keep a private list of testers. No tracking, no mailing list."));
    form.style.display = "none";
    form.parentNode.insertBefore(box, form.nextSibling);
    try { box.focus(); box.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
  }

})();
