// DayLink support form. The ticket itself goes through the same
// FormSubmit AJAX endpoint as the release list, as JSON, which
// returns a real success signal. Log files cannot ride that
// endpoint (it refuses attachments), so when files are picked they
// go separately through FormSubmit's classic endpoint in a hidden
// form, under the same reference code, and land as a second email
// in the same inbox. The reference is the ticket: shown to the
// sender, it ties the two emails and any follow up together.
(function(){
  var form = document.getElementById("supForm");
  if (!form) return;
  var status = document.getElementById("supStatus");
  var done = document.getElementById("supDone");
  var sendBtn = document.getElementById("supSend");
  var ENDPOINT = "https://formsubmit.co/ajax/2a2a5c6183541303911af1c1d3eb4195";

  function makeRef(){
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return "DL-" + out;
  }

  function sendFiles(ref, email){
    var src = document.getElementById("fLog");
    if (!src || !src.files || src.files.length === 0) return;
    var slot = document.getElementById("ffSlot");
    var clone = null;
    try {
      clone = document.createElement("input");
      clone.type = "file";
      clone.name = "attachment";
      clone.multiple = true;
      var dt = new DataTransfer();
      for (var i = 0; i < src.files.length; i++) dt.items.add(src.files[i]);
      clone.files = dt.files;
    } catch (e) {
      clone = null;
    }
    if (!clone || !clone.files || clone.files.length === 0){
      // Fallback for browsers without DataTransfer: lend the real
      // picker to the hidden form for this one submit, then put it
      // back where it was so a retry still has it.
      var homeParent = src.parentNode;
      var homeNext = src.nextSibling;
      slot.appendChild(src);
      document.getElementById("ffSubject").value = "DayLink support " + ref + ": log files";
      document.getElementById("ffReplyto").value = email;
      document.getElementById("supFileForm").submit();
      if (homeNext) homeParent.insertBefore(src, homeNext);
      else homeParent.appendChild(src);
      return;
    }
    slot.appendChild(clone);
    document.getElementById("ffSubject").value = "DayLink support " + ref + ": log files";
    document.getElementById("ffReplyto").value = email;
    document.getElementById("supFileForm").submit();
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      status.className = "sup-status err";
      status.textContent = "That email does not look right. Check it and try again.";
      return;
    }
    var platform = document.getElementById("fPlatform").value;
    var category = document.getElementById("fCategory").value;
    var ref = makeRef();
    sendBtn.disabled = true;
    status.textContent = "Sending\u2026";
    sendFiles(ref, email);
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
        platform: platform,
        category: category,
        firmware: document.getElementById("fFirmware").value.trim(),
        message: message,
        diagnostics: document.getElementById("fDiag").value,
        reference: ref,
        _subject: "DayLink support " + ref + ": " + category + " (" + platform + ")",
        _replyto: email,
        _template: "table",
        _captcha: "false"
      })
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
