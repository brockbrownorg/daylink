// Code check: the page carries only SHA-256 hashes of the
// codes, never the codes themselves.
const CODE_HASHES = [
  "fc26a87052c1a8fd6065459bfed895439c62159637c17bc9ea6ec6293913d647",
  "0b17adc3c579d233e588670a83940b653fdfcab7576ae3bd9fe7c28c7964d78a"
];
// Mac only codes: these take the Mac version to zero and do
// not open the Windows download.
const MAC_ONLY_HASHES = [
  "6979ce2825cb3f440f987bbc487d62087c333abb99b56062c561ca557392d960"
];
// Both versions are downloadable. Picking a card chooses which
// installer the download button points at. Both files are the
// 0.9 Preview release, hosted as GitHub Release assets (the repo
// itself cannot hold files this size).
const FILES = {
  mac: { file: "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Mac.zip",     label: "Download DayLink for Mac" },
  win: { file: "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Windows.exe", label: "Download DayLink for Windows" }
};
const STEPS = {
  mac: [
    "Open the zip and drag DayLink.app into your Applications folder.",
    "Open DayLink from Applications. It is signed and notarized, so it opens clean, with no warning to click through.",
    "The first time it opens, DayLink asks for Screen Recording. Flip the DayLink toggle in the Settings pane it takes you to, and DayLink restarts itself onto Ready. Then plug the Goggles 3 into the Mac with a USB data cable, open Uncrashed, and tap Connect."
  ],
  win: [
    "Run DayLink-0.9-Windows.exe. If Windows SmartScreen stops it, choose More info, then Run anyway.",
    "The installer puts DayLink in your own user folder, so there is no admin password to enter. Leave Launch DayLink ticked on the last page.",
    "Plug the Goggles 3 into the PC with a USB data cable, open Uncrashed, and tap Connect in DayLink."
  ]
};
let version = null, codeOk = false, codeScope = null;

const $ = id => document.getElementById(id);
function refresh(){
  const panel = $("result");
  if (version && codeOk){
    const btn = $("downloadBtn");
    btn.textContent = FILES[version].label;
    btn.setAttribute("href", FILES[version].file);
    $("stepsList").innerHTML = STEPS[version].map(s => "<li>" + s + "</li>").join("");
    panel.style.display = "block";
  } else {
    panel.style.display = "none";
  }
}
function pick(v){
  if (v === "win" && codeScope === "mac"){
    const msg = $("msg");
    msg.className = "msg err";
    msg.textContent = "That code covers the Mac version only.";
    return;
  }
  version = v;
  $("card-mac").classList.toggle("sel", v === "mac");
  $("card-win").classList.toggle("sel", v === "win");
  if (codeOk){
    const msg = $("msg");
    msg.className = "msg ok";
    msg.textContent = "Code applied — this one is on us. Your download and the steps are below.";
  }
  refresh();
}
$("card-mac").addEventListener("click", () => pick("mac"));
$("card-win").addEventListener("click", () => pick("win"));

async function sha256(text){
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function setWinLocked(locked){
  const card = $("card-win");
  card.classList.toggle("locked", locked);
  card.querySelector(".tag").textContent = locked ? "NOT IN THIS CODE" : "READY TO FLY";
}
async function apply(){
  const val = $("code").value.trim().toLowerCase();
  const msg = $("msg");
  if (!val){ msg.className = "msg err"; msg.textContent = "Type your code first."; return; }
  const hash = await sha256(val);
  if (CODE_HASHES.includes(hash)){
    codeOk = true; codeScope = "full"; setWinLocked(false);
    $("wasPrice").textContent = "$29.00";
    const now = $("nowPrice");
    now.textContent = "$0.00"; now.classList.add("free");
    msg.className = "msg ok";
    msg.textContent = version
      ? "Code applied — this one is on us. Your download and the steps are below."
      : "Code applied — this one is on us. Pick your version above and your download will appear here.";
  } else if (MAC_ONLY_HASHES.includes(hash)){
    codeOk = true; codeScope = "mac"; setWinLocked(true);
    $("wasPrice").textContent = "$29.00";
    const now = $("nowPrice");
    now.textContent = "$0.00"; now.classList.add("free");
    msg.className = "msg ok";
    if (version !== "mac") pick("mac");
    msg.textContent = "Code applied — this one covers the Mac version, and it is on us. Your download and the steps are below.";
  } else {
    codeOk = false; codeScope = null; setWinLocked(false);
    $("wasPrice").textContent = "";
    const now = $("nowPrice");
    now.textContent = "$29.00"; now.classList.remove("free");
    msg.className = "msg err";
    msg.textContent = "That code does not look right. Check it and try again.";
  }
  refresh();
}
$("applyBtn").addEventListener("click", apply);
$("code").addEventListener("keydown", e => { if (e.key === "Enter") apply(); });

// Download tracking: every download tap reports to Google
// Analytics with the platform and which kind of code opened
// it. The code itself is never sent, only its kind.
$("downloadBtn").addEventListener("click", () => {
  if (window.gtag && version){
    gtag("event", "download", {
      platform: version,
      access: codeScope === "mac" ? "code_mac_only" : "code_full",
      file_name: FILES[version].file.split("/").pop()
    });
  }
});
