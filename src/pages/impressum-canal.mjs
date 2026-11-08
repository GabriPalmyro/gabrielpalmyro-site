// Impressum (§ 5 DDG) of the Fahndungsamt YouTube channel, in German.
// Linked only from the channel ("Impressum" link and video descriptions):
// not in the nav, not in the sitemap, and noindex. Reuses the legal page shell
// and legal.css, so the shared bundle and every other page stay unchanged.
// The street address lives here on purpose (the law asks for it); keep it out
// of site.config.mjs, which by rule carries city and country only.
import { head, bodyOpen, nav, footer, bodyClose } from '../layout.mjs';

export const IMPRESSUM_CANAL_PATH = '/impressum-canal';

const CHANNEL = {
  name: 'Fahndungsamt',
  url: 'https://www.youtube.com/@Fahndungsamt',
  email: 'fahndungsamt@gabrielpalmyro.com',
  form: 'https://docs.google.com/forms/d/1xQDflQ7gg8Y1_FBrqkYtjUASLAWaKDoktkAy27kbsI0/viewform',
};

const SEAT = {
  street: 'Avenida Interlagos, 4455, Bloco Townhouse 11 05',
  district: 'Jardim Umuarama',
  cityLine: '04661-300 São Paulo, SP',
  country: 'Brasilien',
  nire: '35261095454',
  manager: 'Gabriel Palmyro Martins',
};

export function impressumCanalPage({ cfg, assets }) {
  const paths = { en: IMPRESSUM_CANAL_PATH };
  const { legalName, cnpj } = cfg.company;
  const extraHead = `<link rel="stylesheet" href="${assets.legal}">`;
  const nt = (s) => `<span translate="no">${s}</span>`;
  const html = `${head({ cfg, assets, lang: 'en', title: `Impressum · ${CHANNEL.name}`, desc: `Impressum des YouTube-Kanals ${CHANNEL.name}.`, paths, noindex: true, extraHead })}
${bodyOpen({ lang: 'en', page: 'legal', paths })}
${nav({ lang: 'en', paths })}
<main id="main" class="pj legal" lang="de">
<div class="wrap">
<header class="pj-head">
<p class="meta">YouTube-Kanal <a href="${CHANNEL.url}" rel="noopener">${CHANNEL.name}</a></p>
<h1 class="display sm">Impressum</h1>
<p class="lead">Angaben gemäß § 5 DDG</p>
</header>
<div class="legal-doc">
<section aria-labelledby="anbieter">
<h2 class="h3" id="anbieter">Anbieter</h2>
<p>${nt(legalName)}<br>(Gesellschaft mit beschränkter Haftung nach brasilianischem Recht)<br>${nt(SEAT.street)}<br>${nt(SEAT.district)}<br>${nt(SEAT.cityLine)}<br>${SEAT.country}</p>
<p>Vertreten durch: ${nt(SEAT.manager)}, Geschäftsführer</p>
</section>
<section aria-labelledby="kontakt">
<h2 class="h3" id="kontakt">Kontakt</h2>
<p>E-Mail: <a href="mailto:${CHANNEL.email}" translate="no">${CHANNEL.email}</a><br>Kontaktformular: <a href="${CHANNEL.form}" rel="noopener">zum Formular</a></p>
</section>
<section aria-labelledby="register">
<h2 class="h3" id="register">Registereintrag</h2>
<p>CNPJ: <span class="num" translate="no">${cnpj}</span><br>Junta Comercial do Estado de São Paulo (JUCESP), NIRE: <span class="num" translate="no">${SEAT.nire}</span></p>
<p>Umsatzsteuer-ID: nicht vorhanden</p>
</section>
<section aria-labelledby="verantwortlich">
<h2 class="h3" id="verantwortlich">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
<p>${nt(SEAT.manager)}, Anschrift wie oben</p>
</section>
</div>
</div>
</main>
${footer({ cfg, lang: 'en', paths })}
${bodyClose}`;
  // German document, English site chrome: the page language is German and the
  // shared nav and footer keep their own lang.
  return html
    .replace('<html lang="en"', '<html lang="de"')
    .replace('<header class="nav">', '<header class="nav" lang="en">')
    .replace('<footer class="foot">', '<footer class="foot" lang="en">');
}
