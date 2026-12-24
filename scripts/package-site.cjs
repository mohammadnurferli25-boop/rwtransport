const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of fs.readdirSync(root).filter(file => file.endsWith('.html'))) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}
// Keep source artwork and original JPEGs locally, outside the published site.
const unusedImages = new Set(['logo-rw-green.jpg','logo-rw-transport.png','favicon.png','favicon.svg','placeholder.svg']);
fs.cpSync(path.join(root, 'assets'), path.join(output, 'assets'), {
  recursive: true,
  filter(file) {
    if (unusedImages.has(path.basename(file))) return false;
    return !file.endsWith('.jpg') || !fs.existsSync(file.slice(0, -4) + '.webp');
  }
});
fs.cpSync(path.join(root, 'js'), path.join(output, 'js'), { recursive: true });
fs.mkdirSync(path.join(output, 'css'));
fs.copyFileSync(path.join(root, 'css/style.css'), path.join(output, 'css/style.css'));
console.log('Static site packaged in dist/');
