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
// Windows only codes: these take the Windows version to zero
// and do not open the Mac download.
const WIN_ONLY_HASHES = [
  "5ca253234b5830128cf0b7f9fba7760d1e176d8f731a2b705ad28e7a9e0efa58"
];
// Page language strings: the buy page speaks the language of its
// <html lang> attribute. English is the fallback.
const STRINGS = {
 "en": {
  "dlMac": "Download DayLink for Mac",
  "dlWin": "Download DayLink for Windows",
  "stepsMac": [
   "Open the file the download saves, DayLink-0.9-Mac.pkg, and step through the installer. It puts DayLink in your Applications folder and leaves a DayLink shortcut on your Desktop.",
   "Open DayLink from Applications, or from the Desktop shortcut. The package is signed and notarized, so it runs clean, with no warning to click through.",
   "The first time it opens, DayLink asks for Screen Recording. Flip the DayLink toggle in the Settings pane it takes you to, and DayLink restarts itself onto Ready. Then plug the Goggles 3 into the Mac with a USB data cable, open Uncrashed, and tap Connect."
  ],
  "stepsWin": [
   "Run DayLink-0.9-Windows.exe. If Windows SmartScreen stops it, choose More info, then Run anyway.",
   "The installer puts DayLink in your own user folder, so there is no admin password to enter. Leave Launch DayLink ticked on the last page.",
   "Plug the Goggles 3 into the PC with a USB data cable, open Uncrashed, and tap Connect in DayLink."
  ],
  "macOnly": "That code covers the Mac version only.",
  "winOnly": "That code covers the Windows version only.",
  "appliedBelow": "Code applied — this one is on us. Your download and the steps are below.",
  "typeFirst": "Type your code first.",
  "appliedPick": "Code applied — this one is on us. Pick your version above and your download will appear here.",
  "appliedMac": "Code applied — this one covers the Mac version, and it is on us. Your download and the steps are below.",
  "appliedWin": "Code applied — this one covers the Windows version, and it is on us. Your download and the steps are below.",
  "badCode": "That code does not look right. Check it and try again.",
  "tagLocked": "NOT IN THIS CODE",
  "tagReady": "READY TO FLY"
 },
 "it": {
  "dlMac": "Scarica DayLink per Mac",
  "dlWin": "Scarica DayLink per Windows",
  "stepsMac": [
   "Apri il file salvato dal download, DayLink-0.9-Mac.pkg, e segui l'installazione guidata. Installa DayLink nella cartella Applications e lascia un collegamento a DayLink sul Desktop.",
   "Apri DayLink da Applications, oppure dal collegamento sul Desktop. Il pacchetto è firmato e autenticato, così si avvia pulito, senza avvisi da superare.",
   "La prima volta che si apre, DayLink chiede Screen Recording. Attiva l'interruttore di DayLink nel pannello Settings a cui ti porta, e DayLink si riavvia da solo su Ready. Poi collega i Goggles 3 al Mac con un cavo dati USB, apri Uncrashed e tocca Connect."
  ],
  "stepsWin": [
   "Esegui DayLink-0.9-Windows.exe. Se Windows SmartScreen lo ferma, scegli More info, poi Run anyway.",
   "Il programma di installazione mette DayLink nella tua cartella utente, così non c'è nessuna password di amministratore da inserire. Lascia selezionato Launch DayLink nell'ultima pagina.",
   "Collega i Goggles 3 al PC con un cavo dati USB, apri Uncrashed e tocca Connect in DayLink."
  ],
  "macOnly": "Quel codice copre solo la versione Mac.",
  "winOnly": "Quel codice copre solo la versione Windows.",
  "appliedBelow": "Codice applicato — questo lo offriamo noi. Il tuo download e i passaggi sono qui sotto.",
  "typeFirst": "Prima digita il tuo codice.",
  "appliedPick": "Codice applicato — questo lo offriamo noi. Scegli la tua versione qui sopra e il tuo download apparirà qui.",
  "appliedMac": "Codice applicato — questo copre la versione Mac, e lo offriamo noi. Il tuo download e i passaggi sono qui sotto.",
  "appliedWin": "Codice applicato — questo copre la versione Windows, e lo offriamo noi. Il tuo download e i passaggi sono qui sotto.",
  "badCode": "Quel codice non sembra giusto. Controllalo e riprova.",
  "tagLocked": "NON IN QUESTO CODICE",
  "tagReady": "PRONTO A VOLARE"
 },
 "es": {
  "dlMac": "Descargar DayLink para Mac",
  "dlWin": "Descargar DayLink para Windows",
  "stepsMac": [
   "Abre el archivo que guarda la descarga, DayLink-0.9-Mac.pkg, y sigue el instalador. Pone DayLink en tu carpeta Applications y deja un acceso directo a DayLink en tu escritorio.",
   "Abre DayLink desde Applications, o desde el acceso directo del escritorio. El paquete está firmado y notarizado, así que se ejecuta sin problemas, sin avisos que haya que aceptar.",
   "La primera vez que se abre, DayLink pide Screen Recording. Activa el interruptor de DayLink en el panel de Settings al que te lleva, y DayLink se reinicia solo hasta Ready. Después conecta las Goggles 3 al Mac con un cable de datos USB, abre Uncrashed y toca Connect."
  ],
  "stepsWin": [
   "Ejecuta DayLink-0.9-Windows.exe. Si Windows SmartScreen lo detiene, elige More info y después Run anyway.",
   "El instalador pone DayLink en tu propia carpeta de usuario, así que no hay contraseña de administrador que introducir. Deja marcado Launch DayLink en la última página.",
   "Conecta las Goggles 3 al PC con un cable de datos USB, abre Uncrashed y toca Connect en DayLink."
  ],
  "macOnly": "Ese código cubre solo la versión para Mac.",
  "winOnly": "Ese código cubre solo la versión para Windows.",
  "appliedBelow": "Código aplicado — esta corre por nuestra cuenta. Tu descarga y los pasos están abajo.",
  "typeFirst": "Escribe primero tu código.",
  "appliedPick": "Código aplicado — esta corre por nuestra cuenta. Elige tu versión arriba y tu descarga aparecerá aquí.",
  "appliedMac": "Código aplicado — este cubre la versión para Mac, y corre por nuestra cuenta. Tu descarga y los pasos están abajo.",
  "appliedWin": "Código aplicado — este cubre la versión para Windows, y corre por nuestra cuenta. Tu descarga y los pasos están abajo.",
  "badCode": "Ese código no parece correcto. Compruébalo e inténtalo de nuevo.",
  "tagLocked": "NO INCLUIDO EN ESTE CÓDIGO",
  "tagReady": "LISTO PARA VOLAR"
 },
 "de": {
  "dlMac": "DayLink für Mac herunterladen",
  "dlWin": "DayLink für Windows herunterladen",
  "stepsMac": [
   "Öffne die Datei, die der Download speichert, DayLink-0.9-Mac.pkg, und folge dem Installationsprogramm. Es legt DayLink in deinen Applications Ordner und hinterlässt eine DayLink Verknüpfung auf deinem Schreibtisch.",
   "Öffne DayLink aus Applications oder über die Verknüpfung auf dem Schreibtisch. Das Paket ist signiert und notarisiert, sodass es sauber läuft, ohne Warnung zum Wegklicken.",
   "Beim ersten Öffnen bittet DayLink um Screen Recording. Aktiviere den DayLink Schalter in der Settings Ansicht, zu der es dich bringt, und DayLink startet von selbst neu auf Ready. Steck dann die Goggles 3 mit einem USB-Datenkabel in den Mac, öffne Uncrashed und tippe auf Connect."
  ],
  "stepsWin": [
   "Führe DayLink-0.9-Windows.exe aus. Wenn Windows SmartScreen es stoppt, wähle More info, dann Run anyway.",
   "Das Installationsprogramm legt DayLink in deinen eigenen Benutzerordner, sodass kein Admin-Passwort einzugeben ist. Lass Launch DayLink auf der letzten Seite angehakt.",
   "Steck die Goggles 3 mit einem USB-Datenkabel in den PC, öffne Uncrashed und tippe in DayLink auf Connect."
  ],
  "macOnly": "Dieser Code deckt nur die Mac-Version ab.",
  "winOnly": "Dieser Code deckt nur die Windows-Version ab.",
  "appliedBelow": "Code angewendet — das geht auf uns. Dein Download und die Schritte sind unten.",
  "typeFirst": "Gib zuerst deinen Code ein.",
  "appliedPick": "Code angewendet — das geht auf uns. Wähle oben deine Version, und dein Download erscheint hier.",
  "appliedMac": "Code angewendet — dieser deckt die Mac-Version ab, und er geht auf uns. Dein Download und die Schritte sind unten.",
  "appliedWin": "Code angewendet — dieser deckt die Windows-Version ab, und er geht auf uns. Dein Download und die Schritte sind unten.",
  "badCode": "Dieser Code sieht nicht richtig aus. Prüfe ihn und versuch es noch einmal.",
  "tagLocked": "NICHT IN DIESEM CODE",
  "tagReady": "BEREIT ZUM FLIEGEN"
 },
 "pt": {
  "dlMac": "Baixar o DayLink para Mac",
  "dlWin": "Baixar o DayLink para Windows",
  "stepsMac": [
   "Abra o arquivo que o download salva, DayLink-0.9-Mac.pkg, e siga o instalador. Ele coloca o DayLink na sua pasta Applications e deixa um atalho do DayLink na sua área de trabalho.",
   "Abra o DayLink de Applications, ou pelo atalho na área de trabalho. O pacote é assinado e notarizado, então ele roda sem problemas, sem nenhum aviso para clicar.",
   "Na primeira vez que abre, o DayLink pede o Screen Recording. Ative a chave do DayLink no painel de Settings para onde ele leva você, e o DayLink se reinicia sozinho já no estado Ready. Depois conecte os Goggles 3 ao Mac com um cabo de dados USB, abra o Uncrashed e toque em Connect."
  ],
  "stepsWin": [
   "Execute o DayLink-0.9-Windows.exe. Se o Windows SmartScreen o interromper, escolha More info e depois Run anyway.",
   "O instalador coloca o DayLink na sua própria pasta de usuário, então não há senha de administrador para digitar. Deixe a opção Launch DayLink marcada na última página.",
   "Conecte os Goggles 3 ao PC com um cabo de dados USB, abra o Uncrashed e toque em Connect no DayLink."
  ],
  "macOnly": "Esse código cobre apenas a versão para Mac.",
  "winOnly": "Esse código cobre apenas a versão para Windows.",
  "appliedBelow": "Código aplicado — este é por nossa conta. O seu download e os passos estão abaixo.",
  "typeFirst": "Digite o seu código primeiro.",
  "appliedPick": "Código aplicado — este é por nossa conta. Escolha a sua versão acima e o seu download vai aparecer aqui.",
  "appliedMac": "Código aplicado — este cobre a versão para Mac, e é por nossa conta. O seu download e os passos estão abaixo.",
  "appliedWin": "Código aplicado — este cobre a versão para Windows, e é por nossa conta. O seu download e os passos estão abaixo.",
  "badCode": "Esse código não parece certo. Confira e tente de novo.",
  "tagLocked": "NÃO ESTÁ NESTE CÓDIGO",
  "tagReady": "PRONTO PARA VOAR"
 },
 "fr": {
  "dlMac": "Télécharger DayLink pour Mac",
  "dlWin": "Télécharger DayLink pour Windows",
  "stepsMac": [
   "Ouvrez le fichier que le téléchargement enregistre, DayLink-0.9-Mac.pkg, et suivez l'installateur. Il place DayLink dans votre dossier Applications et laisse un raccourci DayLink sur votre bureau.",
   "Ouvrez DayLink depuis Applications, ou depuis le raccourci sur le bureau. Le paquet est signé et notarié, donc il s'exécute proprement, sans avertissement à franchir.",
   "La première fois qu'il s'ouvre, DayLink demande Screen Recording. Basculez l'interrupteur DayLink dans le panneau Settings auquel il vous emmène, et DayLink redémarre tout seul et arrive sur Ready. Branchez ensuite les Goggles 3 au Mac avec un câble de données USB, ouvrez Uncrashed, et appuyez sur Connect."
  ],
  "stepsWin": [
   "Lancez DayLink-0.9-Windows.exe. Si Windows SmartScreen l'arrête, choisissez More info, puis Run anyway.",
   "L'installateur place DayLink dans votre propre dossier utilisateur, donc aucun mot de passe administrateur à saisir. Laissez Launch DayLink coché sur la dernière page.",
   "Branchez les Goggles 3 au PC avec un câble de données USB, ouvrez Uncrashed, et appuyez sur Connect dans DayLink."
  ],
  "macOnly": "Ce code ne couvre que la version Mac.",
  "winOnly": "Ce code ne couvre que la version Windows.",
  "appliedBelow": "Code appliqué — c'est pour nous. Votre téléchargement et les étapes sont ci-dessous.",
  "typeFirst": "Saisissez d'abord votre code.",
  "appliedPick": "Code appliqué — c'est pour nous. Choisissez votre version ci-dessus et votre téléchargement apparaîtra ici.",
  "appliedMac": "Code appliqué — celui-ci couvre la version Mac, et c'est pour nous. Votre téléchargement et les étapes sont ci-dessous.",
  "appliedWin": "Code appliqué — celui-ci couvre la version Windows, et c'est pour nous. Votre téléchargement et les étapes sont ci-dessous.",
  "badCode": "Ce code ne semble pas correct. Vérifiez-le et réessayez.",
  "tagLocked": "NON INCLUS DANS CE CODE",
  "tagReady": "PRÊT À VOLER"
 }
};
const S = STRINGS[document.documentElement.lang] || STRINGS.en;
// Both versions are downloadable. Picking a card chooses which
// installer the download button points at. Both files are the
// 0.9 Preview release, hosted as GitHub Release assets (the repo
// itself cannot hold files this size).
const FILES = {
  mac: { file: "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Mac.pkg",     label: S.dlMac },
  win: { file: "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Windows.exe", label: S.dlWin }
};
const STEPS = { mac: S.stepsMac, win: S.stepsWin };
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
    msg.textContent = S.macOnly;
    return;
  }
  if (v === "mac" && codeScope === "win"){
    const msg = $("msg");
    msg.className = "msg err";
    msg.textContent = S.winOnly;
    return;
  }
  version = v;
  $("card-mac").classList.toggle("sel", v === "mac");
  $("card-win").classList.toggle("sel", v === "win");
  if (codeOk){
    const msg = $("msg");
    msg.className = "msg ok";
    msg.textContent = S.appliedBelow;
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
  card.querySelector(".tag").textContent = locked ? S.tagLocked : S.tagReady;
}
function setMacLocked(locked){
  const card = $("card-mac");
  card.classList.toggle("locked", locked);
  card.querySelector(".tag").textContent = locked ? S.tagLocked : S.tagReady;
}
async function apply(){
  const val = $("code").value.trim().toLowerCase();
  const msg = $("msg");
  if (!val){ msg.className = "msg err"; msg.textContent = S.typeFirst; return; }
  const hash = await sha256(val);
  if (CODE_HASHES.includes(hash)){
    codeOk = true; codeScope = "full"; setWinLocked(false); setMacLocked(false);
    $("wasPrice").textContent = "$15.00";
    const now = $("nowPrice");
    now.textContent = "$0.00"; now.classList.add("free");
    msg.className = "msg ok";
    msg.textContent = version
      ? S.appliedBelow
      : S.appliedPick;
  } else if (MAC_ONLY_HASHES.includes(hash)){
    codeOk = true; codeScope = "mac"; setWinLocked(true); setMacLocked(false);
    $("wasPrice").textContent = "$15.00";
    const now = $("nowPrice");
    now.textContent = "$0.00"; now.classList.add("free");
    msg.className = "msg ok";
    if (version !== "mac") pick("mac");
    msg.textContent = S.appliedMac;
  } else if (WIN_ONLY_HASHES.includes(hash)){
    codeOk = true; codeScope = "win"; setWinLocked(false); setMacLocked(true);
    $("wasPrice").textContent = "$15.00";
    const now = $("nowPrice");
    now.textContent = "$0.00"; now.classList.add("free");
    msg.className = "msg ok";
    if (version !== "win") pick("win");
    msg.textContent = S.appliedWin;
  } else {
    codeOk = false; codeScope = null; setWinLocked(false); setMacLocked(false);
    $("wasPrice").textContent = "";
    const now = $("nowPrice");
    now.textContent = "$15.00"; now.classList.remove("free");
    msg.className = "msg err";
    msg.textContent = S.badCode;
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
      access: codeScope === "mac" ? "code_mac_only" : codeScope === "win" ? "code_win_only" : "code_full",
      file_name: FILES[version].file.split("/").pop()
    });
  }
});
