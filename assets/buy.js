// Code check: the page carries only SHA-256 hashes of the
// codes, never the codes themselves.
const CODE_HASHES = [
  "fc26a87052c1a8fd6065459bfed895439c62159637c17bc9ea6ec6293913d647",
  "0b17adc3c579d233e588670a83940b653fdfcab7576ae3bd9fe7c28c7964d78a"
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
let version = null, codeOk = false;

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
async function apply(){
  const val = $("code").value.trim().toLowerCase();
  const msg = $("msg");
  if (!val){ msg.className = "msg err"; msg.textContent = "Type your code first."; return; }
  if (CODE_HASHES.includes(await sha256(val))){
    codeOk = true;
    $("wasPrice").textContent = "$29.00";
    const now = $("nowPrice");
    now.textContent = "$0.00"; now.classList.add("free");
    msg.className = "msg ok";
    msg.textContent = version
      ? "Code applied — this one is on us. Your download and the steps are below."
      : "Code applied — this one is on us. Pick your version above and your download will appear here.";
  } else {
    codeOk = false;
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
