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

const htmlFiles = ['index.html', 'terms.html', 'policy.html'];

['public', 'dist'].forEach(dir => {
  const targetDir = path.join(__dirname, dir);
  fs.mkdirSync(targetDir, { recursive: true });
  htmlFiles.forEach(file => {
    const srcFile = path.join(__dirname, file);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(targetDir, file));
    }
  });
  if (fs.existsSync(path.join(__dirname, 'css'))) copyDir(path.join(__dirname, 'css'), path.join(targetDir, 'css'));
  if (fs.existsSync(path.join(__dirname, 'js'))) copyDir(path.join(__dirname, 'js'), path.join(targetDir, 'js'));
  if (fs.existsSync(path.join(__dirname, 'images'))) copyDir(path.join(__dirname, 'images'), path.join(targetDir, 'images'));
});

console.log('Build complete: synchronized index.html, terms.html, policy.html, and assets to root, public/, and dist/');
