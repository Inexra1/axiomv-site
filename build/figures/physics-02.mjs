/* Original AxiomV SVG diagrams for Physics 2 — Motion in a Straight Line.
 * Drawn from scratch; axes are labelled with real quantities, not decoration. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1";
const AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#a3212b";

export const figures = {
  /* Distance and displacement for a there-and-back trip. */
  "distance-vs-displacement": {
    caption: "Distance is the ground covered; displacement is the straight arrow from start to finish. Going out and back doubles the first without changing the second.",
    svg: `
<svg viewBox="0 0 660 220" role="img" aria-labelledby="f-dd-t f-dd-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-dd-t">A trip from home to a shop and back to a point short of home</title>
  <desc id="f-dd-d">A walk goes 60 metres right to a shop, then 40 metres back left. The distance travelled is 100 metres. The displacement is 20 metres to the right, shown as a single arrow from start to finish.</desc>
  <line x1="60" y1="150" x2="620" y2="150" stroke="${INK}" stroke-width="2"/>
  <path d="M60 150 h100 v-8 M160 142 h-40" stroke="${LINE}" fill="none"/>
  <g>
    <circle cx="120" cy="150" r="6" fill="${INK}"/>
    <text x="120" y="176" font-size="12" text-anchor="middle" fill="${MUTED}">start, x = 0</text>
    <circle cx="420" cy="150" r="6" fill="${BLUE}"/>
    <text x="420" y="176" font-size="12" text-anchor="middle" fill="${BLUE}">shop, x = +60 m</text>
    <circle cx="220" cy="150" r="6" fill="${GREEN}"/>
    <text x="220" y="200" font-size="12" text-anchor="middle" fill="${GREEN}">finish, x = +20 m</text>
  </g>
  <path d="M120 96 H420" stroke="${BLUE}" stroke-width="2.5" marker-end="url(#a2)"/>
  <text x="270" y="86" font-size="13" text-anchor="middle" fill="${BLUE}">walk out: 60 m</text>
  <path d="M420 118 H220" stroke="${AMBER}" stroke-width="2.5" marker-end="url(#a3)"/>
  <text x="320" y="112" font-size="13" text-anchor="middle" fill="${AMBER}">walk back: 40 m</text>
  <path d="M120 44 H220" stroke="${GREEN}" stroke-width="2.5" marker-end="url(#a4)"/>
  <text x="230" y="48" font-size="13" fill="${GREEN}">displacement = +20 m</text>
  <defs>
    <marker id="a2" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="${BLUE}"/></marker>
    <marker id="a3" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="${AMBER}"/></marker>
    <marker id="a4" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="${GREEN}"/></marker>
  </defs>
</svg>`,
  },

  /* What the slope of each graph means — the single most examined idea here. */
  "graph-meanings": {
    caption: "Slope of an x–t graph is velocity; slope of a v–t graph is acceleration; area under a v–t graph is displacement.",
    svg: `
<svg viewBox="0 0 680 260" role="img" aria-labelledby="f-gm-t f-gm-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-gm-t">Position-time and velocity-time graphs compared</title>
  <desc id="f-gm-d">On the left, a position-time graph rising with increasing steepness; its slope at a point is the velocity. On the right, a velocity-time graph rising steadily; its slope is acceleration and the shaded area beneath it is displacement.</desc>
  <g>
    <text x="20" y="20" font-size="13" font-weight="700" fill="${INK}">position–time</text>
    <line x1="60" y1="200" x2="300" y2="200" stroke="${INK}" stroke-width="1.6"/>
    <line x1="60" y1="200" x2="60" y2="50" stroke="${INK}" stroke-width="1.6"/>
    <text x="300" y="220" font-size="11" text-anchor="end" fill="${MUTED}">t</text>
    <text x="44" y="56" font-size="11" fill="${MUTED}">x</text>
    <path d="M60 196 Q150 190 220 60" stroke="${BLUE}" stroke-width="2.5" fill="none"/>
    <line x1="150" y1="188" x2="210" y2="188" stroke="${MUTED}" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="210" y1="188" x2="210" y2="110" stroke="${MUTED}" stroke-width="1.2" stroke-dasharray="4 3"/>
    <path d="M210 110 l40 -14" stroke="${AMBER}" stroke-width="2" marker-end="url(#m1)"/>
    <text x="120" y="140" font-size="12" fill="${AMBER}">slope = v</text>
    <text x="20" y="242" font-size="11.5" fill="${MUTED}">steepening curve → speeding up</text>
  </g>
  <g>
    <text x="360" y="20" font-size="13" font-weight="700" fill="${INK}">velocity–time</text>
    <line x1="400" y1="200" x2="650" y2="200" stroke="${INK}" stroke-width="1.6"/>
    <line x1="400" y1="200" x2="400" y2="50" stroke="${INK}" stroke-width="1.6"/>
    <text x="650" y="220" font-size="11" text-anchor="end" fill="${MUTED}">t</text>
    <text x="384" y="56" font-size="11" fill="${MUTED}">v</text>
    <path d="M400 190 L620 70" stroke="${BLUE}" stroke-width="2.5" fill="none"/>
    <path d="M400 190 L620 70 L620 200 L400 200 Z" fill="${GREEN}" opacity="0.16"/>
    <text x="470" y="168" font-size="12" fill="${GREEN}">area = displacement</text>
    <text x="440" y="80" font-size="12" fill="${AMBER}">slope = a</text>
    <text x="360" y="242" font-size="11.5" fill="${MUTED}">straight line → uniform acceleration</text>
  </g>
  <defs><marker id="m1" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" fill="${AMBER}"/></marker></defs>
</svg>`,
  },

  /* The v-t trapezium that derives s = ut + ½at². */
  "vt-derivation": {
    caption: "The area under a v–t line splits into a rectangle (ut) and a triangle (½at²). This is where s = ut + ½at² comes from — it is not a formula to memorise blankly.",
    svg: `
<svg viewBox="0 0 660 250" role="img" aria-labelledby="f-vt-t f-vt-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-vt-t">Area under a velocity-time graph split into a rectangle and a triangle</title>
  <desc id="f-vt-d">Velocity starts at u and rises uniformly to v over time t. The area beneath is a rectangle of height u and width t, plus a triangle of height v minus u and the same width. Adding them gives s equals ut plus one half a t squared.</desc>
  <line x1="80" y1="200" x2="600" y2="200" stroke="${INK}" stroke-width="1.8"/>
  <line x1="80" y1="200" x2="80" y2="50" stroke="${INK}" stroke-width="1.8"/>
  <text x="600" y="222" font-size="12" text-anchor="end" fill="${MUTED}">time t</text>
  <text x="62" y="58" font-size="12" fill="${MUTED}">v</text>
  <rect x="80" y="130" width="400" height="70" fill="${BLUE}" opacity="0.14"/>
  <path d="M80 130 L480 70 L480 200 L80 200 Z" fill="${GREEN}" opacity="0.14"/>
  <path d="M80 130 L480 70" stroke="${INK}" stroke-width="2.4"/>
  <line x1="80" y1="130" x2="480" y2="130" stroke="${BLUE}" stroke-width="1.4" stroke-dasharray="5 4"/>
  <line x1="480" y1="200" x2="480" y2="70" stroke="${LINE}" stroke-width="1.4"/>
  <text x="86" y="124" font-size="12" fill="${BLUE}">u</text>
  <text x="486" y="76" font-size="12" fill="${GREEN}">v = u + at</text>
  <text x="240" y="172" font-size="12.5" fill="${BLUE}">rectangle: u × t</text>
  <text x="300" y="100" font-size="12.5" fill="${GREEN}">triangle: ½ × t × (v − u)</text>
  <text x="80" y="232" font-size="12.5" fill="${INK}">Total area s = ut + ½ t(v − u) = ut + ½at²</text>
</svg>`,
  },
};
