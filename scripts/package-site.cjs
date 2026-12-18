const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of fs.readdirSync(root).filter(file => file.endsWith('.html'))) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}
for (const folder of ['assets', 'js']) {
  fs.cpSync(path.join(root, folder), path.join(output, folder), { recursive: true });
}
fs.mkdirSync(path.join(output, 'css'));
fs.copyFileSync(path.join(root, 'css/style.css'), path.join(output, 'css/style.css'));
console.log('Static site packaged in dist/');
