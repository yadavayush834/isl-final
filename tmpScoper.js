const fs = require('fs');
const path = require('path');

const srcCss = fs.readFileSync(path.join(__dirname, 'homepage', 'src', 'index.css'), 'utf8');

// Scope the CSS
let scopedCss = srcCss
  .replace(/body, html/g, '.homepage-scope')
  .replace(/\* \{/g, '.homepage-scope * {')
  .replace(/#root/g, '.homepage-scope');

// Make sure that the root element in Home.jsx gets the scroll behavior correctly
scopedCss = scopedCss.replace(/scroll-behavior: smooth;/g, 'scroll-behavior: smooth; height: 100vh; overflow-y: auto;');

const outDir = path.join(__dirname, 'Frontend', 'src', 'pages');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(path.join(outDir, 'Home.css'), scopedCss, 'utf8');
console.log('CSS scoped and written to Home.css');
