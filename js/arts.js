/* MUN STUDIO · Animaciones de servicios guiadas por el scroll
   Una marca de ejemplo ("alba") nace como garabato en la libreta y se va construyendo sección por sección.
   Cada elemento declara cuándo aparece (data-t="inicio fin", 0 a 1) y cómo (data-fx). */
(function () {
  const C = { coral: '#FF5A36', sol: '#FFC53D', navy: '#22305A', crema: '#F3E9D2', h: '#EFE9DD', l: '#D2FD00', g: '#8A8680', k: '#0A0A0A' };
  const SK = 'M246 186 C246 150 268 126 296 126 C326 127 346 152 345 187'; // semicírculo a mano
  const hand = (s, x, y, size, t, extra = '') => `<text x="${x}" y="${y}" font-family="Caveat,cursive" font-size="${size}" fill="#2B2F3A" data-t="${t}" data-fx="wipe" ${extra}>${s}</text>`;
  const svg = (inner) => `<svg viewBox="0 0 400 300" aria-hidden="true">${inner}</svg>`;

  // 01 · Branding: la libreta de ideas
  const branding = () => svg(`
    <g transform="rotate(-3 200 150)">
      <rect x="44" y="26" width="318" height="252" rx="10" fill="#F4EFE4"/>
      ${[70, 96, 122, 148, 174, 200, 226, 252].map((y) => `<line x1="64" x2="350" y1="${y}" y2="${y}" stroke="#D5DCE6" stroke-width="1"/>`).join('')}
      <line x1="84" x2="84" y1="30" y2="274" stroke="#F2B8B0" stroke-width="1.2"/>
      ${[50, 84, 118, 152, 186, 220, 254].map((y) => `<circle cx="44" cy="${y}" r="6" fill="none" stroke="#9AA0A8" stroke-width="2.5"/>`).join('')}
      ${hand('ideas — marca', 96, 62, 27, '.02 .16')}
      ${hand('• cálida', 98, 92, 22, '.14 .24')}
      ${hand('• simple', 98, 118, 22, '.22 .32')}
      ${hand('• ¿amanecer?', 98, 144, 22, '.30 .42')}
      <path d="M150 128 C126 126 112 138 120 150 C130 162 190 158 196 142 C200 130 176 124 150 128" pathLength="1" fill="none" stroke="${C.coral}" stroke-width="2" stroke-linecap="round" data-t=".42 .50" data-fx="draw"/>
      <path d="M198 146 C214 150 222 158 236 170 M228 172 L237 171 L235 162" pathLength="1" fill="none" stroke="#2B2F3A" stroke-width="2" stroke-linecap="round" data-t=".50 .56" data-fx="draw"/>
      <path d="${SK}" pathLength="1" fill="none" stroke="#2B2F3A" stroke-width="2.6" stroke-linecap="round" data-t=".56 .70" data-fx="draw"/>
      <path d="M242 196 C268 194 300 197 350 195 M252 208 C280 207 310 209 340 207 M264 220 C286 219 306 221 326 219" pathLength="1" fill="none" stroke="#2B2F3A" stroke-width="2.4" stroke-linecap="round" data-t=".70 .82" data-fx="draw"/>
      ${hand('alba', 274, 250, 28, '.82 .90')}
      <path d="M264 256 C284 260 310 258 332 254" pathLength="1" fill="none" stroke="${C.coral}" stroke-width="2" stroke-linecap="round" data-t=".89 .95" data-fx="draw"/>
      <path d="M318 52 C304 52 298 64 304 74 C308 80 308 84 308 88 L322 88 C322 84 322 80 326 74 C332 64 326 52 318 52 Z M309 94 L321 94" pathLength="1" fill="none" stroke="#2B2F3A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-t=".10 .22" data-fx="draw"/>
      <path d="M302 46 l-5 -5 M334 46 l5 -5 M318 40 l0 -7" pathLength="1" fill="none" stroke="${C.sol}" stroke-width="2.2" stroke-linecap="round" data-t=".20 .26" data-fx="draw"/>
      <path d="M232 112 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1 z" pathLength="1" fill="none" stroke="#2B2F3A" stroke-width="1.6" data-t=".9 .98" data-fx="draw"/>
    </g>
    <g data-t="0 1" data-fx="route" data-route="110,58 220,86 150,140 250,180 300,124 345,186 340,206 300,248 330,254">
      <g transform="rotate(35)"><rect x="-4" y="-46" width="8" height="40" rx="2" fill="${C.sol}"/><rect x="-4" y="-50" width="8" height="6" rx="2" fill="#E98AA0"/><path d="M-4 -6 L4 -6 L0 4 Z" fill="#E7C9A0"/><path d="M-1.4 1 L1.4 1 L0 4 Z" fill="#2B2F3A"/></g>
    </g>`);

  // 02 · Identidad visual: el garabato se vuelve logo, aparecen colores, tipografía y el manual
  const identidad = () => `${svg(`
    <path d="M44 142 C44 104 68 78 98 78 C130 79 152 106 151 143" fill="none" stroke="${C.h}" stroke-opacity=".5" stroke-width="2.4" stroke-dasharray="4 5" data-t=".14 .32" data-fx="out"/>
    <path d="M46 142 A52 52 0 0 1 150 142 Z" fill="${C.coral}" data-t=".18 .34" data-fx="pop"/>
    <rect x="38" y="150" width="120" height="7" rx="3.5" fill="${C.h}" data-t=".26 .34" data-fx="grow-x" data-o="left"/>
    <rect x="52" y="163" width="92" height="7" rx="3.5" fill="${C.h}" data-t=".29 .37" data-fx="grow-x" data-o="left"/>
    <rect x="66" y="176" width="64" height="7" rx="3.5" fill="${C.h}" data-t=".32 .40" data-fx="grow-x" data-o="left"/>
    <text x="98" y="212" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="26" letter-spacing="6" fill="${C.h}" data-t=".36 .46" data-fx="rise">ALBA</text>
    ${[C.coral, C.sol, C.navy, C.crema].map((c, i) => `<circle cx="${48 + i * 34}" cy="248" r="13" fill="${c}" stroke="${c === C.navy ? '#3A4A78' : 'none'}" data-t="${(0.40 + i * 0.05).toFixed(2)} ${(0.50 + i * 0.05).toFixed(2)}" data-fx="pop"/>`).join('')}
    <text x="40" y="285" font-family="SpaceMono,monospace" font-size="9" fill="${C.g}" letter-spacing="1" data-t=".58 .64" data-fx="fade">#FF5A36 · #FFC53D · #22305A</text>
    <text x="196" y="74" font-family="Instrument Serif,serif" font-style="italic" font-size="56" fill="${C.h}" data-t=".48 .58" data-fx="rise">Aa</text>
    <text x="198" y="96" font-family="SpaceMono,monospace" font-size="9" fill="${C.g}" letter-spacing="1" data-t=".54 .60" data-fx="fade">TÍTULOS · TEXTOS</text>`)}
    <div class="book" data-t=".58 .70" data-fx="rise">
      <div class="bk-page"><svg viewBox="0 0 100 130"><text x="12" y="22" font-family="Inter" font-weight="800" font-size="8" fill="${C.navy}">PALETA</text>${[C.coral, C.sol, C.navy].map((c, i) => `<rect x="12" y="${32 + i * 26}" width="76" height="18" rx="3" fill="${c}"/>`).join('')}<text x="12" y="118" font-family="Inter" font-size="7" fill="#7A7468">Manual de marca</text></svg></div>
      <div class="bk-cover" data-t=".72 .94" data-fx="open"><div class="bk-front"><svg viewBox="0 0 100 130"><path d="M30 64 A20 20 0 0 1 70 64 Z" fill="${C.crema}"/><rect x="26" y="68" width="48" height="4" rx="2" fill="${C.crema}"/><rect x="33" y="76" width="34" height="4" rx="2" fill="${C.crema}"/><text x="50" y="104" text-anchor="middle" font-family="Inter" font-weight="900" font-size="10" letter-spacing="2" fill="${C.crema}">MANUAL</text></svg></div><div class="bk-back"><svg viewBox="0 0 100 130"><path d="M26 66 A24 24 0 0 1 74 66 Z" fill="${C.coral}"/><rect x="22" y="70" width="56" height="4" rx="2" fill="${C.navy}"/><rect x="30" y="78" width="40" height="4" rx="2" fill="${C.navy}"/><text x="50" y="104" text-anchor="middle" font-family="Inter" font-weight="900" font-size="11" letter-spacing="2" fill="${C.navy}">ALBA</text></svg></div></div>
    </div>`;

  // 03 · Diseño gráfico: un afiche que se arma
  const grafico = () => svg(`
    <rect x="96" y="22" width="170" height="250" rx="4" fill="${C.crema}" data-t="0 .08" data-fx="fade"/>
    ${[124, 152, 180, 208, 236].map((x, i) => `<line x1="${x}" x2="${x}" y1="22" y2="272" stroke="${C.l}" stroke-width=".8" stroke-dasharray="3 3" pathLength="1" data-t="${(0.04 + i * 0.02).toFixed(2)} ${(0.14 + i * 0.02).toFixed(2)}" data-fx="draw"/>`).join('')}
    <g data-t=".12 .30" data-fx="wipe">
      <rect x="110" y="36" width="142" height="110" rx="3" fill="${C.navy}"/>
      <circle cx="181" cy="146" r="40" fill="${C.coral}"/><rect x="110" y="128" width="142" height="18" fill="${C.navy}" opacity=".55"/>
      <circle cx="140" cy="62" r="2" fill="${C.crema}"/><circle cx="220" cy="54" r="1.5" fill="${C.crema}"/><circle cx="236" cy="78" r="1.2" fill="${C.crema}"/>
    </g>
    ${'ALBA'.split('').map((ch, i) => `<text x="${[116, 148, 173, 205][i]}" y="198" font-family="Inter,sans-serif" font-weight="900" font-size="46" fill="${C.navy}" data-t="${(0.30 + i * 0.04).toFixed(2)} ${(0.40 + i * 0.04).toFixed(2)}" data-fx="drop">${ch}</text>`).join('')}
    <rect x="112" y="212" width="110" height="6" rx="3" fill="${C.navy}" opacity=".55" data-t=".50 .58" data-fx="grow-x" data-o="left"/>
    <rect x="112" y="224" width="80" height="6" rx="3" fill="${C.navy}" opacity=".35" data-t=".54 .62" data-fx="grow-x" data-o="left"/>
    <g data-t=".60 .68" data-fx="pop"><path d="M226 254 A12 12 0 0 1 250 254 Z" fill="${C.coral}"/><rect x="224" y="256" width="28" height="3" rx="1.5" fill="${C.navy}"/></g>
    <rect x="112" y="160" width="140" height="44" fill="none" stroke="${C.l}" stroke-width="1.4" pathLength="1" data-t=".66 .78" data-fx="draw"/>
    ${[[112, 160], [252, 160], [112, 204], [252, 204]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="${C.k}" stroke="${C.l}" stroke-width="1.2" data-t=".76 .82" data-fx="pop"/>`).join('')}
    <g data-t=".20 1" data-fx="route" data-route="330,250 230,90 300,170 256,206 262,212">
      <path d="M0 0 L0 18 L5 13 L9 22 L12 21 L8 12 L15 12 Z" fill="${C.h}" stroke="${C.k}" stroke-width="1.2"/>
    </g>
    <g data-t=".80 .96" data-fx="rise">
      <g transform="rotate(8 330 120)"><rect x="290" y="70" width="80" height="112" rx="3" fill="${C.coral}"/><path d="M308 132 A22 22 0 0 1 352 132 Z" fill="${C.crema}"/><rect x="302" y="140" width="56" height="5" rx="2.5" fill="${C.navy}"/><text x="330" y="166" text-anchor="middle" font-family="Inter" font-weight="900" font-size="12" letter-spacing="2" fill="${C.navy}">ALBA</text></g>
    </g>
    <g data-t=".04 .50" data-fx="fade">${[0, 1, 2, 3].map((i) => `<rect x="22" y="${40 + i * 22}" width="56" height="14" rx="3" fill="#1E1E20" stroke="#2C2C2E"/><rect x="28" y="${45 + i * 22}" width="${[30, 22, 38, 26][i]}" height="4" rx="2" fill="${i === 1 ? C.l : '#4A4A4C'}"/>`).join('')}</g>`);

  // 04 · Contenido digital: el perfil se llena
  const tiles = [C.coral, C.navy, C.crema, C.sol, C.coral, C.navy, C.navy, C.crema, C.coral];
  const contenido = () => svg(`
    <rect x="124" y="12" width="152" height="282" rx="24" fill="#121213" stroke="#2E2E31" stroke-width="2"/>
    <rect x="178" y="20" width="44" height="8" rx="4" fill="#232326"/>
    <circle cx="160" cy="62" r="20" fill="none" stroke="url(#ring)" stroke-width="3" pathLength="1" data-t=".08 .22" data-fx="draw"/>
    <defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.sol}"/><stop offset="1" stop-color="${C.coral}"/></linearGradient></defs>
    <g data-t=".02 .12" data-fx="pop"><circle cx="160" cy="62" r="15" fill="${C.crema}"/><path d="M150 65 A10 10 0 0 1 170 65 Z" fill="${C.coral}"/><rect x="149" y="67" width="22" height="2.5" rx="1.2" fill="${C.navy}"/></g>
    <rect x="190" y="52" width="60" height="7" rx="3.5" fill="${C.h}" data-t=".12 .2" data-fx="grow-x" data-o="left"/>
    <rect x="190" y="66" width="40" height="6" rx="3" fill="#4A4A4C" data-t=".16 .24" data-fx="grow-x" data-o="left"/>
    <rect x="140" y="92" width="120" height="16" rx="8" fill="${C.l}" data-t=".2 .28" data-fx="pop"/>
    <text x="200" y="103.5" text-anchor="middle" font-family="Inter" font-weight="800" font-size="8" fill="${C.k}" data-t=".24 .3" data-fx="fade">SEGUIR</text>
    ${tiles.map((c, i) => { const x = 134 + (i % 3) * 45, y = 118 + Math.floor(i / 3) * 52, d = (0.28 + i * 0.045).toFixed(3), e = (0.36 + i * 0.045).toFixed(3);
      const deco = i % 3 === 0 ? `<path d="${`M${x + 10} ${y + 34} A11 11 0 0 1 ${x + 32} ${y + 34} Z`}" fill="${c === C.coral ? C.crema : C.coral}"/>` : i % 3 === 1 ? `<text x="${x + 21}" y="${y + 30}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="11" fill="${c === C.navy ? C.crema : C.navy}">ALBA</text>` : `<rect x="${x + 8}" y="${y + 18}" width="26" height="4" rx="2" fill="${c === C.crema ? C.navy : C.crema}"/><rect x="${x + 8}" y="${y + 26}" width="18" height="4" rx="2" fill="${c === C.crema ? C.navy : C.crema}" opacity=".6"/>`;
      return `<g data-t="${d} ${e}" data-fx="pop"><rect x="${x}" y="${y}" width="42" height="48" rx="3" fill="${c}"/>${deco}</g>`; }).join('')}
    ${[[300, 210, '.62 .86'], [318, 230, '.68 .92'], [292, 236, '.74 .98']].map(([x, y, t]) => `<g data-t="${t}" data-fx="float"><path transform="translate(${x} ${y}) scale(1.1)" d="M0 4 C0 0 6 -2 8 2 C10 -2 16 0 16 4 C16 10 8 14 8 14 C8 14 0 10 0 4 Z" fill="${C.coral}"/></g>`).join('')}
    <g data-t=".5 .62" data-fx="rise"><rect x="28" y="150" width="80" height="26" rx="13" fill="#1E1E20" stroke="#2E2E31"/><circle cx="42" cy="163" r="6" fill="${C.sol}"/><rect x="54" y="160" width="44" height="6" rx="3" fill="#4A4A4C"/></g>
    <g data-t=".58 .7" data-fx="rise"><rect x="20" y="186" width="92" height="26" rx="13" fill="#1E1E20" stroke="#2E2E31"/><circle cx="34" cy="199" r="6" fill="${C.l}"/><rect x="46" y="196" width="56" height="6" rx="3" fill="#4A4A4C"/></g>`);

  // 05 · Audiovisual: el reel en la línea de tiempo
  const audiovisual = () => svg(`
    <rect x="26" y="18" width="128" height="226" rx="10" fill="${C.navy}" data-t="0 .08" data-fx="fade"/>
    <clipPath id="reelc"><rect x="26" y="18" width="128" height="226" rx="10"/></clipPath>
    <g clip-path="url(#reelc)">
      <rect x="26" y="150" width="128" height="94" fill="#1A2546"/>
      <circle cx="90" cy="168" r="34" fill="${C.coral}" data-t=".1 .8" data-fx="sunrise"/>
      <rect x="26" y="168" width="128" height="76" fill="#16203D"/>
      <rect x="40" y="186" width="100" height="6" rx="3" fill="${C.crema}" opacity=".85" data-t=".35 .45" data-fx="grow-x" data-o="left"/>
      <rect x="52" y="198" width="76" height="6" rx="3" fill="${C.crema}" opacity=".55" data-t=".4 .5" data-fx="grow-x" data-o="left"/>
      <text x="90" y="232" text-anchor="middle" font-family="SpaceMono,monospace" font-size="6.5" fill="${C.crema}" opacity=".7" data-t=".85 .95" data-fx="fade">created by munstudio</text>
    </g>
    <g data-t=".04 .14" data-fx="pop"><circle cx="90" cy="110" r="20" fill="rgba(255,255,255,.18)"/><path d="M84 100 L100 110 L84 120 Z" fill="#fff"/></g>
    <circle cx="44" cy="34" r="4" fill="#FF3B30" data-t="0 1" data-fx="blink"/>
    <text x="52" y="37" font-family="SpaceMono,monospace" font-size="8" fill="#fff">REC</text>
    ${[0, 1, 2].map((r) => `<rect x="176" y="${60 + r * 34}" width="200" height="24" rx="5" fill="#161617" stroke="#262628"/>`).join('')}
    ${[[176, 60, 70, C.coral], [250, 60, 54, C.sol], [308, 60, 68, C.coral], [176, 94, 120, C.navy], [300, 94, 76, '#3A4A78'], [176, 128, 200, '#262628']].map(([x, y, w, c], i) => `<rect x="${x + 2}" y="${y + 3}" width="${w - 4}" height="18" rx="4" fill="${c}" data-t="${(0.14 + i * 0.07).toFixed(2)} ${(0.24 + i * 0.07).toFixed(2)}" data-fx="grow-x" data-o="left"/>`).join('')}
    ${Array.from({ length: 32 }, (_, i) => { const h = 4 + Math.abs(Math.sin(i * 1.7) * 9 + Math.cos(i * 0.6) * 5); return `<rect x="${180 + i * 6}" y="${140 - h / 2}" width="3" height="${h}" rx="1.5" fill="${C.l}" data-t="${(0.42 + i * 0.008).toFixed(3)} ${(0.52 + i * 0.008).toFixed(3)}" data-fx="grow-y" data-o="center"/>`; }).join('')}
    <text x="176" y="44" font-family="SpaceMono,monospace" font-size="8" fill="${C.g}" letter-spacing="1">00:00 — 00:15</text>
    <g data-t=".2 1" data-fx="route" data-route="180,0 374,0"><rect x="0" y="50" width="2" height="116" fill="#fff"/><path d="M-5 48 L7 48 L1 56 Z" fill="#fff"/></g>
    <g data-t=".0 .2" data-fx="fade"><rect x="300" y="190" width="70" height="44" rx="4" fill="#161617" stroke="#262628"/><g data-t=".02 .18" data-fx="clap"><rect x="300" y="182" width="70" height="10" rx="2" fill="${C.h}"/></g><path d="M308 204 h54 M308 214 h40 M308 224 h46" stroke="#3A3A3C" stroke-width="3" stroke-linecap="round"/></g>`);

  // 06 · Fotografía: enfoque, disparo y la foto revelándose
  const scene = (id) => `<g id="${id}"><rect x="0" y="0" width="400" height="300" fill="#22305A"/><circle cx="210" cy="190" r="70" fill="${C.coral}"/><circle cx="210" cy="190" r="46" fill="${C.sol}" opacity=".55"/><path d="M0 210 L90 150 L150 190 L230 130 L320 190 L400 160 L400 300 L0 300 Z" fill="#16203D"/><path d="M0 250 L120 214 L220 246 L320 216 L400 236 L400 300 L0 300 Z" fill="#0F1630"/></g>`;
  const fotografia = () => svg(`
    <defs><clipPath id="vf"><rect x="16" y="14" width="368" height="212" rx="8"/></clipPath><clipPath id="pol"><rect x="0" y="0" width="120" height="96"/></clipPath></defs>
    <g clip-path="url(#vf)"><g data-t=".06 .44" data-fx="focus">${scene('sc1')}</g></g>
    <rect x="16" y="14" width="368" height="212" rx="8" fill="none" stroke="#2E2E31" stroke-width="2"/>
    <g data-t=".08 .40" data-fx="fade">${[[136, 14, 136, 226], [264, 14, 264, 226], [16, 85, 384, 85], [16, 155, 384, 155]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="rgba(255,255,255,.22)" stroke-width="1"/>`).join('')}</g>
    <g data-t=".08 .40" data-fx="bracket" stroke="${C.l}" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M176 92 h-12 v12 M224 92 h12 v12 M176 168 h-12 v-12 M224 168 h12 v-12"/></g>
    <circle cx="200" cy="130" r="3" fill="${C.l}" data-t=".36 .44" data-fx="pop"/>
    <text x="28" y="216" font-family="SpaceMono,monospace" font-size="9" fill="#fff" opacity=".8" letter-spacing="1">1/250 · f2.8 · ISO 100</text>
    <rect x="0" y="0" width="400" height="300" fill="#fff" data-t=".48 .60" data-fx="flash"/>
    <g data-t=".58 .96" data-fx="print">
      <g transform="rotate(-6 300 250)">
        <rect x="236" y="168" width="136" height="128" rx="3" fill="#FBFAF6"/>
        <g transform="translate(244 176)" clip-path="url(#pol)"><g data-t=".64 1" data-fx="develop"><g transform="scale(.3)">${scene('sc2')}</g></g></g>
        <text x="304" y="288" text-anchor="middle" font-family="Caveat,cursive" font-size="13" fill="#2B2F3A">alba, la primera foto</text>
      </g>
    </g>`);

  const ARTS = [branding, identidad, grafico, contenido, audiovisual, fotografia];
  const ease = (s) => 1 - Math.pow(1 - s, 3);
  const back = (s) => { const c = 1.6; return 1 + (c + 1) * Math.pow(s - 1, 3) + c * Math.pow(s - 1, 2); };
  const lerpRoute = (pts, s) => { const n = pts.length - 1, f = Math.min(n - 1e-6, s * n), i = Math.floor(f), u = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; };

  function paint(el, s) {
    const fx = el._fx; let tr = '', op = null, filt = '';
    const e = ease(s);
    for (const f of fx) {
      switch (f) {
        case 'draw': el.style.strokeDasharray = '1 1.02'; el.style.strokeDashoffset = String(1 - e); op = s > 0.001 ? 1 : 0; break;
        case 'wipe': el.style.clipPath = `inset(-20% ${((1 - s) * 100).toFixed(2)}% -20% 0)`; break;
        case 'fade': op = e; break;
        case 'out': op = 1 - e; break;
        case 'pop': tr += ` scale(${(0.3 + 0.7 * back(s)).toFixed(3)})`; op = Math.min(1, s * 2.5); break;
        case 'rise': tr += ` translateY(${((1 - e) * 18).toFixed(2)}px)`; op = e; break;
        case 'drop': tr += ` translateY(${(-(1 - back(s)) * 60).toFixed(2)}px)`; op = Math.min(1, s * 3); break;
        case 'grow-x': tr += ` scaleX(${e.toFixed(3)})`; break;
        case 'grow-y': tr += ` scaleY(${e.toFixed(3)})`; break;
        case 'open': tr += ` rotateY(${(-e * 178).toFixed(2)}deg)`; break;
        case 'route': { const p = lerpRoute(el._route, s); tr += ` translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; break; }
        case 'focus': filt += ` blur(${((1 - e) * 7).toFixed(2)}px)`; break;
        case 'flash': op = Math.sin(Math.PI * s) * 0.95; break;
        case 'develop': filt += ` brightness(${(0.2 + 0.8 * e).toFixed(3)}) saturate(${e.toFixed(3)}) sepia(${((1 - e) * 0.7).toFixed(3)})`; break;
        case 'print': tr += ` translateY(${((1 - e) * 140).toFixed(1)}px)`; op = s > 0 ? 1 : 0; break;
        case 'sunrise': tr += ` translateY(${((1 - e) * 46).toFixed(1)}px)`; break;
        case 'float': tr += ` translateY(${(-e * 70).toFixed(1)}px) scale(${(0.6 + 0.6 * Math.sin(Math.PI * Math.min(1, s * 1.2))).toFixed(3)})`; op = Math.sin(Math.PI * s); break;
        case 'blink': op = Math.floor(s * 14) % 2 ? 0.25 : 1; break;
        case 'bracket': tr += ` scale(${(1 + (1 - e) * 0.6).toFixed(3)})`; break;
        case 'clap': tr += ` rotate(${(-(1 - back(s)) * 26).toFixed(2)}deg)`; break;
      }
    }
    el.style.transform = tr.trim();
    if (op !== null) el.style.opacity = Math.max(0, Math.min(1, op)).toFixed(3);
    if (filt) el.style.filter = filt.trim();
  }

  function mount(li, i) {
    const box = document.createElement('div');
    box.className = 'art art-' + (i + 1);
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = ARTS[i]();
    li.append(box);
    const els = [...box.querySelectorAll('[data-t]')].map((el) => {
      const [a, b] = el.dataset.t.split(' ').map(Number);
      el._a = a; el._b = b; el._fx = (el.dataset.fx || 'fade').split(' ');
      if (el.dataset.route) el._route = el.dataset.route.split(' ').map((p) => p.split(',').map(Number));
      if (el.dataset.o) el.style.transformOrigin = { left: '0% 50%', center: '50% 50%' }[el.dataset.o];
      return el;
    });
    return { box, els, last: -1 };
  }

  window.MUNArts = function (list) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = [...list.children].map((li, i) => (ARTS[i] ? mount(li, i) : null)).filter(Boolean);
    const update = () => {
      const vh = innerHeight;
      items.forEach((it) => {
        const r = it.box.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        // empieza cuando la caja asoma abajo y termina cuando llega a un tercio de la pantalla
        const p = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.98 - r.top) / (vh * 0.98 - vh * 0.22)));
        if (Math.abs(p - it.last) < 0.002) return;
        it.last = p;
        it.els.forEach((el) => paint(el, Math.max(0, Math.min(1, (p - el._a) / (el._b - el._a || 1)))));
      });
    };
    let q = false;
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; update(); }); } }, { passive: true });
    addEventListener('resize', update);
    document.fonts.ready.then(update);
    update();
  };
})();
