/* Release splash logic.
   Shows the splash once a day per visitor: closing it hides it for
   24 hours, then it can show again on a later visit. A successful
   signup hides it for good, since that visitor is already on the list.
   Signups post to FormSubmit, which emails each address to the DayLink
   inbox under the subject "DayLink release list signup". */
(function () {
  var KEY = "daylink-splash-v2";
  var DAY = 24 * 60 * 60 * 1000;
  var ENDPOINT = "https://formsubmit.co/ajax/2a2a5c6183541303911af1c1d3eb4195";
  var overlay = document.getElementById("splash");
  if (!overlay) return;

  function readState() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return null;
      if (raw.indexOf("done:") === 0) return { done: true, t: parseInt(raw.slice(5), 10) || 0 };
      return { done: false, t: parseInt(raw, 10) || 0 };
    } catch (e) { return null; }
  }
  var state = readState();
  if (state && (state.done || (Date.now() - state.t < DAY))) return;

  var form = document.getElementById("splashForm");
  var emailInput = document.getElementById("splashEmail");
  var submitBtn = document.getElementById("splashSubmit");
  var errorLine = document.getElementById("splashError");
  var main = document.getElementById("splashMain");
  var thanks = document.getElementById("splashThanks");

  var signedUp = false;
  function remember(done) {
    try { window.localStorage.setItem(KEY, (done ? "done:" : "") + String(Date.now())); } catch (e) { /* private mode: this visit only */ }
  }
  function close() {
    if (!signedUp) remember(false);
    overlay.classList.remove("show");
    document.body.classList.remove("splash-open");
  }
  function open() {
    overlay.classList.add("show");
    document.body.classList.add("splash-open");
    if (emailInput) emailInput.focus();
  }

  document.getElementById("splashClose").addEventListener("click", close);
  document.getElementById("splashSkip").addEventListener("click", close);
  overlay.addEventListener("click", function (ev) { if (ev.target === overlay) close(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && overlay.classList.contains("show")) close();
  });

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var email = (emailInput.value || "").trim();
    if (!email || emailInput.validity && !emailInput.validity.valid) {
      errorLine.textContent = "That email does not look complete. One more try?";
      errorLine.classList.add("show");
      return;
    }
    errorLine.classList.remove("show");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        email: email,
        _subject: "DayLink release list signup",
        _template: "table",
        _captcha: "false"
      })
    }).then(function (res) {
      if (!res.ok) throw new Error("send failed");
      main.style.display = "none";
      thanks.classList.add("show");
      signedUp = true;
      remember(true);
      window.setTimeout(close, 2400);
    }).catch(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Notify me";
      errorLine.textContent = "The signup did not go through. Check the connection and try once more.";
      errorLine.classList.add("show");
    });
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", open);
  } else {
    open();
  }
})();
