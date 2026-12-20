import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const tmpDir = path.join(root, 'offline-build-tmp');
const outDir = path.join(root, 'offline-preview');
const publicImagesDir = path.join(root, 'public', 'images');
const publicFavicon = path.join(root, 'public', 'favicon.svg');

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('[offline-build] Running Vite offline IIFE build...');
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
execFileSync(process.execPath, [viteBin, 'build', '--config', 'vite.offline.config.js'], {
  stdio: 'inherit',
});

// Locate compiled single JS and CSS files
const jsPath = path.join(tmpDir, 'nova-beauty-offline.js');
const cssPath = path.join(tmpDir, 'nova-beauty-offline.css');

if (!fs.existsSync(jsPath)) {
  throw new Error(`Expected compiled JS bundle not found at ${jsPath}`);
}

const rawJs = fs.readFileSync(jsPath, 'utf8');
const rawCss = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';

// Escape closing script/style tags so inline blocks are always valid HTML
const safeJs = rawJs.replace(/<\/script/gi, '<\\/script');
const safeCss = rawCss.replace(/<\/style/gi, '<\\/style');

// Clean and recreate offline-preview/
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// Copy local images & favicon using relative paths (no base64 bloat)
if (fs.existsSync(publicImagesDir)) {
  copyDirRecursive(publicImagesDir, path.join(outDir, 'images'));
}
if (fs.existsSync(publicFavicon)) {
  fs.copyFileSync(publicFavicon, path.join(outDir, 'favicon.svg'));
}

// Build standalone classic HTML (NO type="module", NO crossorigin, NO external JS/CSS chunks)
const html = `<!doctype html>
<html lang="fa" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#752B49" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <title>نوا بیوتی | فروشگاه آنلاین لوازم آرایشی، مراقبت پوست و زیبایی (نسخه آفلاین)</title>
    <meta
      name="description"
      content="نوا بیوتی — نسخه آفلاین قابل اجرا با پروتکل file:// بدون نیاز به سرور محلی."
    />
    <style>
${safeCss}
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script>
${safeJs}
    </script>
  </body>
</html>
`;

fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');

// Clean up temporary build directory
fs.rmSync(tmpDir, { recursive: true, force: true });

const htmlSizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`[offline-build] Done! Created offline-preview/index.html (${htmlSizeKb} KB)`);
