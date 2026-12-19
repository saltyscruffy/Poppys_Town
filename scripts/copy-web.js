// Copies the game files into www/, which Capacitor packs into the Android app.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
fs.copyFileSync(path.join(root, 'index.html'), path.join(out, 'index.html'));
for (const f of fs.readdirSync(path.join(root, 'fonts'))) {
  fs.copyFileSync(path.join(root, 'fonts', f), path.join(out, 'fonts', f));
}
const audio = path.join(root, 'audio');
if (fs.existsSync(audio)) {
  fs.mkdirSync(path.join(out, 'audio'), { recursive: true });
  for (const f of fs.readdirSync(audio)) fs.copyFileSync(path.join(audio, f), path.join(out, 'audio', f));
}
console.log('Copied game files to www/');
