// Download page: no code since Dec 11, 2026 (Brock's call, the
// page now works like the beta page). Pick a version, enter name
// and email, and the Download button starts that version's file.
// Windows went public Dec 12, 2026 (Brock's call): both cards
// download; the Windows card was a says-so card until then.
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
  ],
  "stepsWin": [
   "Open the zip the download saves, DayLink-0.9-Windows.zip. Inside are a README with instructions and the installer, DayLink-0.9-Windows.exe. Run the installer. It puts DayLink on this computer for your Windows user account, with a DayLink shortcut on your Desktop and in the Start Menu.",
   "If Windows SmartScreen stops the installer, choose More info, then Run anyway. The Windows build is not signed yet; a signed build is on the way.",
   "Open DayLink from the Desktop shortcut. The first time you tap Connect, DayLink asks to set up the goggles connection: choose Set it up, then Yes on the Windows prompt. Then plug the Goggles 3 in with a USB data cable, open Uncrashed, and tap Connect."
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
  ],
  "stepsWin": [
   "Abre el archivo zip que guarda la descarga, DayLink-0.9-Windows.zip. Dentro hay un README con instrucciones y el instalador, DayLink-0.9-Windows.exe. Ejecuta el instalador. Pone DayLink en esta computadora para tu cuenta de usuario de Windows, con un acceso directo a DayLink en tu escritorio y en el menú Inicio.",
   "Si SmartScreen de Windows detiene el instalador, elige Más información y luego Ejecutar de todos modos. La versión de Windows aún no está firmada; una versión firmada está en camino.",
   "Abre DayLink desde el acceso directo del escritorio. La primera vez que toques Connect, DayLink te pide configurar la conexión de las gafas: elige Set it up y luego Sí en el aviso de Windows. Después conecta las Goggles 3 con un cable de datos USB, abre Uncrashed y toca Connect."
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
  ],
  "stepsWin": [
   "Ouvrez le fichier zip que le téléchargement enregistre, DayLink-0.9-Windows.zip. Il contient un README avec les instructions et l'installateur, DayLink-0.9-Windows.exe. Lancez l'installateur. Il place DayLink sur cet ordinateur pour votre compte utilisateur Windows, avec un raccourci DayLink sur le Bureau et dans le menu Démarrer.",
   "Si SmartScreen de Windows arrête l'installateur, choisissez Plus d'infos, puis Exécuter quand même. La version Windows n'est pas encore signée ; une version signée est en route.",
   "Ouvrez DayLink depuis le raccourci du Bureau. La première fois que vous touchez Connect, DayLink vous propose de configurer la connexion des lunettes : choisissez Set it up, puis Oui à l'invite Windows. Branchez ensuite les Goggles 3 avec un câble de données USB, ouvrez Uncrashed et touchez Connect."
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
  ],
  "stepsWin": [
   "Öffne die Zip Datei, die der Download speichert, DayLink-0.9-Windows.zip. Darin sind eine README mit Anleitung und das Installationsprogramm, DayLink-0.9-Windows.exe. Starte das Installationsprogramm. Es legt DayLink auf diesem Computer für dein Windows Benutzerkonto an, mit einer DayLink Verknüpfung auf dem Desktop und im Startmenü.",
   "Wenn Windows SmartScreen das Installationsprogramm stoppt, wähle Weitere Informationen und dann Trotzdem ausführen. Die Windows Version ist noch nicht signiert; eine signierte Version ist unterwegs.",
   "Öffne DayLink über die Verknüpfung auf dem Desktop. Beim ersten Tippen auf Connect bittet DayLink darum, die Verbindung zur Brille einzurichten: Wähle Set it up und dann Ja in der Windows Abfrage. Steck dann die Goggles 3 mit einem USB-Datenkabel an, öffne Uncrashed und tippe auf Connect."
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
  ],
  "stepsWin": [
   "Abra o arquivo zip que o download salva, DayLink-0.9-Windows.zip. Dentro há um README com instruções e o instalador, DayLink-0.9-Windows.exe. Execute o instalador. Ele coloca o DayLink neste computador para a sua conta de usuário do Windows, com um atalho do DayLink na Área de Trabalho e no menu Iniciar.",
   "Se o SmartScreen do Windows parar o instalador, escolha Mais informações e depois Executar assim mesmo. A versão para Windows ainda não é assinada; uma versão assinada está a caminho.",
   "Abra o DayLink pelo atalho da Área de Trabalho. Na primeira vez que tocar em Connect, o DayLink pede para configurar a conexão dos óculos: escolha Set it up e depois Sim no aviso do Windows. Depois conecte os Goggles 3 com um cabo de dados USB, abra o Uncrashed e toque em Connect."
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
  ],
  "stepsWin": [
   "Apri il file zip salvato dal download, DayLink-0.9-Windows.zip. Dentro ci sono un README con le istruzioni e il programma di installazione, DayLink-0.9-Windows.exe. Avvia il programma di installazione. Installa DayLink su questo computer per il tuo account utente Windows, con un collegamento a DayLink sul Desktop e nel menu Start.",
   "Se SmartScreen di Windows ferma l'installazione, scegli Ulteriori informazioni e poi Esegui comunque. La versione Windows non è ancora firmata; una versione firmata è in arrivo.",
   "Apri DayLink dal collegamento sul Desktop. La prima volta che tocchi Connect, DayLink chiede di configurare la connessione degli occhiali: scegli Set it up e poi Sì nella richiesta di Windows. Poi collega i Goggles 3 con un cavo dati USB, apri Uncrashed e tocca Connect."
  ]
 }
};
const S = STRINGS[document.documentElement.lang] || STRINGS.en;
const MAC_FILE = "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Mac.pkg";
const WIN_FILE = "https://github.com/brockbrownorg/daylink/releases/download/v0.9/DayLink-0.9-Windows.zip";

const $ = id => document.getElementById(id);
let version = null;
function pick(v){
  version = v;
  if (window.gtag) gtag("event", "platform_select", { platform: v === "win" ? "windows" : "mac" });
  $("card-mac").classList.toggle("sel", v === "mac");
  $("card-win").classList.toggle("sel", v === "win");
}
$("card-mac").addEventListener("click", () => pick("mac"));
$("card-win").addEventListener("click", () => pick("win"));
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
        platform: version === "win" ? "Windows" : "Mac",
        access: "No code (open download)",
        _subject: "DayLink Download: " + name + (version === "win" ? " (Windows)" : " (Mac)"),
        _template: "table"
      })
    });
  } catch (e) {}
}
function startDownload(){
  const file = version === "win" ? WIN_FILE : MAC_FILE;
  const a = document.createElement("a");
  a.href = file;
  a.setAttribute("download", "");
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (window.gtag){
    gtag("event", "download", {
      platform: version === "win" ? "windows" : "mac",
      access: "open_no_code",
      file_name: file.split("/").pop()
    });
  }
  $("stepsList").innerHTML = (version === "win" ? S.stepsWin : S.stepsMac).map(s => "<li>" + s + "</li>").join("");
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
