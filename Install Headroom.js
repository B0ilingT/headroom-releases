// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-green; icon-glyph: download;

// Install Headroom: run this once. It downloads the app, saves it as "headroom" next to this script (the name the ready-made Home Screen shortcut opens),
// and opens it. After that Headroom updates itself from Tools → Check for updates.
const RELEASES = "https://raw.githubusercontent.com/B0ilingT/headroom-releases/main/";
const NAME = "headroom";          // script name: must match scriptable:///run/headroom in the shared shortcut
const FILE = "Headroom.js";       // file in the release folder

async function say(title, message, buttons) {
  const a = new Alert(); a.title = title; a.message = message;
  for (const b of buttons || ["OK"]) a.addAction(b);
  return a.presentAlert();
}

const sfm = module.filename.indexOf("/Mobile Documents/") >= 0 ? FileManager.iCloud() : FileManager.local();
const target = sfm.joinPath(sfm.documentsDirectory(), NAME + ".js");
let go = 0;
if (sfm.fileExists(target)) go = await say("Headroom is already installed", "Download the latest version over it? Your data, settings and automations aren't touched.", ["Update it", "Cancel"]);
if (go === 0) {
  const r = new Request(RELEASES + FILE + "?t=" + Date.now()); r.timeoutInterval = 30;
  let code = null;
  try { code = await r.loadString(); } catch (e) {}
  const ok = code && r.response && r.response.statusCode === 200 && /^\/\/ Variables used by Scriptable/.test(code) && code.indexOf("const HTML = ") > 0;
  if (!ok) {
    await say("Couldn't download Headroom", "Check you're online and try again. If it keeps happening, ask whoever sent you this for the Headroom file instead.");
  } else {
    sfm.writeString(target, code);
    const v = (code.match(/APP_VERSION = "([\d.]+)"/) || [])[1] || "";
    const pick = await say("Headroom " + v + " is installed", "Open it now to set it up. You can delete this installer afterwards.", ["Open Headroom", "Later"]);
    if (pick === 0) Safari.open(URLScheme.forRunningScript().replace(/run\/.*$/, "run/" + encodeURIComponent(NAME)));
  }
}
Script.complete();
