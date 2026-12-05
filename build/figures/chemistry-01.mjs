/* Original AxiomV diagrams for Chemistry 1 — Some Basic Concepts of Chemistry. */
const INK="#152943", MUTED="#5d6e82", BLUE="#176fc1", LINE="#dce6f1", AMBER="#8a5a00", GREEN="#0f7a5a";

export const figures = {
  "mole-bridge": {
    caption: "The mole is the bridge between what you can weigh and what you can count. Every arrow is one multiplication or division, and every one needs the quantity named on it.",
    svg: `
<svg viewBox="0 0 680 260" role="img" aria-labelledby="mb-t mb-d" xmlns="http://www.w3.org/2000/svg">
  <title id="mb-t">Conversions between mass, moles and number of particles</title>
  <desc id="mb-d">Mass in grams is converted to moles by dividing by molar mass. Moles are converted to number of particles by multiplying by Avogadro's number. Volume of a gas at STP converts to moles by dividing by 22.4 litres.</desc>
  <rect x="30" y="90" width="150" height="70" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>
  <text x="105" y="120" font-size="14" font-weight="700" text-anchor="middle" fill="${INK}">mass</text>
  <text x="105" y="140" font-size="12" text-anchor="middle" fill="${MUTED}">grams</text>
  <rect x="265" y="90" width="150" height="70" rx="10" fill="${BLUE}" fill-opacity="0.1" stroke="${BLUE}" stroke-width="2"/>
  <text x="340" y="120" font-size="14" font-weight="700" text-anchor="middle" fill="${BLUE}">moles</text>
  <text x="340" y="140" font-size="12" text-anchor="middle" fill="${MUTED}">the bridge</text>
  <rect x="500" y="90" width="150" height="70" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>
  <text x="575" y="120" font-size="14" font-weight="700" text-anchor="middle" fill="${INK}">particles</text>
  <text x="575" y="140" font-size="12" text-anchor="middle" fill="${MUTED}">atoms or molecules</text>
  <path d="M180 116 H262" stroke="${INK}" stroke-width="2" marker-end="url(#mb1)"/>
  <path d="M265 136 H183" stroke="${MUTED}" stroke-width="2" marker-end="url(#mb2)"/>
  <text x="222" y="108" font-size="11" text-anchor="middle" fill="${INK}">÷ M</text>
  <text x="222" y="156" font-size="11" text-anchor="middle" fill="${MUTED}">× M</text>
  <path d="M415 116 H497" stroke="${INK}" stroke-width="2" marker-end="url(#mb1)"/>
  <path d="M500 136 H418" stroke="${MUTED}" stroke-width="2" marker-end="url(#mb2)"/>
  <text x="457" y="108" font-size="11" text-anchor="middle" fill="${INK}">× 6.022×10²³</text>
  <text x="457" y="156" font-size="11" text-anchor="middle" fill="${MUTED}">÷ 6.022×10²³</text>
  <rect x="265" y="200" width="150" height="46" rx="10" fill="#fff" stroke="${LINE}" stroke-width="2"/>
  <text x="340" y="220" font-size="12" text-anchor="middle" fill="${INK}">gas volume at STP</text>
  <text x="340" y="237" font-size="11" text-anchor="middle" fill="${MUTED}">÷ 22.4 L mol⁻¹</text>
  <path d="M340 200 V163" stroke="${GREEN}" stroke-width="2" marker-end="url(#mb3)"/>
  <defs>
    <marker id="mb1" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="${INK}"/></marker>
    <marker id="mb2" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="${MUTED}"/></marker>
    <marker id="mb3" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="${GREEN}"/></marker>
  </defs>
</svg>`,
  },

  "limiting-reagent": {
    caption: "The limiting reagent is the one that runs out first, and it alone decides how much product forms. The excess reagent is left behind, not used up.",
    svg: `
<svg viewBox="0 0 660 250" role="img" aria-labelledby="lr-t lr-d" xmlns="http://www.w3.org/2000/svg">
  <title id="lr-t">Two reactants with different amounts entering a reaction</title>
  <desc id="lr-d">A has four units available and three are needed per reaction, while B has nine units and three are needed. Two complete reactions can run, using six B, leaving three B unused and making two units of product.</desc>
  <text x="30" y="30" font-size="13" font-weight="700" fill="${INK}">available vs required</text>
  ${[["A", 4, 3, BLUE], ["B", 9, 3, GREEN]].map(([sym, have, need, col], i) => {
    const y = 70 + i * 80;
    return `<g>
      <text x="30" y="${y + 18}" font-size="16" font-weight="700" fill="${col}">${sym}</text>
      ${Array.from({length: have}).map((_, k) => `<rect x="${60 + k * 34}" y="${y}" width="26" height="26" rx="5" fill="${col}" fill-opacity="${k < 6 ? 0.8 : 0.18}" stroke="${col}"/>`).join("")}
      <text x="${60 + have * 34 + 10}" y="${y + 19}" font-size="12" fill="${MUTED}">${have} available</text>
    </g>`;
  }).join("")}
  <line x1="30" y1="220" x2="630" y2="220" stroke="${LINE}"/>
  <text x="30" y="242" font-size="12" fill="${AMBER}">A runs out after 1 reaction sets the ratio, so A is limiting</text>
</svg>`,
  },
};
