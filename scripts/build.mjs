#!/usr/bin/env node
// Zero-dependency static build: static/ is copied as-is, pages are rendered
// from src/pages into dist/, CSS and JS are bundled with a content hash.
// Usage: node scripts/build.mjs   (Vercel: buildCommand, outputDirectory dist)
import { mkdirSync, rmSync, readFileSync, writeFileSync, cpSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import cfg from '../site.config.mjs';
import { homePage } from '../src/pages/home.mjs';
import { projectPage } from '../src/pages/project.mjs';
import { notFound } from '../src/pages/not-found.mjs';
import { legalPage } from '../src/pages/legal.mjs';
import { impressumCanalPage, IMPRESSUM_CANAL_PATH } from '../src/pages/impressum-canal.mjs';
import { privacyPostarPage, PRIVACY_POSTAR_PATH } from '../src/pages/privacy-postar.mjs';
import { myroAppsPage, MYRO_PATHS } from '../src/pages/myro-apps.mjs';
import { medrunnerLegalPage } from '../src/pages/legal-medrunner.mjs';
import { medrunnerLegal } from '../src/content/medrunner-legal.mjs';
import { golfHaikuLegal } from '../src/content/golf-haiku-legal.mjs';
import { trucoLegalPage } from '../src/pages/legal-truco.mjs';
import { trucoRoyaleLegal } from '../src/content/truco-royale-legal.mjs';
import { PROJECTS } from '../src/content/projects.mjs';
import { APPS } from '../src/content/apps.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'static'), dist, { recursive: true });
// Sources below are bundled, so drop the unhashed copies.
rmSync(join(dist, 'assets/css'), { recursive: true, force: true });
rmSync(join(dist, 'assets/js'), { recursive: true, force: true });

// CSS order: tokens (shared design language with Forgetless) -> site layout -> motion.
const minCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').trim();
const css = minCss(['tokens.css', 'site.css', 'fx.css'].map((f) => readFileSync(join(root, 'static/assets/css', f), 'utf8')).join('\n'));
const js = readFileSync(join(root, 'static/assets/js/site.js'), 'utf8');
// Parallax bundle: GSAP + ScrollTrigger (vendored, license headers kept) and
// motion.js. site.js loads it on demand (wide screen, fine pointer, motion OK).
const motion = ['vendor/gsap.min.js', 'vendor/ScrollTrigger.min.js', 'motion.js']
  .map((f) => readFileSync(join(root, 'static/assets/js', f), 'utf8').trim()).join(';\n') + '\n';
const assets = {
  css: `/assets/css/site.${hash(css)}.css`,
  js: `/assets/js/site.${hash(js)}.js`,
  motion: `/assets/js/motion.${hash(motion)}.js`,
};
mkdirSync(join(dist, 'assets/css'), { recursive: true });
mkdirSync(join(dist, 'assets/js'), { recursive: true });
writeFileSync(join(dist, assets.css), css);
writeFileSync(join(dist, assets.js), js);
writeFileSync(join(dist, assets.motion), motion);
// Legal pages only: a separate stylesheet, so the shared bundle above (and
// every page that links it) is untouched by them.
const legalCss = minCss(readFileSync(join(root, 'static/assets/css/legal.css'), 'utf8'));
assets.legal = `/assets/css/legal.${hash(legalCss)}.css`;
writeFileSync(join(dist, assets.legal), legalCss);

// Pages
const pages = [];
const written = [];
const write = (path, html, { sitemap = true, alternates } = {}) => {
  const file = path.endsWith('/') ? join(dist, path, 'index.html') : join(dist, path + '.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  written.push(file);
  if (sitemap) pages.push({ path, alternates });
};
const ctx = { cfg, assets };

for (const lang of ['en', 'pt']) {
  write(lang === 'en' ? '/' : '/pt', homePage({ ...ctx, lang }), { alternates: { en: '/', pt: '/pt' } });
  for (const project of PROJECTS) {
    const slug = `projects/${project.slug}`;
    write(lang === 'en' ? `/${slug}` : `/pt/${slug}`, projectPage({ ...ctx, lang, project }), { alternates: { en: `/${slug}`, pt: `/pt/${slug}` } });
  }
}
// Golf Haiku privacy policy and terms. Fixed URLs: the store listings and the
// AdMob consent message link to them.
for (const doc of Object.values(golfHaikuLegal(cfg))) {
  for (const lang of ['en', 'pt']) write(doc.paths[lang], legalPage({ ...ctx, lang, doc }), { alternates: doc.paths });
}
// Myro Apps developer page: linked from the Play developer profile and used as
// Marketing/Support URL on the App Store. Self-styled, no site bundle.
for (const lang of ['en', 'pt']) write(MYRO_PATHS[lang], myroAppsPage({ ...ctx, lang }), { alternates: MYRO_PATHS });
// MedRunner privacy policy and terms (PT only, fixed URLs linked by the Play listing and the app).
for (const doc of Object.values(medrunnerLegal)) write(doc.path, medrunnerLegalPage({ ...ctx, doc }));
// Truco Royale privacy policy and support. Fixed URLs: both stores and the
// Google sign-in screen link to them.
for (const doc of Object.values(trucoRoyaleLegal(cfg))) {
  for (const lang of ['en', 'pt']) write(doc.paths[lang], trucoLegalPage({ ...ctx, lang, doc }), { alternates: doc.paths });
}
// Impressum of the Fahndungsamt YouTube channel: linked from the channel only,
// so it stays out of the sitemap (the page itself is noindex).
write(IMPRESSUM_CANAL_PATH, impressumCanalPage(ctx), { sitemap: false });
// Privacy policy of the channel's upload tool, for the Google OAuth consent screen.
write(PRIVACY_POSTAR_PATH, privacyPostarPage(ctx), { sitemap: false });
write('/404', notFound(ctx), { sitemap: false });

// Copy rule guard: no em or en dashes in any rendered page.
const dashes = written.filter((f) => /[–—]/.test(readFileSync(f, 'utf8')));
if (dashes.length) {
  console.error(`\n  ERROR: em/en dash found in:\n  ${dashes.map((f) => f.replace(root, '')).join('\n  ')}\n`);
  process.exit(1);
}

// sitemap.xml with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const loc = (p) => cfg.siteUrl + p;
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(({ path, alternates }) => `  <url>
    <loc>${loc(path)}</loc>
    <lastmod>${today}</lastmod>
${alternates ? `    <xhtml:link rel="alternate" hreflang="en" href="${loc(alternates.en)}"/>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${loc(alternates.pt)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc(alternates.en)}"/>
` : ''}  </url>`).join('\n')}
</urlset>
`);

writeFileSync(join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${cfg.siteUrl}/sitemap.xml
`);

// llms.txt: plain facts for AI assistants, generated from the same content.
const en = (o) => (o && o.en) || '';
writeFileSync(join(dist, 'llms.txt'), `# Gabriel Palmyro

> Mobile Engineer (Flutter) in São Paulo, Brazil. Mobile Engineer at CarOnSale (Germany, remote). Also builds and publishes his own apps. His software company develops and publishes mobile apps.

## Apps
${APPS.map((a) => `- [${a.name}](${a.url}): ${en(a.desc)}${a.stats ? ` (${a.stats.map(en).join(', ')})` : ''}`).join('\n')}

## Projects
${PROJECTS.map((p) => `- [${p.name}](${cfg.siteUrl}/projects/${p.slug}): ${en(p.short)}`).join('\n')}

## Company
- Legal name: ${cfg.company.legalName}
- CNPJ: ${cfg.company.cnpj}
- Location: ${cfg.company.city}, ${cfg.company.country}
- Contact: ${cfg.email}

## Links
- [Home (English)](${cfg.siteUrl}/)
- [Home (Portuguese)](${cfg.siteUrl}/pt)
- [GitHub](${cfg.github})
- [LinkedIn](${cfg.linkedin})
`);

if (!existsSync(join(dist, 'og/og-en.png'))) console.warn('  WARNING: OG images missing. Run: node scripts/render-images.mjs');
console.log(`Built ${written.length} pages into dist/ (site: ${cfg.siteUrl})`);
