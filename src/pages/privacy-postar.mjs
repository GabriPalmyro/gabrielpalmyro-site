// Privacy policy of "Fahndungsamt Postar", the private desktop tool that
// uploads and schedules videos on the Fahndungsamt YouTube channel through the
// YouTube APIs. Google asks for a public privacy policy URL before the OAuth
// app can leave "Testing". Linked from the OAuth consent screen only: not in
// the nav, not in the sitemap, and noindex. Reuses the legal page shell.
import { head, bodyOpen, nav, footer, bodyClose } from '../layout.mjs';

export const PRIVACY_POSTAR_PATH = '/privacy-fahndungsamt-postar';

const APP = {
  name: 'Fahndungsamt Postar',
  channel: 'Fahndungsamt',
  channelUrl: 'https://www.youtube.com/@Fahndungsamt',
  email: 'fahndungsamt@gabrielpalmyro.com',
  effective: '10 November 2026',
};

export function privacyPostarPage({ cfg, assets }) {
  const paths = { en: PRIVACY_POSTAR_PATH };
  const { legalName } = cfg.company;
  const extraHead = `<link rel="stylesheet" href="${assets.legal}">`;
  const nt = (s) => `<span translate="no">${s}</span>`;
  return `${head({ cfg, assets, lang: 'en', title: `${APP.name} Privacy Policy`, desc: `How ${APP.name} uses Google and YouTube data.`, paths, noindex: true, extraHead })}
${bodyOpen({ lang: 'en', page: 'legal', paths })}
${nav({ lang: 'en', paths })}
<main id="main" class="pj legal">
<div class="wrap">
<header class="pj-head">
<p class="meta">Effective ${APP.effective}</p>
<h1 class="display sm">${nt(APP.name)} Privacy Policy</h1>
<p class="lead">${nt(APP.name)} is a private tool that publishes videos on the YouTube channel <a href="${APP.channelUrl}" rel="noopener">${nt(APP.channel)}</a>. It is run by ${nt(legalName)} and used only by the channel owner. It is not offered to the public.</p>
</header>
<div class="legal-doc">
<section aria-labelledby="data">
<h2 class="h3" id="data">What it accesses</h2>
<p>When the channel owner signs in with Google, the tool asks for these YouTube permissions:</p>
<ul>
<li><strong>youtube.upload</strong>: upload the channel's own videos.</li>
<li><strong>youtube.force-ssl</strong>: set thumbnails, captions, playlists and a pinned comment on those videos.</li>
<li><strong>yt-analytics.readonly</strong>: read the channel's own view and retention numbers.</li>
</ul>
<p>It does not access other channels, other users, Gmail, Drive, contacts or any other Google data.</p>
</section>
<section aria-labelledby="use">
<h2 class="h3" id="use">How the data is used and stored</h2>
<p>The data is used only to publish the channel's videos and to read how they perform. The sign-in token is stored on the owner's own computer, readable only by that user account. Nothing is sent to our servers or to anyone else, and nothing is sold, shared or used for advertising.</p>
<p>The use of information received from Google APIs follows the <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener">Google API Services User Data Policy</a>, including the Limited Use requirements. Use of YouTube data also follows the <a href="https://www.youtube.com/t/terms" rel="noopener">YouTube Terms of Service</a> and the <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>.</p>
</section>
<section aria-labelledby="revoke">
<h2 class="h3" id="revoke">Removing access</h2>
<p>Access can be removed at any time at <a href="https://myaccount.google.com/permissions" rel="noopener">myaccount.google.com/permissions</a>. Deleting the token file on the owner's computer also ends access.</p>
</section>
<section aria-labelledby="contact">
<h2 class="h3" id="contact">Contact</h2>
<p><a href="mailto:${APP.email}" translate="no">${APP.email}</a></p>
</section>
</div>
</div>
</main>
${footer({ cfg, lang: 'en', paths })}
${bodyClose}`;
}
