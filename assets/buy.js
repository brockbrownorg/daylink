// Download page: no code since Dec 11, 2026 (Brock's call, the
// page now works like the beta page). Pick a version, enter name
// and email, and the Download button starts the Mac file. The
// Windows version is in development: its card only says so.
// Name and email are collected to the DayOne inbox with each
// download; the social tag is optional.

// Page language strings: the page speaks the language of its
// <html lang> attribute. English is the fallback. The record
// sent to the inbox stays in English either way.
const STRINGS = {
 "en": {
  "soon": "The Windows version is in development and will be released soon.",
  "nameFirst": "Type your name first.",
  "emailFirst": "Type your email first.",
  "emailBad": "That email does not look right. Check it and try again.",
  "socialPick": "Pick the social platform for that tag, or clear the tag.",
  "started": "Your download is starting shortly.",
  "stepsMac": [
   "Open the file the download saves, DayLink-0.9-Mac.pkg, and step through the installer. It puts DayLink in your Applications folder and leaves a DayLink shortcut on your Desktop.",
   "Open DayLink from Applications, or from the Desktop shortcut. The package is signed and notarized, so it runs clean, with no warning to click through.",
   "The first time it opens, DayLink asks for Screen Recording. Flip the DayLink toggle in the Settings pane it takes you to, and DayLink restarts itself onto Ready. Then plug the Goggles 3 into the Mac with a USB data cable, open Uncrashed, and tap Connect."
  ]
 },
 "es": {
  "soon": "La versión de Windows está en desarrollo y saldrá pronto.",
  "nameFirst": "Primero escribe tu nombre.",
  "emailFirst": "Primero escribe tu correo.",
  "emailBad": "Ese correo no se ve bien. Revísalo e inténtalo de nuevo.",
  "socialPick": "Elige la plataforma social para ese usuario, o borra el usuario.",
  "started": "Tu descarga empezará en breve.",
  "stepsMac": [
   "Abre el archivo que guarda la descarga, DayLink-0.9-Mac.pkg, y sigue el instalador. Pone DayLink en tu carpeta Applications y deja un acceso directo a DayLink en tu escritorio.",
   "Abre DayLink desde Applications, o desde el acceso directo del escritorio. El paquete está firmado y notarizado, así que se ejecuta sin problemas, sin avisos que haya que aceptar.",
   "La primera vez que se abre, DayLink pide Screen Recording. Activa el interruptor de DayLink en el panel de Settings al que te lleva, y DayLink se reinicia solo hasta Ready. Después conecta las Goggles 3 al Mac con un cable de datos USB, abre Uncrashed y toca Connect."
  ]
 },
 "fr": {
  "soon": "La version Windows est en développement et sortira bientôt.",
  "nameFirst": "Entrez d'abord votre nom.",
  "emailFirst": "Entrez d'abord votre e-mail.",
  "emailBad": "Cet e-mail ne semble pas correct. Vérifiez-le et réessayez.",
  "socialPick": "Choisissez la plateforme sociale pour ce pseudo, ou effacez le pseudo.",
  "started": "Votre téléchargement commence dans un instant.",
  "stepsMac": [
   "Ouvrez le fichier que le téléchargement enregistre, DayLink-0.9-Mac.pkg, et suivez l'installateur. Il place DayLink dans votre dossier Applications et laisse un raccourci DayLink sur votre bureau.",
   "Ouvrez DayLink depuis Applications, ou depuis le raccourci sur le bureau. Le paquet est signé et notarié, donc il s'exécute proprement, sans avertissement à franchir.",
   "La première fois qu'il s'ouvre, DayLink demande Screen Recording. Basculez l'interrupteur DayLink dans le panneau Settings auquel il vous emmène, et DayLink redémarre tout seul et arrive sur Ready. Branchez ensuite les Goggles 3 au Mac avec un câble de données USB, ouvrez Uncrashed, et appuyez sur Connect."
  ]
 },
 "de": {
  "soon": "Die Windows Version ist in Entwicklung und erscheint bald.",
  "nameFirst": "Gib zuerst deinen Namen ein.",
  "emailFirst": "Gib zuerst deine E-Mail ein.",
  "emailBad": "Diese E-Mail sieht nicht richtig aus. Prüfe sie und versuch es noch einmal.",
  "socialPick": "Wähle die Social Plattform für diesen Tag, oder lösche den Tag.",
  "started": "Dein Download startet gleich.",
  "stepsMac": [
   "Öffne die Datei, die der Download speichert, DayLink-0.9-Mac.pkg, und folge dem Installationsprogramm. Es legt DayLink in deinen Applications Ordner und hinterlässt eine DayLink Verknüpfung auf deinem Schreibtisch.",
   "Öffne DayLink aus Applications oder über die Verknüpfung auf dem Schreibtisch. Das Paket ist signiert und notarisiert, sodass es sauber läuft, ohne Warnung zum Wegklicken.",
   "Beim ersten Öffnen bittet DayLink um Screen Recording. Aktiviere den DayLink Schalter in der Settings Ansicht, zu der es dich bringt, und DayLink startet von selbst neu auf Ready. Steck dann die Goggles 3 mit einem USB-Datenkabel in den Mac, öffne Uncrashed und tippe auf Connect."
  ]
 },
 "pt": {
  "soon": "A versão para Windows está em desenvolvimento e será lançada em breve.",
  "nameFirst": "Digite primeiro o seu nome.",
  "emailFirst": "Digite primeiro o seu e-mail.",
  "emailBad": "Esse e-mail não parece certo. Confira e tente de novo.",
  "socialPick": "Escolha a plataforma social desse usuário, ou apague o usuário.",
  "started": "Seu download começará em breve.",
  "stepsMac": [
   "Abra o arquivo que o download salva, DayLink-0.9-Mac.pkg, e siga o instalador. Ele coloca o DayLink na sua pasta Applications e deixa um atalho do DayLink na sua área de trabalho.",
   "Abra o DayLink de Applications, ou pelo atalho na área de trabalho. O pacote é assinado e notarizado, então ele roda sem problemas, sem nenhum aviso para clicar.",
   "Na primeira vez que abre, o DayLink pede o Screen Recording. Ative a chave do DayLink no painel de Settings para onde ele leva você, e o DayLink se reinicia sozinho já no estado Ready. Depois conecte os Goggles 3 ao Mac com um cabo de dados USB, abra o Uncrashed e toque em Connect."
  ]
 },
 "it": {
  "soon": "La versione Windows è in sviluppo e uscirà presto.",
  "nameFirst": "Prima inserisci il tuo nome.",
  "emailFirst": "Prima inserisci la tua email.",
  "emailBad": "Quella email non sembra giusta. Controllala e riprova.",
  "socialPick": "Scegli la piattaforma social per quel tag, oppure cancella il tag.",
  "started": "Il tuo download partirà a breve.",
  "stepsMac": [
   "Apri il file salvato dal download, DayLink-0.9-Mac.pkg, e segui l'installazione guidata. Installa DayLink nella cartella Applications e lascia un collegamento a DayLink sul Desktop.",
   "Apri DayLink da Applications, oppure dal collegamento sul Desktop. Il pacchetto è firmato e autenticato, così si avvia pulito, senza avvisi da superare.",
   "La prima volta che si apre, DayLink chiede Screen Recording. Attiva l'interruttore di DayLink nel pannello Settings a cui ti porta, e DayLink si riavvia da solo su Ready. Poi collega i Goggles 3 al Mac con un cavo dati USB, apri Uncrashed e tocca Connect."
  ]
 }
};
const S = STRINGS[document.documentElement.lang] || STRINGS.en;
const MAC_FILE = "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Mac.pkg";

const $ = id => document.getElementById(id);
let version = null;
function pick(v){
  version = v;
  if (window.gtag) gtag("event", "platform_select", { platform: v === "win" ? "windows" : "mac" });
  $("card-mac").classList.toggle("sel", v === "mac");
  $("card-win").classList.toggle("sel", v === "win");
}
$("card-mac").addEventListener("click", () => pick("mac"));
$("card-win").addEventListener("click", () => {
  // Windows is in development: the card never selects, it just says so.
  const msg = $("msg");
  msg.className = "msg err"; msg.textContent = S.soon;
});
// Mac starts out selected: it is the version this page downloads.
version = "mac";
$("card-mac").classList.add("sel");

function socialValues(){
  const platformEl = $("tsocialPlatform");
  const handleEl = $("tsocialHandle");
  const platform = platformEl ? platformEl.value.trim() : "";
  let handle = handleEl ? handleEl.value.trim() : "";
  handle = handle.replace(/^@+/, "").replace(/\s+/g, "");
  return { platform: platform, handle: handle, tag: handle ? "@" + handle : "" };
}
// Collect the name and email to the DayOne inbox. Sent
// alongside the download, never awaited: a slow or failed
// send must not delay the download itself.
async function collect(){
  const name = $("tname").value.trim();
  const email = $("temail").value.trim();
  const social = socialValues();
  try { localStorage.setItem("daylink-download", JSON.stringify({ name, email, social_platform: social.platform, social_handle: social.tag })); } catch (e) {}
  try {
    await fetch("https://formsubmit.co/ajax/2a2a5c6183541303911af1c1d3eb4195", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
        social_platform: social.platform,
        social_handle: social.tag,
        platform: "Mac",
        access: "No code (open download)",
        _subject: "DayLink Download: " + name + " (Mac)",
        _template: "table"
      })
    });
  } catch (e) {}
}
function startDownload(){
  const a = document.createElement("a");
  a.href = MAC_FILE;
  a.setAttribute("download", "");
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (window.gtag){
    gtag("event", "download", {
      platform: "mac",
      access: "open_no_code",
      file_name: MAC_FILE.split("/").pop()
    });
  }
  $("stepsList").innerHTML = S.stepsMac.map(s => "<li>" + s + "</li>").join("");
  $("result").style.display = "block";
}
function download(){
  const msg = $("msg");
  const tname = $("tname").value.trim();
  const temail = $("temail").value.trim();
  if (!tname){ msg.className = "msg err"; msg.textContent = S.nameFirst; return; }
  if (!temail){ msg.className = "msg err"; msg.textContent = S.emailFirst; return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(temail)){ msg.className = "msg err"; msg.textContent = S.emailBad; return; }
  const socialCheck = socialValues();
  if (socialCheck.handle && !socialCheck.platform){ msg.className = "msg err"; msg.textContent = S.socialPick; return; }
  // No code gate: a valid name and email is all it takes.
  msg.className = "msg ok";
  msg.textContent = S.started;
  collect();
  startDownload();
}
$("downloadBtn").addEventListener("click", download);
// Prefill a returning visitor's details.
try {
  const saved = JSON.parse(localStorage.getItem("daylink-download") || "null");
  if (saved){
    $("tname").value = saved.name || ""; $("temail").value = saved.email || "";
    if (saved.social_platform && $("tsocialPlatform")) $("tsocialPlatform").value = saved.social_platform;
    if (saved.social_handle && $("tsocialHandle")) $("tsocialHandle").value = String(saved.social_handle).replace(/^@+/, "");
  }
} catch (e) {}
