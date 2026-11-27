// Bundles src/ into dist/nn-home.js: one file that injects the fonts, the CSS and both blocks' markup.
// Squarespace holds only the mounts in squarespace/*.html. Run: node build.mjs
import fs from 'node:fs';
const read = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const css = read('./src/styles.css');
const a = read('./src/block-a.html');
const b = read('./src/block-b.html');
const main = read('./src/main.js');
const out = `/* nicoleta-neghina-home · built ${new Date().toISOString()} · source: src/ · do not edit by hand */
(function(){
  if (window.__nnHome) return; window.__nnHome = 1;
  var CSS = ${JSON.stringify(css)};
  var MARKUP = { a: ${JSON.stringify(a)}, b: ${JSON.stringify(b)} };
${main}
  function head(){
    var h = document.head;
    if (!document.getElementById('nn-fonts')) {
      [['preconnect','https://fonts.googleapis.com'],['preconnect','https://fonts.gstatic.com',1]].forEach(function(p){
        var l = document.createElement('link'); l.rel = p[0]; l.href = p[1]; if (p[2]) l.crossOrigin = ''; h.appendChild(l);
      });
      var f = document.createElement('link'); f.id = 'nn-fonts'; f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&display=swap&subset=latin-ext';
      h.appendChild(f);
    }
    if (!document.getElementById('nn-css')) { var s = document.createElement('style'); s.id = 'nn-css'; s.textContent = CSS; h.appendChild(s); }
  }
  function mount(){
    head();
    var hasB = false;
    [].forEach.call(document.querySelectorAll('[data-nn-mount]'), function(el){
      var k = el.getAttribute('data-nn-mount');
      if (el.getAttribute('data-nn-ready') || !MARKUP[k]) return;
      el.setAttribute('data-nn-ready', '1'); el.innerHTML = MARKUP[k];
      if (k === 'b') hasB = true;
    });
    if (hasB && !document.getElementById('nn-calendly')) {
      var c = document.createElement('script'); c.id = 'nn-calendly'; c.async = true;
      c.src = 'https://assets.calendly.com/assets/external/widget.js'; document.body.appendChild(c);
    }
    nnInit();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
`;
fs.mkdirSync(new URL('./dist/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('./dist/nn-home.js', import.meta.url), out);
console.log('dist/nn-home.js', (out.length / 1024).toFixed(1) + ' KB');
