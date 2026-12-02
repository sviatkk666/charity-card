/* Збирає сторінку збору двома мовами: zbir-lnmu/ (укр.) та en/zbir-lnmu/ (англ.).
   Готовий HTML (renderToString) + app.js (Preact, без Babel у браузері) — сторінка
   малюється одразу, без лоадера. Англійські тексти — у data-en.js.
   Запуск: npm install && npm run build */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import QRCode from 'qrcode';

const TMP = 'node_modules/.campaign-build';
const COMPONENTS = ['icons.jsx', 'motion.jsx', 'primitives.jsx', 'header-hero.jsx',
  'sections-about.jsx', 'sections-trust.jsx', 'donate-modal.jsx'];
const read = (f) => readFileSync(f, 'utf8');

const SITE = 'https://esmfund.org/';
const PAGES = {
  uk: { out: '../../zbir-lnmu', root: '../', path: 'zbir-lnmu/', data: ['data.js'], ogLocale: 'uk_UA',
    title: 'Збір на гібридну операційну у Львові — БФ «Освіта. Наука. Медицина»',
    desc: 'Збираємо 20 млн грн на гібридну операційну для реконструктивно-пластичної хірургії в Університетській лікарні ЛНМУ. Документи фонду у відкритому доступі.',
    publisher: 'Благодійний фонд «Освіта. Наука. Медицина»', home: SITE },
  en: { out: '../../en/zbir-lnmu', root: '../../', path: 'en/zbir-lnmu/', data: ['data.js', 'data-en.js'], ogLocale: 'en_US',
    title: 'Fundraiser for a hybrid operating room in Lviv — Charity Foundation “Education. Science. Medicine”',
    desc: 'We are raising UAH 20 million for a hybrid operating room for reconstructive and plastic surgery at the LNMU University Hospital in Lviv, Ukraine. Donate in UAH, USD or EUR.',
    publisher: 'Charity Foundation “Education. Science. Medicine”', home: SITE + 'en/' },
};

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
const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const alias = { react: 'preact/compat', 'react-dom/client': 'preact/compat/client', 'react-dom/server': 'preact-render-to-string', 'react/jsx-runtime': 'preact/jsx-runtime' };
const common = { bundle: true, alias, loader: { '.js': 'jsx' }, jsx: 'transform', logLevel: 'warning', absWorkingDir: process.cwd() };

async function buildPage(lang) {
const P = PAGES[lang];
const OUT = P.out;
const source = P.data.concat(COMPONENTS).map(read).join('\n');
/* Шляхи збірки: ресурси й документи лежать у корені сайту (../ або ../../). */
const paths = `window.CC_ROOT = '${P.root}';\nwindow.ccRes = (id, path) => '${P.root}' + path;\n`;
/* QR у вкладках USD / EUR: ведуть на цю ж сторінку з відкритою вкладкою (#donate-usd / #donate-eur).
   Вікно оплати не гідратується, тож QR потрібні лише в стартовому HTML (серверний рендер). */
const qr = {};
for (const cur of ['usd', 'eur']) {
  qr[cur] = (await QRCode.toString(`${SITE}${P.path}#donate-${cur}`, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }))
    .replace('<svg ', `<svg role="img" aria-label="QR: ${SITE}${P.path}#donate-${cur}" `);
}
const serverPaths = paths + `window.CC_QR = ${JSON.stringify(qr)};\n`;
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
${serverPaths}
${App}
export const html = () => renderToString(<App />);
export const dialog = () => renderToStaticMarkup(<DonateDialog data={window.CC_DATA} />);
`;
writeFileSync(`${TMP}/shim.js`, `
globalThis.window = globalThis;
globalThis.document = { visibilityState: 'visible', addEventListener() {}, removeEventListener() {} };
Object.defineProperty(globalThis, 'location', { value: { pathname: '/${P.path}' }, configurable: true });
globalThis.fetch = async () => ({ ok: false });
`);
writeFileSync(`${TMP}/server.jsx`, `import './shim.js';\n${serverEntry.replace("import React from 'react';", "import React from 'react';\nglobalThis.React = React;")}`);
await build({ ...common, entryPoints: [`${TMP}/server.jsx`], outfile: `${TMP}/server-${lang}.cjs`, platform: 'node',
  format: 'cjs', define: { 'process.env.NODE_ENV': '"production"' } });
const { createRequire } = await import('node:module');
const server = createRequire(pathToFileURL(process.cwd() + '/'))(`./${TMP}/server-${lang}.cjs`);
const body = server.html();

const URL_PAGE = SITE + P.path;
const TITLE = esc(P.title);
const DESC = esc(P.desc);
const LD = JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: P.title, description: P.desc, url: URL_PAGE,
  inLanguage: lang, isPartOf: { '@type': 'WebSite', url: SITE },
  publisher: { '@type': 'NGO', name: P.publisher, url: P.home } });

writeFileSync(`${OUT}/index.html`, `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE}</title>
<meta name="description" content="${DESC}">
<link rel="canonical" href="${URL_PAGE}">
<link rel="alternate" hreflang="uk" href="${SITE}${PAGES.uk.path}">
<link rel="alternate" hreflang="en" href="${SITE}${PAGES.en.path}">
<link rel="alternate" hreflang="x-default" href="${SITE}${PAGES.uk.path}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${P.ogLocale}">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${DESC}">
<meta property="og:url" content="${URL_PAGE}">
<meta property="og:image" content="https://esmfund.org/assets/og-campaign.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${LD}</script>
<link rel="icon" type="image/png" href="${P.root}assets/favicon.png">
<link rel="apple-touch-icon" href="${P.root}assets/favicon-180.png">
${lang === 'uk' ? `<link rel="preload" as="font" type="font/woff2" href="${P.root}assets/fonts/326b84ae.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="${P.root}assets/fonts/efba7d8d.woff2" crossorigin>` : `<link rel="preload" as="font" type="font/woff2" href="${P.root}assets/fonts/f3dfae7c.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="${P.root}assets/fonts/81fba1a1.woff2" crossorigin>`}
<noscript>
<style>.cc-anim .cc-reveal { opacity: 1 !important; transform: none !important; } .cc-anim .cc-meter-anim { transform: none !important; }</style>
</noscript>
<style>${fontsCss.replace(/url\(fonts\//g, `url(${P.root}assets/fonts/`)}${tokens}</style>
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
}

/* Токени інлайнимо без @import шрифтів: стилі не чекають мережі, шрифт підміняється сам */
const tokens = read('../../colors_and_type.css').replace(/@import url\([^)]*\);\s*/, '');
const fontsCss = read('../../assets/fonts.css');
const pageCss = read('index-standalone.html').match(/<style>([\s\S]*?)<\/style>/)[1];
/* Головні сторінки фонду (укр. і англ.): токени вбудовано в блок <style id="tokens">, без зайвого запиту */
for (const [page, prefix] of [['../../index.html', 'assets/'], ['../../en/index.html', '../assets/']]) {
  const css = fontsCss.replace(/url\(fonts\//g, `url(${prefix}fonts/`) + tokens;
  writeFileSync(page, read(page).replace(/<style id="tokens">[\s\S]*?<\/style>/, () => `<style id="tokens">${css}</style>`));
}
for (const lang of Object.keys(PAGES)) await buildPage(lang);
