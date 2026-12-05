/* Original AxiomV SVG diagrams for Physics 1 — Units and Measurements.
 *
 * Rules for every figure here:
 *  - drawn from scratch for AxiomV, no traced or copied artwork
 *  - viewBox with a stable aspect ratio so it scales on mobile
 *  - no external fonts or images; text uses the page font stack
 *  - stroke colours come from the site palette so print stays legible
 *  - arrows are explicit paths with arrowheads, not unicode characters
 */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1";
const AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#a3212b";

export const figures = {
  /* Why measurement needs a unit: the same number, three different rulers. */
  "unit-idea": {
    caption: "Each object measures 3 in its own unit. A number without a unit is not a measurement.",
    svg: `
<svg viewBox="0 0 660 260" role="img" aria-labelledby="f-unit-t f-unit-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-unit-t">Three rulers of different sizes each reporting the number 3</title>
  <desc id="f-unit-d">A pencil spans three small divisions, a desk spans three medium divisions and a corridor spans three large divisions. Each is 3 in its own unit, which is why the unit must be stated.</desc>
  ${[0, 1, 2].map((i) => {
    const y = 26 + i * 74;
    const label = ["3 cm", "3 m", "3 km"][i];
    const words = ["a pencil", "a desk", "a corridor"][i];
    const w = [130, 230, 340][i];
    return `
  <g>
    <text x="14" y="${y + 23}" font-size="13" fill="${MUTED}">${words}</text>
    <rect x="130" y="${y + 6}" width="${w}" height="24" rx="4" fill="#fff" stroke="${INK}" stroke-width="2"/>
    ${[1, 2].map((k) => `<line x1="${130 + (k * w) / 3}" y1="${y + 6}" x2="${130 + (k * w) / 3}" y2="${y + 30}" stroke="${MUTED}" stroke-width="1.6"/>`).join("")}
    <path d="M130 ${y + 34} h${w}" stroke="${BLUE}" stroke-width="1.4" fill="none"/>
    <path d="M130 ${y + 30} v8 M${130 + w} ${y + 30} v8" stroke="${BLUE}" stroke-width="1.4"/>
    <text x="${130 + w / 2}" y="${y + 50}" font-size="11" text-anchor="middle" fill="${BLUE}">3 equal parts</text>
    <text x="${130 + w + 14}" y="${y + 24}" font-size="16" font-weight="700" fill="${BLUE}">${label}</text>
  </g>`;
  }).join("")}
</svg>`,
  },

  /* SI base units as a single family, showing what is derived from what. */
  "si-system": {
    caption: "The seven SI base units. Every other unit in mechanics is a product or quotient of these.",
    svg: `
<svg viewBox="0 0 680 300" role="img" aria-labelledby="f-si-t f-si-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-si-t">The seven SI base units</title>
  <desc id="f-si-d">Seven boxes: metre for length, kilogram for mass, second for time, ampere for electric current, kelvin for temperature, mole for amount of substance and candela for luminous intensity. Derived units such as the newton and joule are products of these.</desc>
  ${[
    ["length", "metre", "m", 16, 14],
    ["mass", "kilogram", "kg", 240, 14],
    ["time", "second", "s", 464, 14],
    ["electric current", "ampere", "A", 16, 104],
    ["temperature", "kelvin", "K", 240, 104],
    ["amount of substance", "mole", "mol", 464, 104],
  ].map(([q, name, sym, x, y]) => `
  <g>
    <rect x="${x}" y="${y}" width="200" height="72" rx="10" fill="#fff" stroke="${LINE}" stroke-width="2"/>
    <text x="${x + 14}" y="${y + 21}" font-size="10.5" fill="${MUTED}" letter-spacing="0.7">${q.toUpperCase()}</text>
    <text x="${x + 14}" y="${y + 43}" font-size="16" font-weight="700" fill="${INK}">${name}</text>
    <text x="${x + 14}" y="${y + 62}" font-size="13" fill="${BLUE}">symbol ${sym}</text>
  </g>`).join("")}
  <g>
    <rect x="464" y="200" width="200" height="72" rx="10" fill="#fff" stroke="${BLUE}" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="478" y="221" font-size="10.5" fill="${MUTED}" letter-spacing="0.7">LUMINOUS INTENSITY</text>
    <text x="478" y="243" font-size="16" font-weight="700" fill="${INK}">candela</text>
    <text x="478" y="262" font-size="13" fill="${BLUE}">symbol cd</text>
  </g>
  <text x="16" y="222" font-size="12.5" fill="${MUTED}">Derived units are products of these:</text>
  <text x="16" y="248" font-size="14" fill="${INK}">N = kg m s⁻²</text>
  <text x="16" y="270" font-size="14" fill="${INK}">J = kg m² s⁻²</text>
</svg>`,
  },

  /* Two readings and their uncertainty, drawn as intervals that may overlap. */
  "uncertainty": {
    caption: "The same measured value with two different uncertainties. The wide bar leaves room for the true value; the narrow one does not.",
    svg: `
<svg viewBox="0 0 700 250" role="img" aria-labelledby="f-un-t f-un-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-un-t">Two uncertainty intervals around the same measured value of 50</title>
  <desc id="f-un-d">A value reported as 50 plus or minus 5 covers 45 to 55, while the same value reported as 50 plus or minus 1 covers only 49 to 51. A value of 53 is compatible with the first report but not the second.</desc>
  <line x1="80" y1="180" x2="660" y2="180" stroke="${INK}" stroke-width="2"/>
  ${[40, 45, 50, 55, 60].map((v) => {
    const x = 80 + ((v - 40) * 580) / 20;
    return `<g><line x1="${x}" y1="180" x2="${x}" y2="187" stroke="${INK}"/>
      <text x="${x}" y="206" font-size="12" text-anchor="middle" fill="${MUTED}">${v}</text></g>`;
  }).join("")}
  <!-- wide interval: 45 to 55 -->
  <rect x="${80 + (5 * 580) / 20}" y="62" width="${(10 * 580) / 20}" height="16" rx="8" fill="${BLUE}" opacity="0.22"/>
  <circle cx="${80 + (10 * 580) / 20}" cy="70" r="7" fill="${BLUE}"/>
  <text x="${80 + (5 * 580) / 20}" y="50" font-size="14" font-weight="700" fill="${BLUE}">50 ± 5</text>
  <text x="${80 + (5 * 580) / 20}" y="34" font-size="11.5" fill="${MUTED}">wide report: covers 45 to 55</text>
  <!-- narrow interval: 49 to 51 -->
  <rect x="${80 + (9 * 580) / 20}" y="118" width="${(2 * 580) / 20}" height="16" rx="8" fill="${GREEN}" opacity="0.45"/>
  <circle cx="${80 + (10 * 580) / 20}" cy="126" r="6" fill="${GREEN}"/>
  <path d="M${80 + (11 * 580) / 20} 126 H${80 + (15 * 580) / 20}" stroke="${GREEN}" stroke-width="1.4"/>
  <text x="${80 + (15 * 580) / 20 + 6}" y="122" font-size="14" font-weight="700" fill="${GREEN}">50 ± 1</text>
  <text x="${80 + (15 * 580) / 20 + 6}" y="139" font-size="11.5" fill="${MUTED}">narrow report: covers 49 to 51</text>
  <path d="M${80 + (13 * 580) / 20} 180 V170" stroke="${AMBER}" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="${80 + (13 * 580) / 20}" y="222" font-size="11.5" text-anchor="middle" fill="${AMBER}">53 is possible only in the wide report</text>
</svg>`,
  },

  /* Significant figures: which zeros count. */
  "sig-figs": {
    caption: "The zeros that count and the zeros that only hold a place. Brackets show the significant digits.",
    svg: `
<svg viewBox="0 0 640 260" role="img" aria-labelledby="f-sf-t f-sf-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-sf-t">Which digits are significant in four numbers</title>
  <desc id="f-sf-d">In 0.00450 the leading zeros are not significant and the trailing zero is, giving three. In 2.500 all four digits are significant. In 1500 without a decimal point the trailing zeros are ambiguous. In 1.50 times ten to the third, the exponent is not counted.</desc>
  ${[
    ["0.00450", "3", [0, 0, 1, 1, 1]],
    ["2.500", "4", [1, 1, 1, 1]],
    ["1500", "ambiguous", [1, 1, 0, 0]],
    ["1.50 × 10³", "3", [1, 1, 0]],
  ].map(([num, count, flags], i) => {
    const y = 34 + i * 58;
    const isStr = typeof num === "string" && !/^\d/.test(num);
    const chars = isStr ? [num] : num.split("");
    return `
  <g>
    <text x="12" y="${y}" font-size="15" font-weight="700" fill="${INK}">${num}</text>
    <text x="150" y="${y}" font-size="13" fill="${flags.includes(0) ? AMBER : GREEN}">${count} significant</text>
    ${flags.map((f, k) => f === 0
      ? `<line x1="${12 + k * 10}" y1="${y + 5}" x2="${12 + k * 10 + 8}" y2="${y + 5}" stroke="${AMBER}" stroke-width="2"/>`
      : "").join("")}
    <line x1="12" y1="${y + 10}" x2="560" y2="${y + 10}" stroke="${LINE}"/>
  </g>`;
  }).join("")}
</svg>`,
  },

  /* Dimensional analysis as a consistency gate. */
  "dimensions": {
    caption: "Dimensional analysis cannot give the numerical factor, but it can reject a wrong equation instantly.",
    svg: `
<svg viewBox="0 0 640 215" role="img" aria-labelledby="f-dim-t f-dim-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-dim-t">An equation passing through a dimensional consistency check</title>
  <desc id="f-dim-d">The left side has dimensions of length. The right side is checked term by term; a term with dimensions of length passes, a term with dimensions of time squared fails.</desc>
  <rect x="20" y="30" width="180" height="60" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>
  <text x="110" y="56" font-size="14" font-weight="700" text-anchor="middle" fill="${INK}">left side</text>
  <text x="110" y="76" font-size="13" text-anchor="middle" fill="${BLUE}">[L]</text>
  <path d="M200 60 H250" stroke="${INK}" stroke-width="2" marker-end="url(#arw)"/>
  <defs><marker id="arw" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${INK}"/></marker></defs>
  <text x="258" y="55" font-size="13" fill="${MUTED}">must equal</text>
  <rect x="360" y="20" width="250" height="46" rx="8" fill="#eaf7f1" stroke="${GREEN}"/>
  <text x="372" y="48" font-size="13" fill="${GREEN}">term 1: [L]  ✓ consistent</text>
  <rect x="360" y="78" width="250" height="46" rx="8" fill="#fdecec" stroke="${RED}"/>
  <text x="372" y="106" font-size="13" fill="${RED}">term 2: [T²]  ✗ rejected</text>
  <text x="20" y="158" font-size="13" fill="${INK}">Dimensions check the form of an equation.</text>
  <text x="20" y="178" font-size="13" fill="${MUTED}">They never supply the constant ½, 2π or 4π.</text>
</svg>`,
  },
};
