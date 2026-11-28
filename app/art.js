// Deal Beacon — product art: detailed original SVG drawings, one per deal.
//
// Every picture on this site is drawn by hand for this site, in code, as
// inline SVG. No store photos, no downloaded images, no hotlinks, no brand
// logos or trademarks are used anywhere: a drawing shows the shape of the
// product itself (a TV with a glowing screen, a laptop with a keyboard, a
// stand mixer with its bowl) and nothing copied from a store or a maker.
// Gradient ids are prefixed with the deal slug so several cards on one page
// never share an id.

const INK = "#3f3427"; // dark outline, matches the site ink

// ---------- shared pieces ----------

// A glowing TV screen: bezel, lit screen with a little scene, and a stand.
function tv(slug, o) {
  const sky = `g-${slug}-sky`;
  const glow = `g-${slug}-glow`;
  const scene =
    o.scene === "mountains"
      ? `<circle cx="66" cy="28" r="6" fill="#fde68a"/><path d="M14 56 L34 34 L48 50 L60 38 L84 56 Z" fill="#14532d" opacity="0.85"/><path d="M14 56 L30 42 L44 56 Z" fill="#166534"/>`
      : o.scene === "sunset"
        ? `<circle cx="50" cy="30" r="9" fill="#fdba74"/><rect x="14" y="40" width="72" height="3" fill="#f97316" opacity="0.5"/><rect x="14" y="47" width="72" height="2.5" fill="#f97316" opacity="0.35"/><path d="M14 58 L40 46 L58 58 L72 50 L86 58 V60 H14 Z" fill="#7c2d12" opacity="0.8"/>`
        : o.scene === "city"
          ? `<circle cx="24" cy="26" r="5" fill="#e0f2fe"/><rect x="18" y="38" width="10" height="22" fill="#1e3a5f"/><rect x="32" y="30" width="12" height="30" fill="#274b73"/><rect x="48" y="40" width="10" height="20" fill="#1e3a5f"/><rect x="62" y="34" width="12" height="26" fill="#274b73"/><rect x="24" y="44" width="3" height="3" fill="#fde68a"/><rect x="36" y="36" width="3" height="3" fill="#fde68a"/><rect x="66" y="40" width="3" height="3" fill="#fde68a"/>`
          : `<circle cx="68" cy="26" r="6" fill="#fef3c7"/><path d="M14 58 C30 44 44 52 58 46 C70 41 78 48 86 44 V60 H14 Z" fill="#0e7490" opacity="0.8"/><path d="M14 58 C30 50 46 56 86 48" fill="none" stroke="#67e8f9" stroke-width="1.5" opacity="0.7"/>`;
  const stand =
    o.stand === "pedestal"
      ? `<rect x="46" y="68" width="8" height="10" fill="${INK}"/><rect x="34" y="78" width="32" height="4" rx="2" fill="${INK}"/>`
      : o.stand === "wall"
        ? `<rect x="44" y="68" width="12" height="3" rx="1.5" fill="${INK}"/>`
        : `<rect x="20" y="68" width="4" height="10" fill="${INK}"/><rect x="76" y="68" width="4" height="10" fill="${INK}"/><rect x="16" y="78" width="12" height="3" rx="1.5" fill="${INK}"/><rect x="72" y="78" width="12" height="3" rx="1.5" fill="${INK}"/>`;
  return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true"><defs>
    <linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.sky[0]}"/><stop offset="1" stop-color="${o.sky[1]}"/></linearGradient>
    <linearGradient id="${glow}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/><stop offset="0.25" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
  </defs>
  <rect x="8" y="12" width="84" height="56" rx="3" fill="#171310" stroke="${INK}" stroke-width="2"/>
  <rect x="13" y="17" width="74" height="46" fill="url(#${sky})"/>${scene}
  <rect x="13" y="17" width="74" height="46" fill="url(#${glow})"/>
  <circle cx="50" cy="65" r="1.2" fill="#92400e"/>${stand}</svg>`;
}

// A laptop, open: lit screen with a window on it, keyboard rows, trackpad.
function laptop(slug, o) {
  const scr = `g-${slug}-scr`;
  return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true"><defs>
    <linearGradient id="${scr}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.screen[0]}"/><stop offset="1" stop-color="${o.screen[1]}"/></linearGradient>
  </defs>
  <rect x="18" y="10" width="64" height="44" rx="3" fill="#171310" stroke="${INK}" stroke-width="2"/>
  <rect x="22" y="14" width="56" height="36" fill="url(#${scr})"/>
  <rect x="26" y="18" width="24" height="14" rx="2" fill="#ffffff" opacity="0.9"/>
  <rect x="28.5" y="21" width="19" height="2.5" fill="#b45309"/><rect x="28.5" y="26" width="14" height="2" fill="#94a3b8"/>
  <rect x="54" y="18" width="20" height="10" rx="2" fill="#fde68a" opacity="0.85"/>
  <circle cx="64" cy="23" r="3" fill="#b45309"/>
  <rect x="26" y="36" width="48" height="10" rx="2" fill="#ffffff" opacity="0.55"/>
  <path d="M8 70 L18 54 L82 54 L92 70 Z" fill="${o.body}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <g fill="${INK}" opacity="0.55"><rect x="24" y="57" width="8" height="2" rx="1"/><rect x="34" y="57" width="8" height="2" rx="1"/><rect x="44" y="57" width="8" height="2" rx="1"/><rect x="54" y="57" width="8" height="2" rx="1"/><rect x="64" y="57" width="8" height="2" rx="1"/><rect x="29" y="61" width="8" height="2" rx="1"/><rect x="39" y="61" width="8" height="2" rx="1"/><rect x="49" y="61" width="8" height="2" rx="1"/><rect x="59" y="61" width="8" height="2" rx="1"/></g>
  <rect x="42" y="65" width="16" height="3" rx="1.5" fill="${INK}" opacity="0.45"/></svg>`;
}

// Over-ear headphones: headband, two earcups with cushions, yokes, button.
function overEar(slug, o) {
  return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
  <path d="M24 58 V44 a26 26 0 0 1 52 0 V58" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M24 58 V44 a26 26 0 0 1 52 0 V58" fill="none" stroke="${o.band}" stroke-width="3" stroke-linecap="round"/>
  <rect x="14" y="52" width="20" height="32" rx="9" fill="${o.cup}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="66" y="52" width="20" height="32" rx="9" fill="${o.cup}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="19" y="57" width="10" height="22" rx="5" fill="${o.cushion}"/>
  <rect x="71" y="57" width="10" height="22" rx="5" fill="${o.cushion}"/>
  <circle cx="76" cy="66" r="3.5" fill="${INK}"/><circle cx="76" cy="66" r="1.5" fill="#fde68a"/>
  <line x1="24" y1="52" x2="24" y2="46" stroke="${INK}" stroke-width="2.5"/><line x1="76" y1="52" x2="76" y2="46" stroke="${INK}" stroke-width="2.5"/></svg>`;
}

// A tablet: slim body, lit screen with an app grid, thin home bar.
function tablet(slug, o) {
  const scr = `g-${slug}-scr`;
  return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true"><defs>
    <linearGradient id="${scr}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.screen[0]}"/><stop offset="1" stop-color="${o.screen[1]}"/></linearGradient>
  </defs>
  <rect x="24" y="8" width="52" height="84" rx="7" fill="${o.body}" stroke="${INK}" stroke-width="2.5"/>
  <rect x="29" y="14" width="42" height="66" rx="2" fill="url(#${scr})"/>
  <g><rect x="33" y="19" width="10" height="10" rx="2.5" fill="#f97316"/><rect x="45" y="19" width="10" height="10" rx="2.5" fill="#22c55e"/><rect x="57" y="19" width="10" height="10" rx="2.5" fill="#3b82f6"/><rect x="33" y="32" width="10" height="10" rx="2.5" fill="#eab308"/><rect x="45" y="32" width="10" height="10" rx="2.5" fill="#a855f7"/><rect x="57" y="32" width="10" height="10" rx="2.5" fill="#ec4899"/></g>
  <rect x="33" y="46" width="34" height="3" rx="1.5" fill="#ffffff" opacity="0.85"/><rect x="33" y="52" width="26" height="3" rx="1.5" fill="#ffffff" opacity="0.6"/>
  <rect x="33" y="60" width="34" height="12" rx="2" fill="#ffffff" opacity="0.25"/>
  <circle cx="50" cy="66" r="3" fill="#b45309"/>
  <rect x="43" y="85" width="14" height="2.5" rx="1.25" fill="${INK}" opacity="0.6"/></svg>`;
}

// ---------- the 35 deals, one drawing each ----------

const ART = {
  // ----- TVs: different screen scenes and stands -----
  "hisense-98-qd50": () => tv("hisense-98-qd50", { sky: ["#7dd3fc", "#1d4ed8"], scene: "mountains", stand: "feet" }),
  "insignia-55-f50": () => tv("insignia-55-f50", { sky: ["#fca5a5", "#7c2d12"], scene: "sunset", stand: "pedestal" }),
  "lg-c6-65": () => tv("lg-c6-65", { sky: ["#0f172a", "#1e3a5f"], scene: "city", stand: "feet" }),
  "insignia-32-f20": () => tv("insignia-32-f20", { sky: ["#bae6fd", "#0369a1"], scene: "waves", stand: "pedestal" }),
  "hisense-55-u7": () => tv("hisense-55-u7", { sky: ["#fde68a", "#b45309"], scene: "sunset", stand: "feet" }),
  "samsung-75-r85h": () => tv("samsung-75-r85h", { sky: ["#a5f3fc", "#0e7490"], scene: "mountains", stand: "wall" }),
  "lg-g6-77": () => tv("lg-g6-77", { sky: ["#111827", "#374151"], scene: "city", stand: "wall" }),
  "samsung-50-u8000h": () => tv("samsung-50-u8000h", { sky: ["#bfdbfe", "#1e40af"], scene: "waves", stand: "feet" }),
  "vizio-75-qled": () => tv("vizio-75-qled", { sky: ["#86efac", "#14532d"], scene: "mountains", stand: "pedestal" }),
  "onn-43-tv": () => tv("onn-43-tv", { sky: ["#fbcfe8", "#9d174d"], scene: "sunset", stand: "feet" }),

  // ----- Laptops -----
  "macbook-air-m5-amazon": () => laptop("macbook-air-m5-amazon", { body: "#d6d3d1", screen: ["#dbeafe", "#93c5fd"] }),
  "hp-omnibook-3": () => laptop("hp-omnibook-3", { body: "#7dd3fc", screen: ["#e0f2fe", "#38bdf8"] }),
  "macbook-air-m5-bestbuy": () => laptop("macbook-air-m5-bestbuy", { body: "#334155", screen: ["#fef3c7", "#f59e0b"] }),

  // ----- Headphones -----
  "airpods-pro-3": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="30" y="34" width="40" height="48" rx="12" fill="#f5f5f4" stroke="${INK}" stroke-width="2.5"/>
    <path d="M30 50 h40" stroke="${INK}" stroke-width="2" opacity="0.5"/>
    <circle cx="50" cy="66" r="2.5" fill="#22c55e"/>
    <g fill="#ffffff" stroke="${INK}" stroke-width="2"><path d="M34 30 a7 7 0 0 1 7 7 v6 a3.5 3.5 0 0 1 -7 0 v-6 a7 7 0 0 1 0 -7 Z" transform="rotate(-18 37 30)"/><path d="M66 30 a7 7 0 0 0 -7 7 v6 a3.5 3.5 0 0 0 7 0 v-6 a7 7 0 0 0 0 -7 Z" transform="rotate(18 63 30)"/></g>
    <rect x="30" y="26" width="6" height="10" rx="3" fill="#e7e5e4" stroke="${INK}" stroke-width="1.5" transform="rotate(-18 33 30)"/>
    <rect x="64" y="26" width="6" height="10" rx="3" fill="#e7e5e4" stroke="${INK}" stroke-width="1.5" transform="rotate(18 67 30)"/></svg>`,
  "sony-xm6-amazon": () => overEar("sony-xm6-amazon", { cup: "#1c1917", cushion: "#44403c", band: "#57534e" }),
  "sony-mdrex14ap": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <path d="M38 34 C30 55 28 70 34 86 M62 34 C70 55 72 70 66 86" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="#1c1917" stroke="${INK}" stroke-width="2"><circle cx="38" cy="30" r="9"/><circle cx="62" cy="30" r="9"/></g>
    <circle cx="38" cy="30" r="4" fill="#57534e"/><circle cx="62" cy="30" r="4" fill="#57534e"/>
    <path d="M38 39 l-3 8 M62 39 l3 8" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    <rect x="44" y="58" width="12" height="7" rx="3.5" fill="#b45309" stroke="${INK}" stroke-width="1.5"/></svg>`,
  "sony-xm5": () => overEar("sony-xm5", { cup: "#292524", cushion: "#78716c", band: "#a8a29e" }),
  "beats-studio-pro": () => overEar("beats-studio-pro", { cup: "#fafaf9", cushion: "#d6d3d1", band: "#e7e5e4" }),

  // ----- Tablets -----
  "ipad-a16-bestbuy": () => tablet("ipad-a16-bestbuy", { body: "#60a5fa", screen: ["#dbeafe", "#60a5fa"] }),
  "ipad-air-m4": () => tablet("ipad-air-m4", { body: "#475569", screen: ["#e2e8f0", "#94a3b8"] }),
  "ipad-a16-walmart": () => tablet("ipad-a16-walmart", { body: "#e7e5e4", screen: ["#fef3c7", "#fbbf24"] }),

  // ----- E-Reader -----
  "kindle-paperwhite": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="26" y="8" width="48" height="84" rx="6" fill="#292524" stroke="${INK}" stroke-width="2.5"/>
    <rect x="31" y="14" width="38" height="68" rx="2" fill="#f5f5f4"/>
    <rect x="35" y="19" width="22" height="3.5" rx="1.75" fill="${INK}"/>
    <g fill="#a8a29e"><rect x="35" y="28" width="30" height="2.5" rx="1.25"/><rect x="35" y="34" width="30" height="2.5" rx="1.25"/><rect x="35" y="40" width="30" height="2.5" rx="1.25"/><rect x="35" y="46" width="22" height="2.5" rx="1.25"/><rect x="35" y="54" width="30" height="2.5" rx="1.25"/><rect x="35" y="60" width="30" height="2.5" rx="1.25"/><rect x="35" y="66" width="18" height="2.5" rx="1.25"/></g>
    <circle cx="50" cy="87" r="2" fill="#57534e"/></svg>`,

  // ----- Gaming -----
  "madden-nfl-27": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="28" y="8" width="44" height="84" rx="4" fill="#f8fafc" stroke="${INK}" stroke-width="2.5"/>
    <rect x="28" y="8" width="44" height="12" rx="4" fill="#14532d"/>
    <rect x="32" y="12" width="18" height="4" rx="2" fill="#ffffff"/>
    <rect x="32" y="26" width="36" height="34" rx="2" fill="#22c55e"/>
    <path d="M32 32 h36 M32 40 h36 M32 48 h36" stroke="#ffffff" stroke-width="1.5" opacity="0.7"/>
    <path d="M32 30 L44 60 M50 26 L62 60" stroke="#ffffff" stroke-width="1" opacity="0.5"/>
    <ellipse cx="50" cy="43" rx="9" ry="6" fill="#78350f" stroke="#f5f5f4" stroke-width="1.5" transform="rotate(-20 50 43)"/>
    <path d="M44 41 l12 4 M46 38 l8 8" stroke="#f5f5f4" stroke-width="1.2"/>
    <rect x="32" y="66" width="36" height="3" rx="1.5" fill="${INK}"/><rect x="32" y="73" width="26" height="3" rx="1.5" fill="#a8a29e"/>
    <circle cx="64" cy="84" r="4" fill="#b45309"/></svg>`,
  "switch-2-bundle": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="14" y="30" width="72" height="40" rx="8" fill="#1c1917" stroke="${INK}" stroke-width="2.5"/>
    <rect x="26" y="35" width="48" height="30" rx="2" fill="#0ea5e9"/>
    <path d="M26 58 C40 50 52 56 74 48 V65 H26 Z" fill="#475569"/>
    <path d="M30 62 q20 -10 40 -4" fill="none" stroke="#f8fafc" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="52" cy="48" r="5" fill="#ef4444"/><circle cx="52" cy="48" r="2" fill="#f8fafc"/>
    <circle cx="64" cy="53" r="3.5" fill="#facc15"/>
    <rect x="14" y="30" width="10" height="40" rx="5" fill="#38bdf8"/>
    <rect x="76" y="30" width="10" height="40" rx="5" fill="#ef4444"/>
    <circle cx="19" cy="42" r="2.5" fill="${INK}"/><circle cx="19" cy="52" r="2.5" fill="${INK}"/>
    <circle cx="81" cy="42" r="2.5" fill="${INK}"/><circle cx="81" cy="52" r="2.5" fill="${INK}"/>
    <rect x="34" y="74" width="32" height="8" rx="3" fill="#292524" stroke="${INK}" stroke-width="2"/>
    <circle cx="40" cy="78" r="1.5" fill="#22c55e"/></svg>`,

  // ----- Kitchen -----
  "bella-pro-coffee": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="26" y="12" width="48" height="62" rx="6" fill="#e7e5e4" stroke="${INK}" stroke-width="2.5"/>
    <rect x="30" y="18" width="40" height="14" rx="3" fill="#292524"/>
    <rect x="34" y="22" width="10" height="6" rx="2" fill="#f59e0b"/>
    <circle cx="62" cy="25" r="3" fill="#22c55e"/>
    <path d="M36 40 C34 52 34 60 38 70 M64 40 C66 52 66 60 62 70" fill="none" stroke="${INK}" stroke-width="2" opacity="0.4"/>
    <path d="M34 44 h32 l-3 26 a4 4 0 0 1 -4 4 H41 a4 4 0 0 1 -4 -4 Z" fill="#d6d3d1" stroke="${INK}" stroke-width="2"/>
    <path d="M36 54 h28 l-1.5 14 a3 3 0 0 1 -3 3 H40.5 a3 3 0 0 1 -3 -3 Z" fill="#78350f"/>
    <path d="M66 48 h8 a4 4 0 0 1 0 12 h-7" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <rect x="24" y="74" width="52" height="8" rx="3" fill="#292524" stroke="${INK}" stroke-width="2"/>
    <circle cx="32" cy="78" r="1.5" fill="#f59e0b"/><circle cx="40" cy="78" r="1.5" fill="#f59e0b"/></svg>`,
  "kitchenaid-ksm55": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <path d="M30 22 a14 14 0 0 1 14 14 v6 h-20 a8 8 0 0 1 -8 -8 v-4 a8 8 0 0 1 14 -8 Z" fill="#0f766e" stroke="${INK}" stroke-width="2.5"/>
    <rect x="24" y="34" width="34" height="12" rx="6" fill="#0f766e" stroke="${INK}" stroke-width="2.5"/>
    <rect x="52" y="36" width="8" height="6" rx="2" fill="#14b8a6" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="50" cy="30" r="2.5" fill="#fde68a"/>
    <path d="M30 46 h24 l-2 20 a6 6 0 0 1 -6 6 H36 a6 6 0 0 1 -6 -6 Z" fill="#d6d3d1" stroke="${INK}" stroke-width="2.5"/>
    <path d="M30 50 h24" stroke="${INK}" stroke-width="2" opacity="0.4"/>
    <path d="M42 46 v10" stroke="${INK}" stroke-width="2.5"/>
    <rect x="22" y="72" width="46" height="10" rx="4" fill="#0f766e" stroke="${INK}" stroke-width="2.5"/>
    <rect x="60" y="74" width="10" height="5" rx="2.5" fill="#14b8a6" stroke="${INK}" stroke-width="1.5"/>
    <line x1="30" y1="82" x2="70" y2="82" stroke="${INK}" stroke-width="2" opacity="0.3"/></svg>`,
  "instant-pot-6qt": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <path d="M28 30 C28 44 30 66 36 76 h28 c6 -10 8 -32 8 -46 Z" fill="#d6d3d1" stroke="${INK}" stroke-width="2.5"/>
    <path d="M28 38 h44" stroke="${INK}" stroke-width="2" opacity="0.35"/>
    <ellipse cx="50" cy="30" rx="24" ry="6" fill="#a8a29e" stroke="${INK}" stroke-width="2.5"/>
    <ellipse cx="50" cy="28" rx="18" ry="4" fill="#57534e"/>
    <rect x="46" y="18" width="8" height="8" rx="2" fill="#292524" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="66" cy="26" r="2.5" fill="#b45309"/>
    <rect x="22" y="48" width="6" height="10" rx="3" fill="#292524"/><rect x="72" y="48" width="6" height="10" rx="3" fill="#292524"/>
    <rect x="40" y="52" width="20" height="12" rx="2" fill="#171310"/>
    <rect x="43" y="55" width="6" height="6" fill="#22c55e"/><rect x="51" y="55" width="6" height="6" fill="#f59e0b"/>
    <path d="M40 18 q3 -5 0 -9 M48 16 q3 -5 0 -9" fill="none" stroke="#a8a29e" stroke-width="2" stroke-linecap="round"/>
    <rect x="30" y="76" width="40" height="6" rx="3" fill="#292524"/></svg>`,
  "cuisinart-ctoa122": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="16" y="24" width="68" height="52" rx="5" fill="#d6d3d1" stroke="${INK}" stroke-width="2.5"/>
    <rect x="22" y="32" width="40" height="36" rx="3" fill="#292524"/>
    <rect x="26" y="36" width="32" height="28" rx="2" fill="#f59e0b" opacity="0.85"/>
    <path d="M26 44 h32 M26 52 h32 M26 60 h32" stroke="#78350f" stroke-width="1.5" opacity="0.6"/>
    <rect x="30" y="40" width="14" height="6" rx="2" fill="#fde68a"/>
    <rect x="48" y="40" width="10" height="6" rx="2" fill="#fde68a"/>
    <circle cx="68" cy="38" r="4" fill="#f8fafc" stroke="${INK}" stroke-width="1.5"/><line x1="68" y1="38" x2="68" y2="34.5" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="68" cy="52" r="4" fill="#f8fafc" stroke="${INK}" stroke-width="1.5"/><line x1="68" y1="52" x2="71" y2="54" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="68" cy="64" r="4" fill="#f8fafc" stroke="${INK}" stroke-width="1.5"/>
    <rect x="22" y="76" width="6" height="6" rx="2" fill="${INK}"/><rect x="72" y="76" width="6" height="6" rx="2" fill="${INK}"/>
    <rect x="30" y="16" width="14" height="8" rx="2" fill="#f59e0b" stroke="${INK}" stroke-width="1.5"/><rect x="48" y="16" width="14" height="8" rx="2" fill="#fde68a" stroke="${INK}" stroke-width="1.5"/></svg>`,
  "tfal-12pc": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <path d="M22 74 a28 8 0 0 0 56 0 Z" fill="#a8a29e" stroke="${INK}" stroke-width="2.5"/>
    <path d="M26 62 a24 7 0 0 0 48 0 Z" fill="#d6d3d1" stroke="${INK}" stroke-width="2.5"/>
    <path d="M30 50 a20 6 0 0 0 40 0 Z" fill="#f5f5f4" stroke="${INK}" stroke-width="2.5"/>
    <path d="M34 38 a16 5 0 0 0 32 0 Z" fill="#e7e5e4" stroke="${INK}" stroke-width="2.5"/>
    <ellipse cx="50" cy="30" rx="18" ry="5" fill="#d6d3d1" stroke="${INK}" stroke-width="2"/>
    <circle cx="50" cy="28" r="3" fill="${INK}"/>
    <line x1="76" y1="70" x2="88" y2="58" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <line x1="74" y1="60" x2="86" y2="48" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="38" cy="58" r="2" fill="#b45309"/><circle cx="62" cy="58" r="2" fill="#b45309"/></svg>`,
  "ninja-slushi": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="30" y="12" width="40" height="10" rx="4" fill="#292524" stroke="${INK}" stroke-width="2"/>
    <path d="M32 22 h36 l-2 44 a6 6 0 0 1 -6 6 H40 a6 6 0 0 1 -6 -6 Z" fill="#bae6fd" stroke="${INK}" stroke-width="2.5"/>
    <path d="M34 36 h32 l-1 26 a4 4 0 0 1 -4 4 H39 a4 4 0 0 1 -4 -4 Z" fill="#38bdf8"/>
    <path d="M34 44 h32" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"/>
    <circle cx="44" cy="50" r="2.5" fill="#e0f2fe"/><circle cx="56" cy="56" r="2" fill="#e0f2fe"/><circle cx="50" cy="42" r="1.8" fill="#e0f2fe"/>
    <path d="M62 46 h10 a3 3 0 0 1 0 10 h-9" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <rect x="26" y="72" width="48" height="12" rx="4" fill="#292524" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="38" cy="78" r="3" fill="#38bdf8"/><circle cx="50" cy="78" r="3" fill="#f59e0b"/><circle cx="62" cy="78" r="3" fill="#22c55e"/></svg>`,

  // ----- Home -----
  "shark-la490": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="38" y="10" width="24" height="46" rx="8" fill="#7c3aed" stroke="${INK}" stroke-width="2.5"/>
    <rect x="42" y="16" width="16" height="18" rx="3" fill="#ddd6fe"/>
    <circle cx="50" cy="25" r="4" fill="#4c1d95"/>
    <rect x="42" y="38" width="16" height="10" rx="2" fill="#f59e0b"/>
    <path d="M50 56 v10" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <rect x="28" y="66" width="44" height="16" rx="6" fill="#7c3aed" stroke="${INK}" stroke-width="2.5"/>
    <rect x="32" y="70" width="36" height="4" rx="2" fill="#4c1d95"/>
    <circle cx="34" cy="84" r="3" fill="${INK}"/><circle cx="66" cy="84" r="3" fill="${INK}"/>
    <path d="M62 20 h12 a8 8 0 0 1 8 8 v16" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <rect x="30" y="6" width="8" height="8" rx="3" fill="${INK}"/></svg>`,
  "dyson-v8-kit": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <rect x="42" y="12" width="16" height="26" rx="6" fill="#b45309" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="50" cy="20" r="4" fill="#fde68a"/>
    <rect x="46" y="38" width="8" height="34" rx="3" fill="#d6d3d1" stroke="${INK}" stroke-width="2"/>
    <rect x="36" y="72" width="28" height="10" rx="4" fill="#b45309" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="42" cy="77" r="2" fill="${INK}"/><circle cx="58" cy="77" r="2" fill="${INK}"/>
    <path d="M58 18 h10 a6 6 0 0 1 6 6 v6" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <path d="M42 26 l-10 6" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="24" y="30" width="8" height="16" rx="3" fill="#78716c" stroke="${INK}" stroke-width="1.5" transform="rotate(20 28 38)"/>
    <rect x="70" y="40" width="6" height="14" rx="3" fill="#78716c" stroke="${INK}" stroke-width="1.5" transform="rotate(-30 73 47)"/>
    <circle cx="50" cy="86" r="2.5" fill="#b45309"/></svg>`,

  // ----- Toys: brick-built, with studs -----
  "lego-red-panda": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <g stroke="${INK}" stroke-width="2"><rect x="30" y="46" width="40" height="26" rx="4" fill="#ea580c"/><rect x="34" y="72" width="10" height="12" rx="2" fill="#292524"/><rect x="56" y="72" width="10" height="12" rx="2" fill="#292524"/></g>
    <circle cx="40" cy="50" r="3" fill="#c2410c"/><circle cx="60" cy="50" r="3" fill="#c2410c"/>
    <path d="M30 52 a10 10 0 0 1 10 -10 v14 a10 10 0 0 1 -10 -4 Z" fill="#fff7ed" stroke="${INK}" stroke-width="2"/>
    <circle cx="52" cy="40" r="16" fill="#ea580c" stroke="${INK}" stroke-width="2"/>
    <path d="M40 32 L38 20 L48 28 Z" fill="#ea580c" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M64 32 L66 20 L56 28 Z" fill="#ea580c" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M42 26 L41 21 L46 25 Z" fill="#fff7ed"/><path d="M62 26 L63 21 L58 25 Z" fill="#fff7ed"/>
    <ellipse cx="52" cy="46" rx="9" ry="7" fill="#fff7ed"/>
    <circle cx="46" cy="37" r="2.5" fill="${INK}"/><circle cx="58" cy="37" r="2.5" fill="${INK}"/>
    <ellipse cx="52" cy="45" rx="3" ry="2.2" fill="${INK}"/>
    <path d="M70 52 C84 44 88 56 78 64 C74 67 70 64 70 60" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <path d="M70 52 C84 44 88 56 78 64" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/>
    <path d="M76 48 l4 6 M80 54 l3 6" stroke="#fff7ed" stroke-width="3" stroke-linecap="round"/></svg>`,
  "lego-koenigsegg": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <path d="M14 64 L20 52 L34 48 L44 36 L62 36 L72 48 L88 52 L88 66 a6 6 0 0 1 -6 6 H20 a6 6 0 0 1 -6 -6 Z" fill="#9ca3af" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M46 38 L60 38 L68 48 L40 48 Z" fill="#bfdbfe" stroke="${INK}" stroke-width="2"/>
    <path d="M16 56 h68" stroke="${INK}" stroke-width="2" opacity="0.35"/>
    <g><circle cx="32" cy="70" r="9" fill="#171310" stroke="${INK}" stroke-width="2"/><circle cx="32" cy="70" r="4" fill="#d6d3d1"/><circle cx="72" cy="70" r="9" fill="#171310" stroke="${INK}" stroke-width="2"/><circle cx="72" cy="70" r="4" fill="#d6d3d1"/></g>
    <path d="M74 44 L74 34 L88 34 L88 44" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <rect x="74" y="32" width="14" height="4" rx="2" fill="#6b7280" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="86" cy="58" r="2.5" fill="#fde68a"/><circle cx="16" cy="58" r="2" fill="#ef4444"/>
    <path d="M24 48 l6 -6 M30 48 l6 -6" stroke="${INK}" stroke-width="1.5" opacity="0.5"/></svg>`,

  // ----- Wearables -----
  "apple-watch-se3": () => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">
    <path d="M40 8 h20 l3 14 H37 Z" fill="#fde68a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M37 78 h26 l-3 14 H40 Z" fill="#fde68a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="26" y="20" width="48" height="60" rx="14" fill="#171310" stroke="${INK}" stroke-width="2.5"/>
    <rect x="31" y="25" width="38" height="50" rx="10" fill="#0ea5e9"/>
    <text x="50" y="46" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#ffffff">10:09</text>
    <circle cx="50" cy="60" r="9" fill="none" stroke="#22c55e" stroke-width="3"/>
    <circle cx="50" cy="60" r="5.5" fill="none" stroke="#f59e0b" stroke-width="3"/>
    <circle cx="50" cy="60" r="2" fill="#ffffff"/>
    <circle cx="66" cy="30" r="1.5" fill="#ffffff"/>
    <rect x="74" y="40" width="3" height="10" rx="1.5" fill="${INK}"/></svg>`,
};

// Fallback: the old per-category line drawing, kept in case a slug is ever
// added without its own art.
const FALLBACK = {
  TVs: '<rect x="12" y="18" width="76" height="50" rx="4"/><line x1="50" y1="68" x2="50" y2="80"/><line x1="34" y1="80" x2="66" y2="80"/><line x1="22" y1="28" x2="78" y2="28"/>',
  Laptops: '<rect x="16" y="14" width="68" height="46" rx="4"/><path d="M8 72 L20 60 L80 60 L92 72 Z"/><line x1="44" y1="66" x2="56" y2="66"/>',
  Headphones: '<path d="M22 62 V46 a28 28 0 0 1 56 0 V62"/><rect x="16" y="58" width="14" height="24" rx="6"/><rect x="70" y="58" width="14" height="24" rx="6"/>',
  Tablets: '<rect x="26" y="10" width="48" height="80" rx="6"/><line x1="36" y1="22" x2="64" y2="22"/><circle cx="50" cy="80" r="3"/>',
  Gaming: '<path d="M28 34 h44 a14 14 0 0 1 14 14 v10 a12 12 0 0 1 -20 9 l-6 -6 h-20 l-6 6 a12 12 0 0 1 -20 -9 V48 a14 14 0 0 1 14 -14 Z"/><path d="M34 48 h12 M40 42 v12"/><circle cx="64" cy="46" r="3"/><circle cx="70" cy="54" r="3"/>',
  Kitchen: '<path d="M24 40 h52 v22 a10 10 0 0 1 -10 10 H34 a10 10 0 0 1 -10 -10 Z"/><path d="M24 40 h-8 M76 40 h8"/><path d="M38 32 h24"/><line x1="50" y1="32" x2="50" y2="26"/>',
  Home: '<rect x="38" y="12" width="24" height="40" rx="6"/><path d="M50 52 v14"/><rect x="30" y="66" width="40" height="14" rx="4"/><path d="M62 22 h14 a10 10 0 0 1 10 10 v18"/>',
  Toys: '<rect x="14" y="54" width="26" height="26" rx="3"/><rect x="44" y="54" width="26" height="26" rx="3"/><rect x="29" y="22" width="26" height="26" rx="3"/><circle cx="42" cy="35" r="4"/>',
  Wearables: '<circle cx="50" cy="50" r="20"/><circle cx="50" cy="50" r="12"/><path d="M42 32 L46 14 h8 l4 18 M42 68 L46 86 h8 l4 -18"/><line x1="50" y1="50" x2="50" y2="42"/><line x1="50" y1="50" x2="57" y2="50"/>',
  "E-Readers": '<path d="M50 26 C40 18 24 18 16 24 V78 C24 72 40 72 50 80 C60 72 76 72 84 78 V24 C76 18 60 18 50 26 Z"/><line x1="50" y1="26" x2="50" y2="80"/>',
};

export function artFor(deal) {
  const own = ART[deal.slug];
  if (own) return own();
  const inner = FALLBACK[deal.category] || FALLBACK.TVs;
  return `<svg viewBox="0 0 100 100" fill="none" stroke="#92400e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}
