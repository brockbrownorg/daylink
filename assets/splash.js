/* Release splash logic.
   Shows the splash once per visitor (localStorage flag). Exit paths and a
   successful signup all set the flag, so the visitor lands back on the
   homepage without the splash and is not asked again on later visits.
   Signups post to FormSubmit, which emails each address to the DayLink
   inbox under the subject "DayLink release list signup". */
(function () {
  var KEY = "daylink-splash-v1";
  var ENDPOINT = "https://formsubmit.co/ajax/2a2a5c6183541303911af1c1d3eb4195";
  var overlay = document.getElementById("splash");
  if (!overlay) return;

  var seen = false;
  try { seen = !!window.localStorage.getItem(KEY); } catch (e) { seen = false; }
  if (seen) return;

  var form = document.getElementById("splashForm");
  var emailInput = document.getElementById("splashEmail");
  var submitBtn = document.getElementById("splashSubmit");
  var errorLine = document.getElementById("splashError");
  var main = document.getElementById("splashMain");
  var thanks = document.getElementById("splashThanks");

  function remember() {
    try { window.localStorage.setItem(KEY, "1"); } catch (e) { /* private mode: this visit only */ }
  }
  function close() {
    remember();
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
      remember();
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
