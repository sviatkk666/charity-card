/* Збирає сторінку збору в zbir-lnmu/: готовий HTML (renderToString) + app.js
   (React production, без Babel у браузері) — сторінка малюється одразу, без лоадера.
   Запуск: npm install && npm run build */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const OUT = '../../zbir-lnmu';
const TMP = 'node_modules/.campaign-build';
const SOURCES = ['data.js', 'icons.jsx', 'motion.jsx', 'primitives.jsx', 'header-hero.jsx',
  'sections-about.jsx', 'sections-trust.jsx', 'donate-modal.jsx'];

const read = (f) => readFileSync(f, 'utf8');
const source = SOURCES.map(read).join('\n');

/* Шляхи збірки: сторінка лежить на рівень нижче кореня, ресурси — у ../assets. */
const paths = `window.ccRes = (id, path) => '../' + path;\n`;

const App = `
function App() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const [, setDataRev] = React.useState(0);
  React.useEffect(() => {
    const on = () => setDataRev((r) => r + 1);
    window.addEventListener('cc:data', on);
    return () => window.removeEventListener('cc:data', on);
  }, []);
  const data = window.CC_DATA;
  const motionOn = !window.ccHiddenAtLoad;
  return (
    <CCMotionCtx.Provider value={motionOn}>
    <div className={'cc-root' + (motionOn ? ' cc-anim' : '')}>
      <Header data={data} accent="donate" scrolled={scrolled} />
      <main>
        <Hero data={data} accent="donate" heroStyle="paper" />
        <CollectionSection data={data} />
        <ContactsSection data={data} accent="donate" />
      </main>
      <Footer data={data} />
    </div>
    </CCMotionCtx.Provider>
  );
}
`;

/* Preact замість React: той самий код, у кілька разів менший app.js */
const alias = { react: 'preact/compat', 'react-dom/client': 'preact/compat/client', 'react-dom/server': 'preact-render-to-string', 'react/jsx-runtime': 'preact/jsx-runtime' };
const common = { bundle: true, alias, loader: { '.js': 'jsx' }, jsx: 'transform', logLevel: 'warning', absWorkingDir: process.cwd() };
mkdirSync(TMP, { recursive: true });
mkdirSync(OUT, { recursive: true });

/* Браузерний бандл */
writeFileSync(`${TMP}/client.jsx`, `
import React from 'react';
import { hydrateRoot } from 'react-dom/client';
window.React = React;
${source}
${paths}
${App}
hydrateRoot(document.getElementById('root'), <App />);
`);
await build({ ...common, entryPoints: [`${TMP}/client.jsx`], outfile: `${OUT}/app.js`, minify: true,
  format: 'iife', target: 'es2019', define: { 'process.env.NODE_ENV': '"production"' } });

/* Той самий код на сервері дає стартовий HTML */
const serverEntry = `
import React from 'react';
import { render as renderToString } from 'react-dom/server';
const renderToStaticMarkup = renderToString;
${source}
${paths}
${App}
export const html = () => renderToString(<App />);
export const dialog = () => renderToStaticMarkup(<DonateDialog data={window.CC_DATA} />);
`;
writeFileSync(`${TMP}/shim.js`, `
globalThis.window = globalThis;
globalThis.document = { visibilityState: 'visible', addEventListener() {}, removeEventListener() {} };
Object.defineProperty(globalThis, 'location', { value: { pathname: '/zbir-lnmu/' }, configurable: true });
globalThis.fetch = async () => ({ ok: false });
`);
writeFileSync(`${TMP}/server.jsx`, `import './shim.js';\n${serverEntry.replace("import React from 'react';", "import React from 'react';\nglobalThis.React = React;")}`);
await build({ ...common, entryPoints: [`${TMP}/server.jsx`], outfile: `${TMP}/server.cjs`, platform: 'node',
  format: 'cjs', define: { 'process.env.NODE_ENV': '"production"' } });
const { createRequire } = await import('node:module');
const server = createRequire(pathToFileURL(process.cwd() + '/'))(`./${TMP}/server.cjs`);
const body = server.html();

/* Токени інлайнимо без @import шрифтів: стилі не чекають мережі, шрифт підміняється сам */
const tokens = read('../../colors_and_type.css').replace(/@import url\([^)]*\);\s*/, '');
const fontsCss = read('../../assets/fonts.css');
/* Головна й заглушка: токени вбудовано в блок <style id="tokens">, без зайвого запиту */
for (const [page, prefix] of [['../../index.html', 'assets/']]) {
  const css = fontsCss.replace(/url\(fonts\//g, `url(${prefix}fonts/`) + tokens;
  writeFileSync(page, read(page).replace(/<style id="tokens">[\s\S]*?<\/style>/, () => `<style id="tokens">${css}</style>`));
}
const pageCss = read('index-standalone.html').match(/<style>([\s\S]*?)<\/style>/)[1];

const URL_PAGE = 'https://esmfund.org/zbir-lnmu/';
const TITLE = 'Збір на гібридну операційну у Львові — БФ «Освіта. Наука. Медицина»';
const DESC = 'Збираємо 20 млн грн на гібридну операційну для реконструктивно-пластичної хірургії в Університетській лікарні ЛНМУ. Документи фонду у відкритому доступі.';
const LD = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: TITLE, description: DESC, url: URL_PAGE,
  inLanguage: 'uk', isPartOf: { '@type': 'WebSite', url: 'https://esmfund.org/' },
  publisher: { '@type': 'NGO', name: 'Благодійний фонд «Освіта. Наука. Медицина»', url: 'https://esmfund.org/' } });

writeFileSync(`${OUT}/index.html`, `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE}</title>
<meta name="description" content="${DESC}">
<link rel="canonical" href="${URL_PAGE}">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${DESC}">
<meta property="og:url" content="${URL_PAGE}">
<meta property="og:image" content="https://esmfund.org/assets/og-campaign.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${LD}</script>
<link rel="icon" type="image/png" href="../assets/favicon.png">
<link rel="apple-touch-icon" href="../assets/favicon-180.png">
<link rel="preload" as="font" type="font/woff2" href="../assets/fonts/326b84ae.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="../assets/fonts/efba7d8d.woff2" crossorigin>
<noscript>
<style>.cc-anim .cc-reveal { opacity: 1 !important; transform: none !important; } .cc-anim .cc-meter-anim { transform: none !important; }</style>
</noscript>
<style>${fontsCss.replace(/url\(fonts\//g, 'url(../assets/fonts/')}${tokens}</style>
<style>${pageCss}</style>
</head>
<body>
<div id="root">${body}</div>
${server.dialog()}
<script>${read('donate-dialog.js')}</script>
<script>
  /* Анімація появи не залежить від app.js: блоки не лишаться прихованими, якщо скрипт затримається чи не завантажиться */
  (function () {
    var items = document.querySelectorAll('.cc-reveal, .cc-meter-anim');
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
    items.forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('is-in'); });
  })();
</script>
<script src="app.js" defer></script>
</body>
</html>
`);
rmSync(TMP, { recursive: true, force: true });
