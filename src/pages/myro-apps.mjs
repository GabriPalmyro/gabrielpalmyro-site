// Myro Apps: the developer page linked from the Google Play developer profile
// and used as Marketing/Support URL on the App Store. Its own look (brand
// "B. Adesivo": egg-yolk yellow, ink, white sticker borders, Lilita One +
// Figtree), so it carries its own inline CSS and does not load the site bundle.
// Copy rules: no em or en dashes, no "·" separators, never mention the city,
// origin or "independent studio".
import { esc } from '../layout.mjs';

export const MYRO_PATHS = { en: '/myro-apps', pt: '/pt/myro-apps' };

const PLAY = (id) => `https://play.google.com/store/apps/details?id=${id}`;
const APPSTORE = (id) => `https://apps.apple.com/app/id${id}`;

// Store URLs checked on 2026-12-05: Play developer page (id 7167976638480315950)
// and the iTunes lookup API. Only Golf Haiku is on the App Store so far.
const APPS = [
  {
    id: 'sequencia', name: 'Sequência', tilt: -5,
    kind: { en: 'Party game', pt: 'Jogo de festa' },
    line: {
      en: 'A deduction party game for 2 to 14 people on a single phone.',
      pt: 'Jogo de dedução pra 2 a 14 pessoas num celular só.',
    },
    play: PLAY('br.com.palmyro.sequencia'),
  },
  {
    id: 'golfhaiku', name: 'Golf Haiku', tilt: 4,
    kind: { en: 'Game', pt: 'Jogo' },
    line: {
      en: 'Offline minigolf you can play anywhere, no connection needed.',
      pt: 'Minigolfe offline pra jogar em qualquer lugar, sem internet.',
    },
    play: PLAY('com.myroapps.golfhaiku'),
    ios: APPSTORE('6842645754'),
    legal: {
      en: [['Privacy', '/golf-haiku/privacy'], ['Terms', '/golf-haiku/terms']],
      pt: [['Privacidade', '/pt/golf-haiku/privacidade'], ['Termos', '/pt/golf-haiku/termos']],
    },
  },
  {
    id: 'forgetless', name: 'Forgetless', tilt: -3,
    kind: { en: 'App', pt: 'App' },
    line: {
      en: 'Save and organize what you keep from TikTok, Instagram and YouTube.',
      pt: 'Salve e organize o que você guarda do TikTok, Instagram e YouTube.',
    },
    play: PLAY('com.forgetless.app'),
  },
  {
    id: 'betlife', name: 'BetLife', tilt: 6,
    kind: { en: 'Game', pt: 'Jogo' },
    line: {
      en: 'A casino game with a story, played with pretend coins. No real money.',
      pt: 'Cassino com história, jogado com moedas de mentira. Sem dinheiro real.',
    },
    play: PLAY('com.ventorsdream.betlife'),
  },
  {
    id: 'treinofacil', name: 'Treino Fácil', tilt: -4,
    kind: { en: 'App', pt: 'App' },
    line: {
      en: 'Build, organize and share your workout plans.',
      pt: 'Monte, organize e compartilhe suas fichas de treino.',
    },
    play: PLAY('br.com.palmyro.treino_facil'),
  },
  {
    id: 'medrunner', name: 'MedRunner', tilt: 5, soon: true,
    kind: { en: 'Game', pt: 'Jogo' },
    line: {
      en: 'A runner game with medical school questions.',
      pt: 'Jogo de corrida com questões de medicina.',
    },
    legal: {
      en: [['Privacy (PT)', '/medrunner/privacidade']],
      pt: [['Privacidade', '/medrunner/privacidade']],
    },
  },
];

const T = {
  en: {
    html: 'en', locale: 'en_US',
    title: 'Myro Apps: games and everyday apps',
    desc: 'Party games, minigolf, a casino sim with no real money and apps that sort out your day. Get them on Google Play and the App Store.',
    lead: 'Party games, minigolf, a casino sim with no real money and apps that sort out your day.',
    appsH: 'The apps', soon: 'Coming soon',
    helpH: 'Help and contact',
    help: 'Questions about an app, a bug or a request to delete your data: write to us and include the app name.',
    langLabel: 'Language', skip: 'Skip to content',
    iconAlt: (n) => `${n} icon`,
    get: (store, n) => `Get ${n} on ${store}`,
    by: 'Made by',
  },
  pt: {
    html: 'pt-BR', locale: 'pt_BR',
    title: 'Myro Apps: jogos e apps pro dia a dia',
    desc: 'Jogo de festa, minigolfe, cassino sem dinheiro real e apps que organizam o seu dia a dia. Baixe no Google Play e na App Store.',
    lead: 'Jogo de festa, minigolfe, cassino sem dinheiro real e apps que organizam o seu dia a dia.',
    appsH: 'Os apps', soon: 'Em breve',
    helpH: 'Ajuda e contato',
    help: 'Dúvida sobre um app, um bug ou pedido pra apagar seus dados: escreva pra gente e diga qual é o app.',
    langLabel: 'Idioma', skip: 'Pular para o conteúdo',
    iconAlt: (n) => `Ícone do ${n}`,
    get: (store, n) => `Baixar ${n} no ${store}`,
    by: 'Feito por',
  },
};

const ICON = (id) => `/assets/img/myro/${id}.webp`;

const CSS = `
@font-face{font-family:"Lilita One";src:url(/assets/fonts/lilita-one-latin.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:Figtree;src:url(/assets/fonts/figtree-latin.woff2) format("woff2");font-weight:300 900;font-display:swap}
:root{--sun:#FFD23F;--sun-2:#F5C21C;--ink:#161210;--ink-2:#4A3F2A;--paper:#fff;--shadow:rgba(22,18,16,.16);--r:28px;color-scheme:light}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{background:var(--sun);color:var(--ink);font:500 17px/1.5 Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px;border-radius:8px}
.skip{position:absolute;left:-999px;top:8px;background:var(--paper);padding:8px 14px;border-radius:10px;z-index:9}
.skip:focus{left:16px}
.wrap{width:min(1120px,100% - 32px);margin-inline:auto}
.lilita{font-family:"Lilita One",Figtree,sans-serif;font-weight:400}
/* top bar */
.top{display:flex;align-items:center;justify-content:space-between;padding-block:20px}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none;font:400 26px/1 "Lilita One",sans-serif}
.brand img{width:48px;height:48px;border-radius:14px;border:4px solid var(--paper);box-shadow:0 5px 0 var(--shadow);transform:rotate(-6deg)}
.lang{display:flex;gap:4px;background:var(--paper);border-radius:999px;padding:4px;box-shadow:0 4px 0 var(--shadow)}
.lang a{font-weight:700;font-size:14px;text-decoration:none;padding:6px 12px;border-radius:999px}
.lang a[aria-current]{background:var(--ink);color:var(--sun)}
/* hero */
.hero{display:grid;grid-template-columns:1.05fr 1fr;align-items:center;gap:40px;padding-block:56px 88px}
.hero h1{font:400 clamp(84px,13vw,168px)/.82 "Lilita One",sans-serif;letter-spacing:-.01em}
.hero h1 small{display:block;font-size:.54em;margin:.32em 0 0 .04em}
.hero p{margin-top:28px;max-width:30ch;font-size:clamp(19px,2vw,23px);font-weight:600;line-height:1.35}
.stickers{position:relative;aspect-ratio:1.18;max-width:520px;width:100%;justify-self:end}
.stickers img{position:absolute;width:31%;height:auto;aspect-ratio:1;border-radius:24%;border:clamp(5px,.9vw,9px) solid var(--paper);box-shadow:0 clamp(6px,1vw,11px) 0 var(--shadow);transform:rotate(var(--t));animation:pop .5s cubic-bezier(.2,.9,.3,1.25) both;animation-delay:var(--d)}
@keyframes pop{from{opacity:0;transform:rotate(var(--t)) scale(.6) translateY(16px)}}
/* app list */
h2{font:400 clamp(40px,6vw,64px)/1 "Lilita One",sans-serif;margin-bottom:28px}
.apps{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:22px}
.app{background:var(--paper);border-radius:var(--r);padding:22px;box-shadow:0 8px 0 var(--shadow);display:grid;grid-template-columns:88px 1fr;gap:6px 18px;align-content:start}
.app>img{grid-row:span 2;width:88px;height:88px;border-radius:22px;border:5px solid var(--paper);box-shadow:0 0 0 2px rgba(22,18,16,.08),0 6px 0 var(--shadow);transform:rotate(var(--t));transition:transform .25s cubic-bezier(.2,.9,.3,1.25)}
.app:hover>img{transform:rotate(calc(var(--t) * -1)) scale(1.05)}
.kind{font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2);align-self:end}
.app h3{font:400 30px/1 "Lilita One",sans-serif;align-self:start}
.app p{grid-column:1/-1;margin-top:10px;color:var(--ink-2)}
.get{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--ink);color:var(--paper);text-decoration:none;font-weight:700;font-size:15px;padding:10px 16px;border-radius:999px;box-shadow:0 4px 0 rgba(22,18,16,.28);transition:transform .15s ease-out,box-shadow .15s ease-out}
.btn:hover{transform:translateY(-2px);box-shadow:0 6px 0 rgba(22,18,16,.28)}
.btn:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(22,18,16,.28)}
.btn svg{width:18px;height:18px;fill:currentColor;flex:none}
.soon{display:inline-block;background:var(--sun);font-weight:800;font-size:14px;padding:8px 14px;border-radius:999px;transform:rotate(-3deg)}
.legal{grid-column:1/-1;display:flex;gap:14px;margin-top:12px;font-size:14px;font-weight:600}
.legal a{color:var(--ink-2)}
/* help */
.help{margin-block:96px 64px;background:var(--ink);color:var(--paper);border-radius:36px;padding:clamp(28px,5vw,56px);display:grid;grid-template-columns:1fr auto;gap:24px 40px;align-items:end;box-shadow:0 10px 0 var(--shadow)}
.help h2{color:var(--sun);margin-bottom:14px}
.help p{max-width:44ch;font-size:18px;opacity:.9}
.mail{font:400 clamp(24px,3.4vw,38px)/1 "Lilita One",sans-serif;color:var(--ink);background:var(--sun);text-decoration:none;padding:16px 24px;border-radius:20px;border:5px solid var(--paper);transform:rotate(-2deg);display:inline-block;transition:transform .2s ease-out}
.mail:hover{transform:rotate(1deg) scale(1.02)}
footer{padding-block:0 40px;display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between;font-size:14px;font-weight:600;color:var(--ink-2)}
@media (max-width:820px){
 .hero{grid-template-columns:1fr;padding-block:24px 64px;gap:8px}
 .stickers{justify-self:center;max-width:400px;aspect-ratio:1.5;order:-1;margin-bottom:24px}
 .stickers img{width:27%}
 .help{grid-template-columns:1fr}
}
.mail{white-space:nowrap}
@media (max-width:420px){.mail{font-size:20px;padding:14px 16px}.apps{grid-template-columns:1fr}.app{grid-template-columns:72px 1fr}.app>img{width:72px;height:72px;border-radius:18px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
`;

const PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2l10.1-10.2L3.6 1.8Zm11.5 11.6 2.8 2.8-11.6 6.6c-.5.3-1 .3-1.4.2l10.2-9.6Zm0-2.8L4.9 1c.4-.1.9-.1 1.4.2l11.6 6.6-2.8 2.8Zm4-1.9 2.6 1.5c.8.5.8 1.5 0 2l-2.6 1.5-3-3 3-2Z"/></svg>';
const APPLE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z"/></svg>';

export function myroAppsPage({ cfg, lang }) {
  const t = T[lang];
  const url = cfg.siteUrl + MYRO_PATHS[lang];
  const og = `${cfg.siteUrl}/og/og-myro-apps.jpg`;
  const nt = (s) => `<span translate="no">${s}</span>`;

  // Hero stickers: same arrangement as the store cover (3 over 3, each tilted).
  const spots = [
    ['sequencia', 2, 6, -9], ['golfhaiku', 35, 0, 6], ['forgetless', 68, 8, -4],
    ['medrunner', 6, 52, 8], ['betlife', 38, 48, -6], ['treinofacil', 69, 55, 5],
  ];
  const stickers = spots.map(([id, x, y, r], i) =>
    `<img src="${ICON(id)}" alt="" width="160" height="160" style="left:${x}%;top:${y}%;--t:${r}deg;--d:${120 + i * 70}ms">`).join('');

  const card = (a) => {
    const links = a.soon
      ? `<span class="soon">${t.soon}</span>`
      : [a.play && `<a class="btn" href="${a.play}" rel="noopener" aria-label="${esc(t.get('Google Play', a.name))}">${PLAY_SVG}Google Play</a>`,
         a.ios && `<a class="btn" href="${a.ios}" rel="noopener" aria-label="${esc(t.get('App Store', a.name))}">${APPLE_SVG}App Store</a>`]
          .filter(Boolean).join('');
    const legal = a.legal ? `<p class="legal">${a.legal[lang].map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</p>` : '';
    return `<li class="app" id="${a.id}">
<img src="${ICON(a.id)}" alt="${esc(t.iconAlt(a.name))}" width="88" height="88" loading="lazy" style="--t:${a.tilt}deg">
<span class="kind">${a.kind[lang]}</span>
<h3>${nt(a.name)}</h3>
<p>${a.line[lang]}</p>
<div class="get">${links}</div>
${legal}</li>`;
  };

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Myro Apps',
    url,
    logo: `${cfg.siteUrl}/assets/img/myro/myro-m.webp`,
    email: cfg.email,
    sameAs: ['https://play.google.com/store/apps/dev?id=7167976638480315950'],
  };

  const langLink = (l, label) => `<a href="${MYRO_PATHS[l]}" hreflang="${T[l].html}" lang="${T[l].html}"${l === lang ? ' aria-current="true"' : ''}>${label}</a>`;

  return `<!doctype html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${cfg.siteUrl + MYRO_PATHS.en}">
<link rel="alternate" hreflang="pt-BR" href="${cfg.siteUrl + MYRO_PATHS.pt}">
<link rel="alternate" hreflang="x-default" href="${cfg.siteUrl + MYRO_PATHS.en}">
<meta name="theme-color" content="#FFD23F">
<link rel="preload" href="/assets/fonts/lilita-one-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/figtree-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="/assets/img/myro/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/myro/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Myro Apps">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${T[lang === 'en' ? 'pt' : 'en'].locale}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS.trim()}</style>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<div class="wrap">
<header class="top">
<a class="brand" href="${MYRO_PATHS[lang]}"><img src="/assets/img/myro/myro-m.webp" alt="" width="48" height="48">${nt('myro apps')}</a>
<nav class="lang" aria-label="${t.langLabel}">${langLink('en', 'EN')}${langLink('pt', 'PT')}</nav>
</header>
<main id="main">
<section class="hero">
<div>
<h1>${nt('myro')}<small>${nt('apps')}</small></h1>
<p>${t.lead}</p>
</div>
<div class="stickers" aria-hidden="true">${stickers}</div>
</section>
<section aria-labelledby="apps-h">
<h2 id="apps-h">${t.appsH}</h2>
<ul class="apps">
${APPS.map(card).join('\n')}
</ul>
</section>
<section class="help" id="support" aria-labelledby="help-h">
<div>
<h2 id="help-h">${t.helpH}</h2>
<p>${t.help}</p>
</div>
<a class="mail" href="mailto:${cfg.email}" translate="no">${cfg.email}</a>
</section>
</main>
<footer>
<span>&copy; ${new Date().getFullYear()} ${nt('Myro Apps')}</span>
<span>${t.by} <a href="${lang === 'en' ? '/' : '/pt'}">${nt('Gabriel Palmyro')}</a></span>
</footer>
</div>
</body>
</html>
`;
}
