import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_PATH = path.join(os.homedir(), 'Desktop', 'DL_DM_quiz.html');

function collectAssets(dir, prefix, mimeByExt, out) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) {
      collectAssets(full, rel, mimeByExt, out);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      const mime = mimeByExt[ext];
      if (!mime) continue;
      const b64 = fs.readFileSync(full).toString('base64');
      out[rel] = `data:${mime};base64,${b64}`;
    }
  }
}

const indexHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
const assetsDir = path.join(DIST_DIR, 'assets');
const assetFiles = fs.readdirSync(assetsDir);
const jsFile = assetFiles.find((f) => f.endsWith('.js'));
const cssFile = assetFiles.find((f) => f.endsWith('.css'));

if (!jsFile || !cssFile) {
  throw new Error('Missing built JS or CSS in dist/assets. Run npm run build first.');
}

const jsCode = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8').replaceAll('</script>', '<\\/script>');
const cssCode = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8').replaceAll('</style>', '<\\/style>');

const embeddedAssets = {};
collectAssets(path.join(DIST_DIR, 'audio'), 'audio', { '.wav': 'audio/wav', '.mp3': 'audio/mpeg' }, embeddedAssets);
collectAssets(path.join(DIST_DIR, 'charts'), 'charts', { '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' }, embeddedAssets);

const runtimeShim = `<script>
(function () {
  var ASSETS = ${JSON.stringify(embeddedAssets)};
  function normalizeKey(input) {
    if (!input) return '';
    var s = String(input);
    var q = s.indexOf('?');
    if (q !== -1) s = s.slice(0, q);
    var h = s.indexOf('#');
    if (h !== -1) s = s.slice(0, h);
    s = s.replace(/^file:\\/\\/\\//i, '').replace(/^[A-Za-z]:\\//, '');
    s = s.replace(/^\\.\\//, '').replace(/^\\//, '');
    for (var k in ASSETS) {
      if (s === k || s.endsWith('/' + k)) return k;
    }
    return '';
  }
  function dataUriToBytes(uri) {
    var comma = uri.indexOf(',');
    var bin = atob(uri.slice(comma + 1));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  var origFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (resource, init) {
    var url = typeof resource === 'string' ? resource : (resource && resource.url) || '';
    var key = normalizeKey(url);
    if (key && ASSETS[key]) {
      var uri = ASSETS[key];
      var mime = uri.slice(5, uri.indexOf(';'));
      var bytes = dataUriToBytes(uri);
      return Promise.resolve(new Response(bytes, { status: 200, headers: { 'Content-Type': mime } }));
    }
    return origFetch ? origFetch(resource, init) : Promise.reject(new Error('fetch unavailable: ' + url));
  };
  function rewriteImgs(root) {
    if (!root || !root.querySelectorAll) return;
    var imgs = root.querySelectorAll('img[src]');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      var src = img.getAttribute('src') || '';
      if (src.startsWith('data:')) continue;
      var key = normalizeKey(src);
      if (key && ASSETS[key]) img.setAttribute('src', ASSETS[key]);
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    rewriteImgs(document);
    var obs = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType === 1) {
            if (n.tagName === 'IMG') {
              var s = n.getAttribute('src') || '';
              var k = normalizeKey(s);
              if (k && ASSETS[k]) n.setAttribute('src', ASSETS[k]);
            } else {
              rewriteImgs(n);
            }
          }
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  });
})();
<\\/script>`.replace('<\\/script>', '</script>');

let outHtml = indexHtml
  .replace(/<link\s+rel="manifest"[^>]*>\s*/i, '')
  .replace(/<script\s+type="module"[^>]*src="\.\/assets\/[^"]+"[^>]*><\/script>/i, '')
  .replace(/<link\s+rel="stylesheet"[^>]*href="\.\/assets\/[^"]+"[^>]*>/i, '');

outHtml = outHtml.replace(
  '</head>',
  () => `<style>\n${cssCode}\n</style>\n${runtimeShim}\n</head>`
);
outHtml = outHtml.replace(
  '</body>',
  () => `<script type="module">\n${jsCode}\n</script>\n</body>`
);

fs.writeFileSync(OUT_PATH, outHtml, 'utf8');
const stat = fs.statSync(OUT_PATH);
console.log(`Exported single-file HTML: ${OUT_PATH}`);
console.log(`Embedded assets: ${Object.keys(embeddedAssets).length} | Size: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
