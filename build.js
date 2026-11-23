const fs = require('fs');
const path = require('path');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

['public', 'dist'].forEach(dir => {
  const targetDir = path.join(__dirname, dir);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.copyFileSync(path.join(__dirname, 'index.html'), path.join(targetDir, 'index.html'));
  if (fs.existsSync(path.join(__dirname, 'css'))) copyDir(path.join(__dirname, 'css'), path.join(targetDir, 'css'));
  if (fs.existsSync(path.join(__dirname, 'js'))) copyDir(path.join(__dirname, 'js'), path.join(targetDir, 'js'));
  if (fs.existsSync(path.join(__dirname, 'images'))) copyDir(path.join(__dirname, 'images'), path.join(targetDir, 'images'));
});

console.log('Build complete: synchronized index.html and assets to root, public/, and dist/');
