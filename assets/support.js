// DayLink support form: sends to the same FormSubmit inbox as
// the release list, with a reference code in the subject line.
// The reference is the ticket: it is shown to the sender and
// ties follow up emails together.
(function(){
  var form = document.getElementById("supForm");
  if (!form) return;
  var status = document.getElementById("supStatus");
  var done = document.getElementById("supDone");
  var sendBtn = document.getElementById("supSend");

  function makeRef(){
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return "DL-" + out;
  }

  form.addEventListener("submit", function(e){
    e.preventDefault();
    status.className = "sup-status";
    status.textContent = "";
    var name = document.getElementById("fName").value.trim();
    var email = document.getElementById("fEmail").value.trim();
    var message = document.getElementById("fMessage").value.trim();
    if (!name || !email || !message){
      status.className = "sup-status err";
      status.textContent = "Three things are needed: your name, your email, and what happened.";
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
      status.className = "sup-status err";
      status.textContent = "That email does not look right. Check it and try again.";
      return;
    }
    var platform = document.getElementById("fPlatform").value;
    var category = document.getElementById("fCategory").value;
    var ref = makeRef();
    var fd = new FormData();
    fd.append("name", name);
    fd.append("email", email);
    fd.append("platform", platform);
    fd.append("category", category);
    fd.append("firmware", document.getElementById("fFirmware").value.trim());
    fd.append("message", message);
    fd.append("diagnostics", document.getElementById("fDiag").value);
    fd.append("reference", ref);
    var files = document.getElementById("fLog").files;
    for (var i = 0; i < files.length; i++) fd.append("attachment", files[i]);
    fd.append("_subject", "DayLink support " + ref + ": " + category + " (" + platform + ")");
    fd.append("_replyto", email);
    fd.append("_captcha", "false");
    sendBtn.disabled = true;
    status.textContent = "Sending…";
    fetch("https://formsubmit.co/ajax/2a2a5c6183541303911af1c1d3eb4195", {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: fd
    }).then(function(r){ return r.json(); }).then(function(data){
      if (data && (data.success === "true" || data.success === true)){
        document.getElementById("supRef").textContent = ref;
        form.hidden = true;
        done.hidden = false;
        done.scrollIntoView({ behavior: "smooth", block: "center" });
        if (window.gtag) gtag("event", "support_submit", { platform: platform, category: category });
      } else {
        sendBtn.disabled = false;
        status.className = "sup-status err";
        status.textContent = "The form could not send just now. Give it a moment and try again.";
      }
    }).catch(function(){
      sendBtn.disabled = false;
      status.className = "sup-status err";
      status.textContent = "The form could not send just now. Give it a moment and try again.";
    });
  });
})();
