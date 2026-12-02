// MedRunner privacy policy and terms of use, PT-BR only. Same shell as the
// Golf Haiku legal pages (legal.css), but a single language: no hreflang, no
// language switch. Canonical is the path itself (trailingSlash false).
import { head, bodyOpen, nav, footer, bodyClose, esc } from '../layout.mjs';
import { EFFECTIVE } from '../content/medrunner-legal.mjs';

export function medrunnerLegalPage({ cfg, assets, doc }) {
  const lang = 'pt';
  const paths = { pt: doc.path };
  const d = doc.doc;
  const extraHead = `<link rel="stylesheet" href="${assets.legal}">`;
  const sections = d.sections.map((s) => `<section aria-labelledby="${s.id}">
<h2 class="h3" id="${s.id}">${esc(s.h)}</h2>${s.html}
</section>`).join('\n');
  return `${head({ cfg, assets, lang, title: `${doc.title} | MedRunner`, desc: doc.desc, paths, extraHead })}
${bodyOpen({ lang, page: 'legal', paths })}
${nav({ lang, paths })}
<main id="main" class="pj legal">
<div class="wrap">
<header class="pj-head">
<p class="meta">Vigente a partir de <time datetime="${EFFECTIVE.iso}">${EFFECTIVE.pt}</time></p>
<h1 class="display sm">${esc(d.h1)}</h1>
<p class="lead">${esc(d.lead)}</p>
<p class="legal-rel">${doc.related}</p>
</header>
<div class="legal-doc">
${sections}
</div>
</div>
</main>
${footer({ cfg, lang, paths })}
${bodyClose}`;
}
