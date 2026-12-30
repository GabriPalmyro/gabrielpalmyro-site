// Truco Royale privacy policy and support page, EN + PT-BR. Same shell as the
// Golf Haiku legal pages (legal.css). The support page shows no date: it is
// also the home page given to the Google sign-in screen.
import { head, bodyOpen, nav, footer, bodyClose, esc } from '../layout.mjs';
import { EFFECTIVE } from '../content/truco-royale-legal.mjs';

const since = { en: 'Effective', pt: 'Vale a partir de' };

export function trucoLegalPage({ cfg, assets, lang, doc }) {
  const d = doc[lang];
  const paths = doc.paths;
  const extraHead = `<link rel="stylesheet" href="${assets.legal}">`;
  const meta = doc.key === 'privacy'
    ? `Truco Royale, ${since[lang].toLowerCase()} <time datetime="${EFFECTIVE.iso}">${EFFECTIVE[lang]}</time>`
    : 'Truco Royale';
  const sections = d.sections.map((s) => `<section aria-labelledby="${s.id}">
<h2 class="h3" id="${s.id}">${esc(s.h)}</h2>${s.html}
</section>`).join('\n');
  return `${head({ cfg, assets, lang, title: `${d.title} | Gabriel Palmyro`, desc: d.desc, paths, extraHead })}
${bodyOpen({ lang, page: 'legal', paths })}
${nav({ lang, paths })}
<main id="main" class="pj legal">
<div class="wrap">
<header class="pj-head">
<p class="meta">${meta}</p>
<h1 class="display sm">${esc(d.h1)}</h1>
<p class="lead">${esc(d.lead)}</p>
<p class="legal-rel">${d.related}</p>
</header>
<div class="legal-doc">
${sections}
</div>
</div>
</main>
${footer({ cfg, lang, paths })}
${bodyClose}`;
}
