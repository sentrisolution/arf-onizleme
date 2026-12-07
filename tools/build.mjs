// ARF saytı: statik səhifə generatoru. İşlətmək: node tools/build.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const V = '3';
const SITE = 'https://arf.az';

const C = {
  name: 'ARF CONSTRUCTİON COMPANY MMC',
  phone1: '+994 55 278 00 55', tel1: '+994552780055',
  phone2: '+994 70 278 00 55', tel2: '+994702780055',
  wa: 'https://wa.me/994552780055?text=' + encodeURIComponent('Salam, ARF Construction ilə əlaqə saxlamaq istəyirəm.'),
  mail: 'info@arf.az',
  addr: 'Bakı şəhəri, Nərimanov rayonu, Albert Aqarunov küç. 14a, Turan 2 Biznes Mərkəzi',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Turan 2 Biznes Mərkəzi, Albert Aqarunov 14a, Nərimanov, Bakı'),
  mapEmbed: 'https://maps.google.com/maps?q=' + encodeURIComponent('Albert Aqarunov 14a, Nərimanov, Bakı') + '&z=16&output=embed',
  ig: 'https://www.instagram.com/arf_construction_company/',
  fb: 'https://www.facebook.com/arfconstructioncompany',
};

/* ---------- icons ---------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  caret: '<path d="M6 9l6 6 6-6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  crane: '<path d="M3 21h8M7 21V3l14 3H7M7 7l6 0M17 6v5"/><path d="M15 11h4v3h-4z"/>',
  ruler: '<path d="M21.3 15.3l-6 6a1 1 0 0 1-1.4 0L2.7 10.1a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0l11.2 11.2a1 1 0 0 1 0 1.4z"/><path d="M7.5 10.5l2-2M10.5 13.5l2-2M13.5 16.5l2-2"/>',
  truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  award: '<circle cx="12" cy="8" r="7"/><path d="M8.2 13.9L7 23l5-3 5 3-1.2-9.1"/>',
  layers: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  clip: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/>',
  bolt: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  drop: '<path d="M12 2.7l5.7 5.6a8 8 0 1 1-11.3 0z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  wind: '<path d="M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2M17.7 7.7A2.5 2.5 0 1 1 19.5 12H2"/>',
  handshake: '<path d="M11 17l2 2a1 1 0 0 0 3-3"/><path d="M14 14l2.5 2.5a1 1 0 0 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 0 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4"/><path d="M21 3l1 11h-2M3 3L2 14l6.5 6.5a1 1 0 0 0 3-3M3 4h8"/>',
};
const ico = (n, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none"/></svg>';
const FB = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.5V2h-3.4C10.6 2 10 4.6 10 6.3v2.2H7.5V12H10v10h4V12h3l.5-3.5H14z"/></svg>';
const WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.8-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.2 8.2 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.5c0-.2-.7-1.6-.9-2.2s-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6a4.2 4.2 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.3-.6-.4zM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.6A11.8 11.8 0 0 0 12 23.8 11.8 11.8 0 0 0 20.4 3.6z"/></svg>';

/* ---------- navigation ---------- */
const NAV = [
  { f: 'index.html', t: 'Ana səhifə', sub: [['#fealiyyet', 'ARF CONSTRUCTİON COMPANY MMC fəaliyyəti']] },
  { f: 'haqqimizda.html', t: 'Haqqımızda', sub: [['#tarixce', 'Tarixçə'], ['#missiya', 'Missiya'], ['#vizyon', 'Vizyon'], ['#deyerler', 'Dəyərlər'], ['#sertifikatlar', 'Sertifikatlar və lisenziyalar']] },
  { f: 'fealiyyet-saheleri.html', t: 'Fəaliyyət sahələri', sub: [['#tikinti', 'Tikinti'], ['#layihelendirme', 'Layihələndirmə'], ['#techizat', 'Təchizat'], ['#dizayn', 'Dizayn']] },
  { f: 'layihelerimiz.html', t: 'Layihələrimiz', sub: [['#aktiv', 'Aktiv layihələr'], ['#tamamlanmis', 'Tamamlanmış layihələr'], ['#davam-eden', 'Davam edən layihələr']] },
  { f: 'tikinti-gundeliyi.html', t: 'Tikinti gündəliyi', sub: [['#is-prosesleri', 'İş prosesləri'], ['#tikinti-merheleleri', 'Tikinti mərhələləri']] },
  { f: 'texniki-standartlar.html', t: 'Texniki standartlar', sub: [['#materiallar', 'Materiallar'], ['#muhendislik-helleri', 'Mühəndislik həlləri']] },
  { f: 'komanda.html', t: 'Komanda', sub: [['#rehberlik', 'Rəhbərlik'], ['#mutexessisler', 'Mütəxəssislər']] },
  { f: 'partnyorlar.html', t: 'Partnyorlar', sub: [['#sirketler', 'Əməkdaşlıq etdiyimiz şirkətlər']] },
  { f: 'bloq.html', t: 'Bloq / Xəbərlər', sub: [['#yenilikler', 'Yeniliklər'], ['#sirket-xeberleri', 'Şirkət xəbərləri']] },
  { f: 'elaqe.html', t: 'Əlaqə', sub: [['#muraciet', 'Müraciət'], ['#emekdasliq', 'Əməkdaşlıq']] },
];

const header = (cur) => `
<a class="skip" href="#main">Məzmuna keç</a>
<header class="hdr">
  <div class="wrap hdr__in">
    <a class="hdr__logo" href="index.html" aria-label="ARF Construction, ana səhifə"><img src="assets/img/logo-white.png" alt="ARF Construction Company" width="69" height="46"></a>
    <nav class="nav" id="nav" aria-label="Əsas menyu">
      <ul>
${NAV.map((n) => `        <li class="has-sub"><a href="${n.f}"${n.f === cur ? ' aria-current="page"' : ''}>${n.t}${ico('caret', 'caret')}</a>
          <ul class="sub">${n.sub.map(([h, t]) => `<li><a href="${n.f}${h}">${t}</a></li>`).join('')}</ul></li>`).join('\n')}
      </ul>
    </nav>
    <a class="btn btn--brand hdr__cta" href="tel:${C.tel1}">${ico('phone')}Zəng et</a>
    <button class="burger" type="button" aria-controls="nav" aria-expanded="false" aria-label="Menyunu aç"><span></span></button>
  </div>
</header>`;

const footer = () => `
<footer class="ftr">
  <div class="wrap">
    <div class="ftr__top">
      <div>
        <a class="ftr__logo" href="index.html"><img src="assets/img/logo-white.png" alt="ARF Construction Company" width="84" height="56" loading="lazy"></a>
        <p style="margin-top:20px;max-width:340px">2017-ci ildən bəri bağ evləri, villalar, həyət evləri və çoxmərtəbəli binaların tikintisini keyfiyyət, etibar və peşəkarlıqla həyata keçiririk.</p>
        <div class="soc">
          <a href="${C.ig}" target="_blank" rel="noopener" aria-label="Instagram">${IG}</a>
          <a href="${C.fb}" target="_blank" rel="noopener" aria-label="Facebook">${FB}</a>
          <a href="${C.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${WA}</a>
        </div>
      </div>
      <div>
        <h4>Şirkət</h4>
        <ul>${NAV.slice(1, 5).map((n) => `<li><a href="${n.f}">${n.t}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Keçidlər</h4>
        <ul>${NAV.slice(5).map((n) => `<li><a href="${n.f}">${n.t}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>İş qrafiki</h4>
        <dl class="hours">
          <dt>İş günləri</dt><dd>Bazar ertəsi, Cümə</dd>
          <dt>İş saatları</dt><dd>09:00 / 18:00</dd>
        </dl>
        <ul style="margin-top:20px">
          <li><a href="tel:${C.tel1}">${C.phone1}</a></li>
          <li><a href="tel:${C.tel2}">${C.phone2}</a></li>
          <li><a href="mailto:${C.mail}">${C.mail}</a></li>
          <li><a href="${C.maps}" target="_blank" rel="noopener">Turan 2 Biznes Mərkəzi, Bakı</a></li>
        </ul>
      </div>
    </div>
    <div class="ftr__big" aria-hidden="true">ARF</div>
    <div class="ftr__bot">
      <span>© ${new Date().getFullYear()} ${C.name}. Bütün hüquqlar qorunur. <span class="sby">website by <a href="https://sentri.az/" target="_blank" rel="noopener"><i aria-hidden="true"></i>Sentri</a></span></span>
      <span>Bazar ertəsi, Cümə | 09:00 / 18:00</span>
    </div>
  </div>
</footer>
<a class="wa" href="${C.wa}" target="_blank" rel="noopener" aria-label="WhatsApp ilə yazın">${WA}</a>`;

const layout = ({ file, title, desc, body, preload = '' }) => `<!DOCTYPE html>
<html lang="az">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0E0E10">
<link rel="canonical" href="${SITE}/${file === 'index.html' ? '' : file}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="assets/img/hero.webp">
<link rel="icon" type="image/png" href="assets/img/favicon.png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/jakarta-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/jakarta-latin-ext.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="assets/css/site.css?v=${V}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'GeneralContractor', name: C.name, url: SITE, telephone: C.tel1, email: C.mail, address: { '@type': 'PostalAddress', streetAddress: 'Albert Aqarunov 14a, Turan 2 Biznes Mərkəzi', addressLocality: 'Bakı', addressCountry: 'AZ' }, openingHours: 'Mo-Fr 09:00-18:00', sameAs: [C.ig, C.fb] })}</script>
</head>
<body>
${header(file)}
<main id="main">
${body}
</main>
${footer()}
<script src="assets/js/site.js?v=${V}" defer></script>
</body>
</html>
`;

/* ---------- shared blocks ---------- */
const img = (src, alt, w, h, extra = '') => `<img src="assets/img/${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async"${extra}>`;
const pageHero = (title, lead, bg, file, crumb) => {
  const n = NAV.find((x) => x.f === file);
  return `<section class="phero">
  ${img(bg, '', 1200, 800, ' fetchpriority="high"').replace(' loading="lazy"', '')}
  <div class="wrap">
    <nav class="crumbs" aria-label="Naviqasiya"><a href="index.html">Ana səhifə</a><span>/</span><span>${crumb}</span></nav>
    <h1>${title}</h1>
    <p>${lead}</p>
    <div class="jump">${n.sub.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
  </div>
</section>`;
};
const head = (chip, h2, p = '', extra = '') => `<div class="head rv"><div><span class="chip">${chip}</span><h2>${h2}</h2></div>${p ? `<p>${p}</p>` : ''}${extra}</div>`;
const arrowBtn = (href, label, cls = 'btn--brand') => `<a class="btn ${cls}" href="${href}">${label}${ico('arrow')}</a>`;

const SERVICES = [
  { id: 'tikinti', t: 'Tikinti', img: 'projects/karkas-2.webp', s: 'Bağ evlərindən çoxmərtəbəli binalara qədər tam tikinti dövrü.', icon: 'crane' },
  { id: 'layihelendirme', t: 'Layihələndirmə', img: 'projects/muhendis.webp', s: 'Memarlıq, konstruktiv və mühəndis kommunikasiya layihələri.', icon: 'ruler' },
  { id: 'techizat', t: 'Təchizat', img: 'projects/bunovre.webp', s: 'Sertifikatlı tikinti materiallarının vaxtında çatdırılması.', icon: 'truck' },
  { id: 'dizayn', t: 'Dizayn', img: 'projects/qonaq-otagi.webp', s: 'Fasad, interyer və landşaft dizaynı, 3D vizuallaşdırma.', icon: 'pen' },
];
const serviceCards = () => `<div class="cards">${SERVICES.map((s, i) => `
  <a class="card rv" href="fealiyyet-saheleri.html#${s.id}" style="transition-delay:${i * 80}ms">
    ${img(s.img, s.t, 600, 800)}
    <span class="card__no">0${i + 1}</span><span class="arrow">${ico('arrow')}</span>
    <div class="card__body"><h3>${s.t}</h3><p>${s.s}</p></div>
  </a>`).join('')}
</div>`;

const PROJECTS = [
  { s: 'active', st: 'Aktiv', t: 'Çoxmərtəbəli yaşayış binası', l: 'Bakı', img: 'projects/bina-1.webp', w: 1200, h: 800, wide: true },
  { s: 'active', st: 'Aktiv', t: 'Fərdi villa layihəsi', l: 'Abşeron', img: 'projects/villa.webp', w: 1200, h: 1200 },
  { s: 'ongoing', st: 'Davam edir', t: 'Monolit karkas tikintisi', l: 'Bakı', img: 'projects/karkas-2.webp', w: 1000, h: 1000 },
  { s: 'ongoing', st: 'Davam edir', t: 'Yaşayış kompleksi, karkas mərhələsi', l: 'Bakı', img: 'projects/karkas.webp', w: 1000, h: 1000 },
  { s: 'ongoing', st: 'Davam edir', t: 'Bünövrə və armatur işləri', l: 'Abşeron', img: 'projects/bunovre.webp', w: 1000, h: 1000 },
  { s: 'done', st: 'Tamamlanıb', t: 'Yaşayış kompleksi və həyətyanı ərazi', l: 'Bakı', img: 'projects/kompleks.webp', w: 1000, h: 1000 },
  { s: 'done', st: 'Tamamlanıb', t: 'Bağ evi', l: 'Abşeron', img: 'projects/bag-evi.webp', w: 1200, h: 1200 },
  { s: 'done', st: 'Tamamlanıb', t: 'Həyət evi', l: 'Bakı', img: 'projects/heyet-evi.webp', w: 1078, h: 853 },
  { s: 'done', st: 'Tamamlanıb', t: 'Yaşayış binaları', l: 'Bakı', img: 'projects/bina-2.webp', w: 1200, h: 800, wide: true },
  { s: 'done', st: 'Tamamlanıb', t: 'Qonaq otağı, interyer', l: 'Bakı', img: 'projects/qonaq-otagi.webp', w: 1200, h: 1200 },
  { s: 'done', st: 'Tamamlanıb', t: 'Yataq otağı, interyer', l: 'Bakı', img: 'projects/yataq-otagi.webp', w: 1200, h: 1200 },
];
const projCard = (p, wide = p.wide) => `<article class="proj${wide ? ' proj--w' : ''} rv" data-s="${p.s}">
    ${img(p.img, p.t, p.w, p.h)}
    <span class="status status--${p.s}">${p.st}</span>
    <div class="proj__cap glass"><div><h3>${p.t}</h3><span>${p.l}</span></div><span class="arrow" aria-hidden="true">${ico('arrow')}</span></div>
  </article>`;

const PARTNERS = [
  ['abb.webp', 'ABB, Azərbaycan Beynəlxalq Bankı'], ['aral-group.webp', 'Aral Group'], ['atia.webp', 'ATİA, Azərbaycan Tikinti İstehsalçıları Assosiasiyası'],
  ['fortis-group.webp', 'Fortis Group'], ['greenville.webp', 'Greenville Residence'], ['mirvari-city.webp', 'Mirvari City'], ['star-life.webp', 'Star Life Residence'],
];
const logoStrip = () => {
  const row = PARTNERS.map(([f, a]) => img('partners/' + f, a, 1013, 455)).join('');
  return `<div class="logos" aria-label="Partnyorlarımız"><div class="logos__track">${row}${row.replaceAll('alt="', 'aria-hidden="true" alt="')}</div></div>`;
};

const TEAM = [
  { n: 'Əfqan Dostuyev', r: 'Baş direktor', img: 'efqan-dostuyev.webp', g: 'lead' },
  { n: 'Rəvanov Faiq', r: 'Ümumi işlər üzrə baş mühəndis', img: 'revanov-faiq.webp', g: 'lead' },
  { n: 'Şahbazlı Rəfael', r: 'Mühəndis', img: 'sahbazli-refael.webp', g: 'spec' },
  { n: 'Yusifova Aytən', r: 'Baş ofis meneceri', img: 'yusifova-ayten.webp', g: 'spec' },
  { n: 'Dostuzadə Ruslan', r: 'Ofis meneceri', img: 'dostuzade-ruslan.webp', g: 'spec' },
];
const member = (m, i = 0) => `<article class="member rv" style="transition-delay:${i * 70}ms"><div class="member__ph">${img('team/' + m.img, m.n, 600, 720)}</div><h3>${m.n}</h3><p>${m.r}</p></article>`;

const nums = (cls = '') => `<div class="nums${cls}">
  <div class="rv"><b><span data-to="9">9</span><i>+</i></b><span>il təcrübə (2017-ci ildən)</span></div>
  <div class="rv"><b><span data-to="16">16</span><i>+</i></b><span>icra olunmuş layihə</span></div>
  <div class="rv"><b><span data-to="15">15</span></b><span>peşəkar mütəxəssis</span></div>
  <div class="rv"><b><span data-to="15">15</span><i>+</i></b><span>daimi müştəri və partnyor</span></div>
</div>`;

const cta = (h = 'Layihənizi <em>bizimlə</em> başladın', p = 'Torpaq sahəniz və ya ideyanız var? Mühəndislərimiz ödənişsiz ilkin məsləhət verib sizin üçün uyğun həll və smeta hazırlayar.') => `<section class="sec--tight"><div class="wrap">
  <div class="cta rv">
    ${img('projects/isciler.webp', '', 1200, 801)}
    <div><span class="chip chip--d">Əməkdaşlıq</span><h2 style="margin-top:18px">${h}</h2><p>${p}</p></div>
    <div class="cta__btns"><a class="btn btn--brand" href="elaqe.html#muraciet">Müraciət et${ico('arrow')}</a><a class="btn btn--ghost" href="tel:${C.tel1}">${ico('phone')}${C.phone1}</a></div>
  </div>
</div></section>`;

const contactRows = () => `<div class="cinfo">
  <a class="crow rv" href="tel:${C.tel1}"><span class="ico">${ico('phone')}</span><span><small>Mobil</small><b>${C.phone1}</b></span></a>
  <a class="crow rv" href="tel:${C.tel2}"><span class="ico">${ico('phone')}</span><span><small>Mobil</small><b>${C.phone2}</b></span></a>
  <a class="crow rv" href="${C.wa}" target="_blank" rel="noopener"><span class="ico" style="color:#1DA851;background:rgba(37,211,102,.14)">${WA}</span><span><small>WhatsApp</small><b>Mesaj göndərin</b></span></a>
  <a class="crow rv" href="${C.ig}" target="_blank" rel="noopener"><span class="ico">${IG}</span><span><small>Instagram</small><b>@arf_construction_company</b></span></a>
  <a class="crow rv" href="mailto:${C.mail}"><span class="ico">${ico('mail')}</span><span><small>E-poçt</small><b>${C.mail}</b></span></a>
  <a class="crow rv" href="${C.maps}" target="_blank" rel="noopener"><span class="ico">${ico('pin')}</span><span><small>Ünvan, Google Maps</small><b>${C.addr}</b></span></a>
  <div class="crow rv"><span class="ico">${ico('clock')}</span><span><small>İş qrafiki</small><b>Bazar ertəsi, Cümə | 09:00 / 18:00</b></span></div>
</div>`;

const form = (id = 'muraciet') => `<form class="form rv" id="${id}-form" novalidate>
  <h3>Bizə yazın</h3>
  <p>Formu doldurun, mesajınız birbaşa WhatsApp vasitəsilə komandamıza çatacaq.</p>
  <div class="seg" role="group" aria-label="Müraciət növü"><button type="button" class="is-on" data-v="Müraciət" aria-pressed="true">Müraciət</button><button type="button" data-v="Əməkdaşlıq" aria-pressed="false">Əməkdaşlıq</button></div>
  <input type="hidden" name="type" value="Müraciət">
  <div class="fgrid">
    <div class="field"><label for="${id}-ad">Ad, soyad</label><input id="${id}-ad" name="ad" autocomplete="name" required></div>
    <div class="field"><label for="${id}-tel">Telefon</label><input id="${id}-tel" name="tel" type="tel" autocomplete="tel" inputmode="tel" required></div>
    <div class="field field--full" data-only="Müraciət"><label for="${id}-xidmet">Xidmət</label><select id="${id}-xidmet" name="xidmet"><option>Tikinti</option><option>Layihələndirmə</option><option>Təchizat</option><option>Dizayn</option><option>Digər</option></select></div>
    <div class="field field--full" data-only="Əməkdaşlıq" hidden><label for="${id}-sirket">Şirkət adı</label><input id="${id}-sirket" name="sirket" autocomplete="organization"></div>
    <div class="field field--full"><label for="${id}-msj">Mesaj</label><textarea id="${id}-msj" name="msj"></textarea></div>
  </div>
  <button class="btn btn--brand" type="submit">${WA}Göndər</button>
  <p class="form__note">Göndər düyməsi WhatsApp pəncərəsini açır. İstəsəniz <a href="mailto:${C.mail}" style="text-decoration:underline">${C.mail}</a> ünvanına da yaza bilərsiniz.</p>
</form>`;

/* ---------- pages ---------- */
const pages = [];

/* HOME */
pages.push({
  file: 'index.html',
  title: 'ARF Construction Company | Gələcəyinizi bizimlə inşa edin',
  desc: 'ARF CONSTRUCTİON COMPANY MMC: 2017-ci ildən Bakıda bağ evləri, villalar, həyət evləri və çoxmərtəbəli binaların tikintisi, layihələndirmə, təchizat və dizayn.',
  preload: '<link rel="preload" as="image" href="assets/img/hero.webp" media="(min-width:761px)">\n<link rel="preload" as="image" href="assets/img/hero-m.webp" media="(max-width:760px)">\n',
  body: `
<section class="hero">
  <div class="hero__bg"><picture><source media="(max-width:760px)" srcset="assets/img/hero-m.webp"><img src="assets/img/hero.webp" alt="ARF Construction tərəfindən inşa olunmuş müasir villa" width="1280" height="720" fetchpriority="high"></picture></div>
  <div class="wrap hero__in">
    <div>
      <span class="chip chip--d">ARF CONSTRUCTİON COMPANY MMC</span>
      <h1 style="margin-top:22px">Gələcəyinizi <em>bizimlə</em> inşa edin.</h1>
      <p class="hero__lead">Keyfiyyət, etibar və peşəkarlıqla həyata keçirilən tikinti layihələri.</p>
      <div class="hero__btns">${arrowBtn('layihelerimiz.html', 'Layihələrimiz')}<a class="btn btn--ghost" href="elaqe.html#muraciet">Müraciət et</a></div>
    </div>
    <div class="glass stat-card">
      <div class="stat-card__top"><span>Layihə göstəriciləri</span><a class="arrow" href="layihelerimiz.html" aria-label="Layihələrə bax">${ico('arrow')}</a></div>
      <div class="stat-card__big"><b>2017</b><span>ildən bəri<br>tikinti bazarında</span></div>
      <div class="stat-card__row">
        <div><b>16+</b><span>Layihə</span></div>
        <div><b>15</b><span>Mütəxəssis</span></div>
        <div><b>15+</b><span>Partnyor</span></div>
      </div>
    </div>
  </div>
</section>
<div class="dark" style="border-top:1px solid var(--line-d)"><div class="wrap">${logoStrip()}</div></div>

<section class="sec" id="fealiyyet">
  <div class="wrap split">
    <div class="split__media rv">
      ${img('projects/villa.webp', 'ARF tərəfindən tikilmiş villa', 1200, 1200)}
      <div class="badge-float"><b>2017</b><span>ildən bəri<br>layihələrə imza atırıq</span></div>
    </div>
    <div class="rv">
      <span class="chip">ARF CONSTRUCTİON COMPANY MMC fəaliyyəti</span>
      <h2 class="h2">Yeni və unikal <em>məkanlar</em> yaratmaqda təcrübə</h2>
      <p class="lead" style="margin-top:22px">“ARF CONSTRUCTİON COMPANY MMC” təmir tikinti şirkəti olaraq 2017-ci ilin may ayından fəaliyyət göstərir. Şirkət təkcə fərdi bağ evləri, villalar və həyət evləri deyil, sifarişlə çoxmərtəbəli binaların inşasını da həyata keçirir.</p>
      <p style="color:var(--muted)">Hər bir layihə yüksək keyfiyyətli və dünya standartlarına cavab verən tikinti materiallarından istifadə edilməklə ərsəyə gətirilir.</p>
      <ul class="ticks"><li>Bağ evləri</li><li>Villalar</li><li>Həyət evləri</li><li>Çoxmərtəbəli binalar</li><li>Təchizat</li><li>Memarlıq, dizayn</li></ul>
      ${arrowBtn('haqqimizda.html', 'Haqqımızda ətraflı', 'btn--dark')}
    </div>
  </div>
  <div class="wrap" style="margin-top:90px">${nums()}</div>
</section>

<section class="sec cream">
  <div class="wrap">
    ${head('Fəaliyyət sahələri', 'Layihənin hər mərhələsi üçün <em>bir ünvan</em>', 'Layihələndirmədən açar təhvilə qədər bütün işləri vahid komanda və vahid məsuliyyətlə idarə edirik.')}
    ${serviceCards()}
  </div>
</section>

<section class="sec dark">
  <div class="wrap">
    ${head('Layihələrimiz', 'Müasir tələblərə uyğun, <em>kreativ</em> ideyalarla', '', `<div class="tabs" data-filter="#home-proj" role="group" aria-label="Layihə filtri"><button class="tab is-on" data-f="all" aria-pressed="true">Hamısı</button><button class="tab" data-f="active" aria-pressed="false">Aktiv</button><button class="tab" data-f="ongoing" aria-pressed="false">Davam edən</button><button class="tab" data-f="done" aria-pressed="false">Tamamlanmış</button></div>`)}
    <div class="pgrid" id="home-proj">
      ${[PROJECTS[0], PROJECTS[1], PROJECTS[2], PROJECTS[3], PROJECTS[6], PROJECTS[5], PROJECTS[7], PROJECTS[8]].map((p, i) => projCard(p, i === 0 || i === 7)).join('\n      ')}
    </div>
    <div style="margin-top:40px;text-align:center">${arrowBtn('layihelerimiz.html', 'Bütün layihələr')}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${head('Tikinti gündəliyi', 'İşi düzgün etmək <em>təkrar etməkdən</em> daha ucuzdur', 'Şəffaf və planlı proses: hər mərhələ razılaşdırılır, sənədləşdirilir və vaxtında təhvil verilir.')}
    <div class="steps">
      <div class="step rv"><div class="step__n">01</div><h3>Müraciət və ölçmə</h3><p>Ərazini yerində ölçür, istəklərinizi dinləyir və texniki imkanları qiymətləndiririk.</p></div>
      <div class="step rv"><div class="step__n">02</div><h3>Layihə və smeta</h3><p>Memarlıq həlli, konstruktiv hesablamalar və şəffaf smeta hazırlanır, müqavilə bağlanır.</p></div>
      <div class="step rv"><div class="step__n">03</div><h3>Tikinti və təhvil</h3><p>Mühəndis nəzarəti altında tikinti aparılır, hər mərhələ barədə hesabat verilir və obyekt təhvil olunur.</p></div>
    </div>
    <div style="margin-top:36px">${arrowBtn('tikinti-gundeliyi.html', 'Prosesə ətraflı baxın', 'btn--line')}</div>
  </div>
</section>

<section class="sec cream">
  <div class="wrap">
    ${head('Komanda', 'Peşəkar <em>işçi heyəti</em>', 'Mühəndislər, memarlar və layihə menecerlərindən ibarət komandamız hər layihəyə şəxsi məsuliyyətlə yanaşır.', arrowBtn('komanda.html', 'Komanda', 'btn--dark'))}
    <div class="team">${TEAM.map(member).join('')}</div>
  </div>
</section>

${cta()}

<section class="sec">
  <div class="wrap contact">
    <div>
      <span class="chip">Əlaqə</span>
      <h2 class="h2" style="margin-bottom:30px">Suallarınızı <em>məmnuniyyətlə</em> cavablandırarıq</h2>
      ${contactRows()}
    </div>
    ${form('home')}
  </div>
</section>`,
});

/* ABOUT */
pages.push({
  file: 'haqqimizda.html',
  title: 'Haqqımızda | ARF Construction Company',
  desc: 'ARF CONSTRUCTİON COMPANY MMC haqqında: tarixçə, missiya, vizyon, dəyərlər, sertifikatlar və lisenziyalar.',
  body: `
${pageHero('Etibarla <em>inşa</em> olunan tarix', '2017-ci ilin may ayından bəri Bakı və Abşeronda fərdi evlərdən çoxmərtəbəli binalara qədər onlarla obyekti təhvil vermişik.', 'projects/bina-2.webp', 'haqqimizda.html', 'Haqqımızda')}

<section class="sec" id="tarixce">
  <div class="wrap split">
    <div class="rv">
      <span class="chip">Tarixçə</span>
      <h2 class="h2">Kiçik komandadan <em>tam xidmətli</em> tikinti şirkətinə</h2>
      <p class="lead" style="margin-top:22px">“ARF CONSTRUCTİON COMPANY MMC” təmir tikinti şirkəti olaraq 2017-ci ilin may ayından fəaliyyətə başlayıb və yarandığı gündən bəri bir çox layihəyə imza atıb.</p>
      <div class="tl" style="margin-top:36px">
        <div class="tl__i"><b>2017</b><h3>Şirkətin yaranması</h3><p>Mayda fəaliyyətə başladıq: ilk təmir və fərdi ev layihələri.</p></div>
        <div class="tl__i"><b>2018 / 2020</b><h3>Bağ evləri və villalar</h3><p>Abşeron bağlarında villa və həyət evlərinin açar təhvil tikintisi.</p></div>
        <div class="tl__i"><b>2021 / 2023</b><h3>Çoxmərtəbəli binalar</h3><p>Sifarişlə monolit karkas yaşayış binalarının inşası, iri tərtibatçılarla əməkdaşlıq.</p></div>
        <div class="tl__i"><b>Bu gün</b><h3>Tam dövrlü xidmət</h3><p>Tikinti, layihələndirmə, təchizat və dizayn bir komandada.</p></div>
      </div>
    </div>
    <div class="split__media rv">
      ${img('projects/kompleks.webp', 'ARF tərəfindən inşa olunmuş yaşayış kompleksi', 1000, 1000)}
      <div class="badge-float"><b>16+</b><span>təhvil verilmiş<br>layihə</span></div>
    </div>
  </div>
</section>

<section class="sec cream">
  <div class="wrap">
    <div class="mv">
      <div class="panel box--dark rv" id="missiya">
        <span class="chip chip--d" style="align-self:flex-start">Missiya</span>
        <div><h3>Arzuladığınız məkanı <em style="color:var(--brand)">vaxtında</em> və keyfiyyətlə təhvil vermək</h3>
        <p style="color:var(--muted-d)">Kreativ ideyalarla arzuladığınız dizayn və görünüşə sahib obyektləri müasir tələblərə uyğun şəkildə istifadənizə vermək.</p></div>
      </div>
      <div class="panel box--brand rv" id="vizyon">
        <span class="chip chip--d" style="align-self:flex-start;border-color:rgba(255,255,255,.35)">Vizyon</span>
        <div><h3>Azərbaycanda <em>etibar</em> sözünün sinoniminə çevrilmək</h3>
        <p>Hər layihədə dünya standartlarını tətbiq edərək bölgənin ən etibarlı tikinti tərəfdaşlarından biri olmaq.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="deyerler">
  <div class="wrap">
    ${head('Dəyərlər', 'Hər tikintinin <em>təməlində</em> duran prinsiplər')}
    <div class="grid4">
      <div class="box rv"><span class="ico">${ico('award')}</span><h3>Keyfiyyət</h3><p>Yalnız sertifikatlı materiallar və yoxlanılmış texnologiyalar.</p></div>
      <div class="box rv"><span class="ico">${ico('shield')}</span><h3>Etibar</h3><p>Müqavilədə yazılan müddət və büdcəyə sadiqlik.</p></div>
      <div class="box rv"><span class="ico">${ico('users')}</span><h3>Peşəkarlıq</h3><p>Hər obyektdə təcrübəli mühəndis və ustalar.</p></div>
      <div class="box rv"><span class="ico">${ico('eye')}</span><h3>Şəffaflıq</h3><p>Açıq smeta, mərhələli hesabat, sürprizsiz qiymət.</p></div>
    </div>
  </div>
</section>

<section class="sec dark" id="sertifikatlar">
  <div class="wrap">
    ${head('Sertifikatlar və lisenziyalar', 'Qanuni, <em>sənədləşdirilmiş</em> və yoxlanıla bilən fəaliyyət', 'Fəaliyyətimiz Azərbaycan Respublikasının qanunvericiliyinə uyğun qurulub. Sənədlərin surətləri sorğu əsasında təqdim olunur.')}
    <div class="grid3">
      <div class="box rv"><span class="ico">${ico('doc')}</span><h3>Dövlət qeydiyyatı</h3><p>${C.name} hüquqi şəxs kimi rəsmi qeydiyyatdadır.</p></div>
      <div class="box rv"><span class="ico">${ico('clip')}</span><h3>Tikinti normaları</h3><p>Layihə və icra işləri qüvvədə olan tikinti norma və qaydalarına (AzDTN) uyğun aparılır.</p></div>
      <div class="box rv"><span class="ico">${ico('award')}</span><h3>Material sertifikatları</h3><p>İstifadə olunan hər material uyğunluq sertifikatı və keyfiyyət pasportu ilə təmin edilir.</p></div>
    </div>
    <div style="margin-top:36px">${arrowBtn('elaqe.html#muraciet', 'Sənədləri sorğula')}</div>
  </div>
</section>
${cta()}`,
});

/* SERVICES */
const svcDetail = (s, i, list, text) => `<section class="sec${i % 2 ? ' cream' : ''}" id="${s.id}">
  <div class="wrap split">
    <div class="split__media rv"${i % 2 ? ' style="order:2"' : ''}>${img(s.img, s.t, 1000, 1000)}<div class="badge-float"><b>0${i + 1}</b><span>${s.t}</span></div></div>
    <div class="rv">
      <span class="ico">${ico(s.icon)}</span>
      <h2 class="h2">${s.t}</h2>
      <p class="lead" style="margin-top:18px">${text}</p>
      <ul class="ticks">${list.map((x) => `<li>${x}</li>`).join('')}</ul>
      ${arrowBtn('elaqe.html#muraciet', 'Qiymət təklifi alın', 'btn--dark')}
    </div>
  </div>
</section>`;
pages.push({
  file: 'fealiyyet-saheleri.html',
  title: 'Fəaliyyət sahələri | ARF Construction Company',
  desc: 'Tikinti, layihələndirmə, təchizat və dizayn: ARF Construction-ın xidmətləri.',
  body: `
${pageHero('Fəaliyyət <em>sahələri</em>', 'Tikinti, layihələndirmə, təchizat və dizayn: layihənizin bütün mərhələləri bir komandanın məsuliyyətində.', 'projects/karkas.webp', 'fealiyyet-saheleri.html', 'Fəaliyyət sahələri')}
<section class="sec--tight cream"><div class="wrap">${serviceCards()}</div></section>
${svcDetail(SERVICES[0], 0, ['Bağ evləri və villalar', 'Həyət evləri', 'Çoxmərtəbəli binalar', 'Monolit və karkas işləri', 'Təmir və yenidənqurma', 'Açar təhvil'], 'Bünövrədən dama qədər bütün tikinti işlərini öz mühəndis heyətimizlə, mərhələli nəzarət və hesabatla icra edirik.')}
${svcDetail(SERVICES[1], 1, ['Eskiz və konsepsiya', 'Memarlıq layihəsi', 'Konstruktiv hesablama', 'Elektrik, su, kanalizasiya', 'İstilik və ventilyasiya', 'Smeta sənədləri'], 'Torpaq sahəsinin təhlilindən işçi layihəyə qədər, normativlərə uyğun və iqtisadi baxımdan səmərəli həllər hazırlayırıq.')}
${svcDetail(SERVICES[2], 2, ['Beton və armatur', 'Kərpic və blok', 'İzolyasiya materialları', 'Fasad sistemləri', 'Dam örtükləri', 'Logistika və anbar'], 'Etibarlı istehsalçılarla birbaşa əməkdaşlıq sayəsində sertifikatlı materialları optimal qiymətə və vaxtında obyektə çatdırırıq.')}
${svcDetail(SERVICES[3], 3, ['Fasad dizaynı', 'İnteryer dizaynı', '3D vizuallaşdırma', 'Landşaft dizaynı', 'Mebel və işıqlandırma', 'Müəllif nəzarəti'], 'Yaşam tərzinizə uyğun funksional və estetik məkanlar düşünür, layihəni real tikinti imkanları ilə uzlaşdırırıq.')}
${cta()}`,
});

/* PROJECTS */
const projSection = (id, chip, h, p, s, cls = '') => {
  const list = PROJECTS.filter((x) => x.s === s);
  return `<section class="sec${cls}" id="${id}"><div class="wrap">
    ${head(chip, h, p)}
    <div class="pgrid">${list.map((x, i) => projCard(x, list.length % 3 === 2 && i === 0 ? true : x.wide && list.length > 3)).join('\n')}</div>
  </div></section>`;
};
pages.push({
  file: 'layihelerimiz.html',
  title: 'Layihələrimiz | ARF Construction Company',
  desc: 'ARF Construction-ın aktiv, davam edən və tamamlanmış tikinti layihələri.',
  body: `
${pageHero('Layihə<em>lərimiz</em>', 'Fərdi villalardan yaşayış komplekslərinə qədər: aktiv, davam edən və tamamlanmış obyektlərimiz.', 'projects/bina-1.webp', 'layihelerimiz.html', 'Layihələrimiz')}
<section class="sec--tight"><div class="wrap">${nums()}</div></section>
${projSection('aktiv', 'Aktiv layihələr', 'Hazırda <em>müraciət qəbul edilən</em> layihələr', 'Bu layihələr üzrə sifariş, mənzil və ya əməkdaşlıq üçün bizimlə əlaqə saxlaya bilərsiniz.', 'active', ' cream')}
${projSection('davam-eden', 'Davam edən layihələr', 'Tikintisi <em>davam edən</em> obyektlər', 'İnşaat mərhələləri barədə məlumat Tikinti gündəliyi bölməsində mütəmadi yenilənir.', 'ongoing', ' dark')}
${projSection('tamamlanmis', 'Tamamlanmış layihələr', 'Təhvil verilmiş <em>obyektlər</em>', 'Sahiblərinə təhvil verilmiş evlər, binalar və interyer işlərimizdən seçmələr.', 'done')}
${cta('Növbəti layihə <em>sizinki</em> ola bilər')}`,
});

/* DIARY */
pages.push({
  file: 'tikinti-gundeliyi.html',
  title: 'Tikinti gündəliyi | ARF Construction Company',
  desc: 'ARF Construction-da iş prosesləri və tikinti mərhələləri: müraciətdən təhvilə qədər.',
  body: `
${pageHero('Tikinti <em>gündəliyi</em>', 'Obyektlərimizdə işlər necə qurulur: planlamadan təhvilə qədər hər addım şəffaf və ölçülə biləndir.', 'projects/isciler.webp', 'tikinti-gundeliyi.html', 'Tikinti gündəliyi')}
<section class="sec" id="is-prosesleri">
  <div class="wrap">
    ${head('İş prosesləri', 'Sifarişdən təhvilə qədər <em>6 addım</em>', 'Hər addımın cavabdeh şəxsi, müddəti və nəticəsi əvvəlcədən müəyyən olunur.')}
    <div class="steps">
      <div class="step rv"><div class="step__n">01</div><h3>Konsultasiya</h3><p>İstəklərinizi, büdcəni və müddəti dinləyir, ilkin tövsiyələr veririk.</p></div>
      <div class="step rv"><div class="step__n">02</div><h3>Ərazinin təhlili</h3><p>Ölçmə, geoloji vəziyyət və kommunikasiya imkanları yoxlanılır.</p></div>
      <div class="step rv"><div class="step__n">03</div><h3>Layihə və smeta</h3><p>Memarlıq və konstruktiv layihə, detallı smeta və iş qrafiki hazırlanır.</p></div>
      <div class="step rv"><div class="step__n">04</div><h3>Müqavilə</h3><p>Müddət, qiymət və zəmanət şərtləri müqavilədə rəsmi qeyd edilir.</p></div>
      <div class="step rv"><div class="step__n">05</div><h3>İcra və nəzarət</h3><p>Mühəndis nəzarəti, həftəlik foto hesabat və keyfiyyət yoxlamaları.</p></div>
      <div class="step rv"><div class="step__n">06</div><h3>Təhvil və zəmanət</h3><p>Obyekt aktla təhvil verilir, zəmanət dövründə xidmət göstərilir.</p></div>
    </div>
  </div>
</section>
<section class="sec dark" id="tikinti-merheleleri">
  <div class="wrap split">
    <div class="rv">
      <span class="chip">Tikinti mərhələləri</span>
      <h2 class="h2">Təməldən <em>açar təhvilə</em></h2>
      <p class="lead" style="margin-top:18px">Tipik fərdi ev və ya bina layihəsində işlər aşağıdakı ardıcıllıqla aparılır.</p>
      <div class="tl" style="margin-top:34px">
        <div class="tl__i"><b>Mərhələ 1</b><h3>Hazırlıq və torpaq işləri</h3><p style="color:var(--muted-d)">Ərazinin təmizlənməsi, nişanlama, qazıntı.</p></div>
        <div class="tl__i"><b>Mərhələ 2</b><h3>Bünövrə</h3><p style="color:var(--muted-d)">Armatur karkası, betonlama, hidroizolyasiya.</p></div>
        <div class="tl__i"><b>Mərhələ 3</b><h3>Karkas və divarlar</h3><p style="color:var(--muted-d)">Monolit karkas, örtüklər, hörgü işləri.</p></div>
        <div class="tl__i"><b>Mərhələ 4</b><h3>Dam və fasad</h3><p style="color:var(--muted-d)">Dam konstruksiyası, istilik izolyasiyası, fasad üzlüyü.</p></div>
        <div class="tl__i"><b>Mərhələ 5</b><h3>Mühəndis sistemləri</h3><p style="color:var(--muted-d)">Elektrik, su, kanalizasiya, istilik və ventilyasiya.</p></div>
        <div class="tl__i"><b>Mərhələ 6</b><h3>Daxili işlər və təhvil</h3><p style="color:var(--muted-d)">Suvaq, döşəmə, son tamamlama və təhvil aktı.</p></div>
      </div>
    </div>
    <div class="split__media rv" style="display:grid;gap:18px;grid-template-columns:1fr 1fr">
      ${img('projects/bunovre.webp', 'Bünövrə və armatur işləri', 1000, 1000, ' style="aspect-ratio:3/4"')}
      ${img('projects/karkas-2.webp', 'Monolit karkas mərhələsi', 1000, 1000, ' style="aspect-ratio:3/4;margin-top:60px"')}
    </div>
  </div>
</section>
${cta()}`,
});

/* STANDARDS */
pages.push({
  file: 'texniki-standartlar.html',
  title: 'Texniki standartlar | ARF Construction Company',
  desc: 'ARF Construction-ın istifadə etdiyi materiallar və mühəndislik həlləri.',
  body: `
${pageHero('Texniki <em>standartlar</em>', 'Davamlılıq təsadüf deyil: material seçimindən mühəndis hesablamalarına qədər ciddi standartlar.', 'projects/muhendis.webp', 'texniki-standartlar.html', 'Texniki standartlar')}
<section class="sec" id="materiallar">
  <div class="wrap">
    ${head('Materiallar', 'Yalnız <em>sertifikatlı</em> və yoxlanılmış materiallar', 'Hər partiya qəbul zamanı sənəd və vizual yoxlamadan keçir, uyğunsuz material obyektə buraxılmır.')}
    <div class="grid3">
      <div class="box rv"><span class="ico">${ico('layers')}</span><h3>Beton və armatur</h3><p>Layihə markasına uyğun hazır beton, laboratoriya nümunələri və sertifikatlı armatur.</p></div>
      <div class="box rv"><span class="ico">${ico('crane')}</span><h3>Divar materialları</h3><p>Kərpic, qazobeton və daş bloklar: istilik və səs izolyasiyası nəzərə alınaraq seçilir.</p></div>
      <div class="box rv"><span class="ico">${ico('drop')}</span><h3>Hidroizolyasiya</h3><p>Bünövrə, zirzəmi və dam üçün çoxqatlı, uzunömürlü izolyasiya sistemləri.</p></div>
      <div class="box rv"><span class="ico">${ico('sun')}</span><h3>İstilik izolyasiyası</h3><p>Enerji itkisini azaldan fasad və dam izolyasiyası, keyfiyyətli pəncərə profilləri.</p></div>
      <div class="box rv"><span class="ico">${ico('bolt')}</span><h3>Mühəndis avadanlığı</h3><p>Elektrik, su və istilik sistemləri üçün tanınmış istehsalçıların məhsulları.</p></div>
      <div class="box rv"><span class="ico">${ico('pen')}</span><h3>Tamamlama materialları</h3><p>Ekoloji təhlükəsiz boya, suvaq və döşəmə örtükləri.</p></div>
    </div>
  </div>
</section>
<section class="sec cream" id="muhendislik-helleri">
  <div class="wrap split">
    <div class="split__media rv">${img('projects/karkas.webp', 'Monolit karkas konstruksiyası', 1000, 1000)}<div class="badge-float"><b>AzDTN</b><span>normalarına<br>uyğun layihələr</span></div></div>
    <div class="rv">
      <span class="chip">Mühəndislik həlləri</span>
      <h2 class="h2">Hesablanmış <em>etibarlılıq</em></h2>
      <p class="lead" style="margin-top:18px">Konstruktiv sxemlər ərazinin geoloji şəraiti və seysmik zonası nəzərə alınaraq hazırlanır.</p>
      <div class="grid2" style="margin-top:26px">
        <div class="box"><h3 style="margin-top:0">Seysmik dayanıqlıq</h3><p>Bakının seysmik zonasına uyğun karkas və birləşmə hesablamaları.</p></div>
        <div class="box"><h3 style="margin-top:0">Monolit texnologiya</h3><p>Sürətli və möhkəm monolit karkas, keyfiyyətli qəlib sistemləri.</p></div>
        <div class="box"><h3 style="margin-top:0">Enerji səmərəliliyi</h3><p>İzolyasiya və ventilyasiya həlləri ilə aşağı istismar xərcləri.</p></div>
        <div class="box"><h3 style="margin-top:0">Keyfiyyət nəzarəti</h3><p>Hər mərhələdə mühəndis yoxlaması və gizli işlərin aktlaşdırılması.</p></div>
      </div>
    </div>
  </div>
</section>
${cta()}`,
});

/* TEAM */
pages.push({
  file: 'komanda.html',
  title: 'Komanda | ARF Construction Company',
  desc: 'ARF Construction-ın rəhbərliyi və mütəxəssisləri.',
  body: `
${pageHero('Peşəkar <em>komanda</em>', 'Hər uğurlu tikintinin arxasında təcrübəli, məsuliyyətli və bir-birinə bağlı komanda dayanır.', 'projects/usta.webp', 'komanda.html', 'Komanda')}
<section class="sec" id="rehberlik">
  <div class="wrap">
    ${head('Rəhbərlik', 'Şirkətə <em>istiqamət</em> verənlər', 'Strateji qərarlar, keyfiyyət siyasəti və layihələrin ümumi idarəetməsi.')}
    <div class="team" style="grid-template-columns:repeat(auto-fill,minmax(240px,300px))">${TEAM.filter((m) => m.g === 'lead').map(member).join('')}</div>
  </div>
</section>
<section class="sec cream" id="mutexessisler">
  <div class="wrap">
    ${head('Mütəxəssislər', 'Obyektdə və ofisdə <em>gündəlik</em> işi quranlar', 'Mühəndislik, layihə idarəçiliyi və müştəri xidməti üzrə komandamız.')}
    <div class="team" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${TEAM.filter((m) => m.g === 'spec').map(member).join('')}</div>
  </div>
</section>
<section class="sec--tight"><div class="wrap">${nums()}</div></section>
${cta('Komandamıza <em>qoşulun</em>', 'Təcrübəli mühəndis, usta və ya menecersiniz? CV-nizi göndərin, uyğun vakansiya olduqda sizinlə əlaqə saxlayaq.')}`,
});

/* PARTNERS */
pages.push({
  file: 'partnyorlar.html',
  title: 'Partnyorlar | ARF Construction Company',
  desc: 'ARF Construction-ın əməkdaşlıq etdiyi şirkətlər və tərəfdaşlar.',
  body: `
${pageHero('Etibarlı <em>partnyorlar</em>', 'Banklardan iri tərtibatçılara qədər tanınmış şirkətlərlə uzunmüddətli əməkdaşlıq edirik.', 'projects/kompleks.webp', 'partnyorlar.html', 'Partnyorlar')}
<section class="sec" id="sirketler">
  <div class="wrap">
    ${head('Əməkdaşlıq etdiyimiz şirkətlər', 'Birlikdə <em>daha</em> güclüyük', 'Partnyorlarımızın etimadı işimizin keyfiyyətinin ən yaxşı göstəricisidir.')}
    <div class="pl">
      ${PARTNERS.map(([f, a]) => `<div class="rv" title="${a}">${img('partners/' + f, a, 1013, 455)}</div>`).join('\n      ')}
      <a class="pl__join rv" href="elaqe.html#emekdasliq"><b>Partnyor olun</b><span>Bizimlə əməkdaşlıq üçün buyurun</span></a>
    </div>
  </div>
</section>
<section class="sec dark">
  <div class="wrap">
    ${head('Niyə ARF', 'Partnyorlarımız <em>bizi</em> niyə seçir')}
    <div class="grid3">
      <div class="box rv"><span class="ico">${ico('clock')}</span><h3>Vaxtında icra</h3><p>Razılaşdırılmış qrafikə ciddi riayət və planlı resurs idarəetməsi.</p></div>
      <div class="box rv"><span class="ico">${ico('shield')}</span><h3>Məsuliyyət</h3><p>Müqavilə öhdəliklərinə tam əməl və zəmanət xidməti.</p></div>
      <div class="box rv"><span class="ico">${ico('handshake')}</span><h3>Uzunmüddətli münasibət</h3><p>Hər layihədən sonra davam edən etibarlı tərəfdaşlıq.</p></div>
    </div>
  </div>
</section>
${cta('Partnyorumuz <em>olun</em>', 'Tərtibatçı, təchizatçı və ya maliyyə qurumusunuz? Birgə layihələr üçün əməkdaşlıq təklifinizi gözləyirik.')}`,
});

/* BLOG */
const POSTS_NEW = [
  { tag: 'Yeniliklər', t: 'Bünövrə: evin ömrünü müəyyən edən mərhələ', img: 'projects/bunovre.webp', s: 'Bünövrə tipinin seçimi, armatur və betonlamada diqqət edilməli məqamlar.', more: 'Bünövrə tipi torpağın geoloji xüsusiyyətlərinə və binanın yükünə görə seçilir. Lent, plita və svay bünövrələrin hər birinin öz tətbiq sahəsi var. Armatur karkasının düzgün yığılması, beton markasına uyğunluq və hidroizolyasiya evin onillər boyu problemsiz istismarının əsas şərtidir.' },
  { tag: 'Yeniliklər', t: 'Monolit karkas texnologiyasının üstünlükləri', img: 'projects/karkas-2.webp', s: 'Niyə müasir çoxmərtəbəli binalar əsasən monolit karkasla tikilir?', more: 'Monolit karkas yüksək seysmik dayanıqlıq, sərbəst planlaşdırma imkanı və sürətli tikinti tempi təmin edir. Düzgün qəlib sistemi və beton nəzarəti ilə konstruksiya uzunömürlü olur.' },
  { tag: 'Yeniliklər', t: 'Villa tikintisində material seçimi', img: 'projects/villa.webp', s: 'Fasad, izolyasiya və dam materiallarını seçərkən nəyə baxmalı?', more: 'Villanın görünüşü qədər onun enerji səmərəliliyi də vacibdir. Fasad sistemi, istilik izolyasiyası və pəncərə profilləri bir sistem kimi seçilməlidir. Mütəxəssislərimiz büdcənizə uyğun optimal kombinasiyanı təklif edir.' },
];
const POSTS_CO = [
  { tag: 'Şirkət xəbərləri', t: 'ARF yeni saytını istifadəyə verdi', img: 'projects/kompleks.webp', s: 'Layihələrimiz, iş proseslərimiz və texniki standartlarımız artıq bir ünvanda.', more: 'Yenilənmiş saytda layihələri statusuna görə izləyə, tikinti mərhələləri ilə tanış ola və müraciətinizi birbaşa WhatsApp vasitəsilə göndərə bilərsiniz.' },
  { tag: 'Şirkət xəbərləri', t: 'Tərtibatçılarla əməkdaşlıq genişlənir', img: 'projects/bina-2.webp', s: 'Greenville, Mirvari City və Star Life layihələri ilə tərəfdaşlığımız davam edir.', more: 'İri yaşayış kompleksləri ilə əməkdaşlıq komandamıza daha böyük miqyaslı layihələrdə təcrübə qazandırır və bu təcrübəni fərdi sifarişçilərimizin layihələrinə də tətbiq edirik.' },
  { tag: 'Şirkət xəbərləri', t: 'Komandamıza yeni mütəxəssislər qoşulur', img: 'projects/isciler.webp', s: 'Artan layihə həcmi ilə mühəndis heyətimizi gücləndiririk.', more: 'Təcrübəli mühəndis, usta və layihə menecerləri üçün müraciətlər açıqdır. CV-nizi info@arf.az ünvanına göndərə bilərsiniz.' },
];
const post = (p) => `<article class="post rv"><div class="post__ph">${img(p.img, p.t, 1000, 625)}</div><div class="post__b"><span class="post__tag">${p.tag}</span><h3>${p.t}</h3><p>${p.s}</p><details class="post__more"><summary>Ətraflı oxu</summary><div>${p.more}</div></details></div></article>`;
pages.push({
  file: 'bloq.html',
  title: 'Bloq / Xəbərlər | ARF Construction Company',
  desc: 'Tikinti sahəsində yeniliklər, faydalı məqalələr və ARF Construction şirkət xəbərləri.',
  body: `
${pageHero('Bloq və <em>xəbərlər</em>', 'Tikinti sahəsindən faydalı məqalələr və şirkətimizin son xəbərləri.', 'projects/bina-1.webp', 'bloq.html', 'Bloq / Xəbərlər')}
<section class="sec" id="yenilikler"><div class="wrap">
  ${head('Yeniliklər', 'Tikinti dünyasından <em>faydalı</em> bilgilər')}
  <div class="posts">${POSTS_NEW.map(post).join('')}</div>
</div></section>
<section class="sec cream" id="sirket-xeberleri"><div class="wrap">
  ${head('Şirkət xəbərləri', 'ARF-də <em>nə</em> baş verir', 'Daha çox xəbər və obyektlərdən kadrlar üçün Instagram səhifəmizi izləyin.', `<a class="btn btn--dark" href="${C.ig}" target="_blank" rel="noopener">${IG.replace('<svg', '<svg width="18" height="18"')}Instagram</a>`)}
  <div class="posts">${POSTS_CO.map(post).join('')}</div>
</div></section>
${cta()}`,
});

/* CONTACT */
pages.push({
  file: 'elaqe.html',
  title: 'Əlaqə | ARF Construction Company',
  desc: 'ARF Construction ilə əlaqə: telefon, WhatsApp, Instagram, ünvan və iş qrafiki.',
  body: `
${pageHero('Bizimlə <em>əlaqə</em>', 'Zəng edin, WhatsApp-da yazın və ya ofisimizə gəlin. Bazar ertəsindən Cüməyə qədər 09:00 ilə 18:00 arası xidmətinizdəyik.', 'projects/usta.webp', 'elaqe.html', 'Əlaqə')}
<section class="sec" id="muraciet">
  <div class="wrap contact">
    <div>
      <span class="chip">Müraciət</span>
      <h2 class="h2" style="margin-bottom:30px">Bir zənglə <em>başlayaq</em></h2>
      ${contactRows()}
    </div>
    <div id="emekdasliq" style="scroll-margin-top:100px">${form('contact')}</div>
  </div>
</section>
<section class="sec--tight cream"><div class="wrap">
  <div class="head rv" style="margin-bottom:28px"><div><span class="chip">Ünvan</span><h2>Turan 2 <em>Biznes Mərkəzi</em></h2></div><a class="btn btn--dark" href="${C.maps}" target="_blank" rel="noopener">${ico('pin')}Google Maps-də aç</a></div>
  <div class="map rv"><iframe title="ARF Construction ofisi xəritədə" src="${C.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
</div></section>`,
});

/* ---------- write + check ---------- */
let bad = 0;
for (const p of pages) {
  const html = layout(p);
  const vis = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  const m = vis.match(/[–—]| - /g);
  if (m) { bad++; console.error('TIRE:', p.file, m.length); }
  if (/pulsuz/i.test(vis)) { bad++; console.error('pulsuz:', p.file); }
  writeFileSync(join(ROOT, p.file), html);
  console.log('ok', p.file, (html.length / 1024).toFixed(1) + ' KB');
}
writeFileSync(join(ROOT, '404.html'), layout({ file: '404.html', title: 'Səhifə tapılmadı | ARF Construction', desc: 'Səhifə tapılmadı', body: `<section class="phero" style="min-height:80vh;display:flex;align-items:center"><div class="wrap"><h1>Səhifə <em>tapılmadı</em></h1><p>Axtardığınız səhifə köçürülüb və ya mövcud deyil.</p><div style="margin-top:30px">${arrowBtn('index.html', 'Ana səhifəyə qayıt')}</div></div></section>` }));
if (bad) process.exit(1);
