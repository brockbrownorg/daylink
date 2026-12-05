// DayLink support form. The whole ticket, fields and log files
// together, posts through FormSubmit's classic endpoint into a
// hidden iframe. That endpoint is the one FormSubmit activates
// per page, and the one that accepts attachments. (The AJAX
// endpoint kept answering "needs activation" even for mail it
// delivered, so it is not used here.) Success signal: FormSubmit
// redirects the iframe to our own sent.html on success, so an
// iframe load whose address is back on getdaylink.com means the
// ticket went through. The reference code is generated here, put
// in the subject line, and shown to the sender: it is the ticket.
(function(){
  var form = document.getElementById("supForm");
  if (!form) return;
  var status = document.getElementById("supStatus");
  var done = document.getElementById("supDone");
  var sendBtn = document.getElementById("supSend");
  var sink = document.getElementById("supSink");
  var sending = false;
  var timer = null;

  function makeRef(){
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return "DL-" + out;
  }

  function fail(){
    sending = false;
    if (timer) { clearTimeout(timer); timer = null; }
    sendBtn.disabled = false;
    status.className = "sup-status err";
    status.textContent = "The form could not send just now. Give it a moment and try again.";
  }

  sink.addEventListener("load", function(){
    if (!sending) return;
    var href = "";
    try { href = sink.contentWindow.location.href; } catch (e) { href = ""; }
    if (href.indexOf("getdaylink.com") !== -1){
      sending = false;
      if (timer) { clearTimeout(timer); timer = null; }
      document.getElementById("supRef").textContent = document.getElementById("fRef").value;
      form.hidden = true;
      done.hidden = false;
      done.scrollIntoView({ behavior: "smooth", block: "center" });
      if (window.gtag) gtag("event", "support_submit", {
        platform: document.getElementById("fPlatform").value,
        category: document.getElementById("fCategory").value
      });
    } else if (href) {
      fail();
    }
    // An unreadable address means the iframe is still on
    // formsubmit.co (their own result page): not a success we can
    // confirm, so the timeout below decides.
  });

  form.addEventListener("submit", function(e){
    var name = document.getElementById("fName").value.trim();
    var email = document.getElementById("fEmail").value.trim();
    var message = document.getElementById("fMessage").value.trim();
    status.className = "sup-status";
    status.textContent = "";
    if (!name || !email || !message){
      e.preventDefault();
      status.className = "sup-status err";
      status.textContent = "Three things are needed: your name, your email, and what happened.";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      e.preventDefault();
      status.className = "sup-status err";
      status.textContent = "That email does not look right. Check it and try again.";
      return;
    }
    var ref = makeRef();
    document.getElementById("fRef").value = ref;
    document.getElementById("fSubject").value = "DayLink support " + ref + ": " +
      document.getElementById("fCategory").value + " (" +
      document.getElementById("fPlatform").value + ")";
    sending = true;
    sendBtn.disabled = true;
    status.textContent = "Sending\u2026";
    timer = setTimeout(fail, 25000);
    // The submit proceeds on its own into the hidden iframe.
  });
})();
