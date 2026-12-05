/* Original AxiomV diagrams for Physics 5 — Work, Energy and Power. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "work-sign": {
    caption: "Work is Fd cos θ. When the force has a component along the displacement the work is positive; at 90° it is zero; when the component opposes the motion the work is negative.",
    svg: `
<svg viewBox="0 0 660 240" role="img" aria-labelledby="ws-t ws-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ws-t">Three cases of work done by a force</title>
  <desc id="ws-d">Three blocks being displaced to the right. In the first the force is at an acute angle to the displacement so the work is positive. In the second the force is perpendicular, so the work is zero. In the third the force has a component opposite the displacement, so the work is negative.</desc>
  <defs>
    <marker id="ws-a" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${BLUE}"/></marker>
    <marker id="ws-b" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${GREEN}"/></marker>
    <marker id="ws-c" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${AMBER}"/></marker>
    <marker id="ws-d2" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${RED}"/></marker>
    <marker id="ws-e" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${MUTED}"/></marker>
  </defs>

  <g>
    <rect x="40" y="96" width="56" height="36" rx="4" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M40 138 H170" stroke="${MUTED}" stroke-width="1.4" marker-end="url(#ws-e)"/>
    <text x="120" y="158" font-size="11" fill="${MUTED}">d</text>
    <path d="M96 96 L186 58" stroke="${BLUE}" stroke-width="2" marker-end="url(#ws-a)"/>
    <text x="190" y="56" font-size="12" fill="${BLUE}">F</text>
    <text x="40" y="196" font-size="12.5" font-weight="700" fill="${GREEN}">W &gt; 0</text>
    <text x="40" y="216" font-size="11" fill="${MUTED}">θ &lt; 90°</text>
  </g>

  <g>
    <rect x="250" y="96" width="56" height="36" rx="4" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M250 138 H380" stroke="${MUTED}" stroke-width="1.4" marker-end="url(#ws-e)"/>
    <text x="330" y="158" font-size="11" fill="${MUTED}">d</text>
    <path d="M306 96 L306 40" stroke="${BLUE}" stroke-width="2" marker-end="url(#ws-a)"/>
    <text x="312" y="42" font-size="12" fill="${BLUE}">F</text>
    <text x="250" y="196" font-size="12.5" font-weight="700" fill="${INK}">W = 0</text>
    <text x="250" y="216" font-size="11" fill="${MUTED}">θ = 90°, cos θ = 0</text>
  </g>

  <g>
    <rect x="470" y="96" width="56" height="36" rx="4" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M470 138 H600" stroke="${MUTED}" stroke-width="1.4" marker-end="url(#ws-e)"/>
    <text x="550" y="158" font-size="11" fill="${MUTED}">d</text>
    <path d="M526 96 L436 134" stroke="${AMBER}" stroke-width="2" marker-end="url(#ws-c)"/>
    <text x="400" y="152" font-size="12" fill="${AMBER}">F</text>
    <text x="470" y="196" font-size="12.5" font-weight="700" fill="${RED}">W &lt; 0</text>
    <text x="470" y="216" font-size="11" fill="${MUTED}">θ &gt; 90°, friction does this</text>
  </g>
</svg>`
  },

  "energy-exchange": {
    caption: "Energy moves between storehouses but the total is fixed. On a frictionless track the sum of kinetic and potential energy is the same at every height; friction drains some into internal energy.",
    svg: `
<svg viewBox="0 0 640 300" role="img" aria-labelledby="ee-t ee-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ee-t">Kinetic and potential energy along a track</title>
  <desc id="ee-d">A curved track descending from left to right. A ball at the top has high potential and low kinetic energy; a ball part way down has both; a ball at the bottom has maximum kinetic and zero potential. Bar charts beneath show the split at each point, with the total constant.</desc>
  <defs>
    <marker id="ee-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${MUTED}"/></marker>
  </defs>

  <path d="M50 60 C160 60 220 200 340 214 C440 226 520 236 600 240" fill="none" stroke="${INK}" stroke-width="2.6"/>
  <path d="M40 250 H610" stroke="${LINE}" stroke-width="1"/>

  <circle cx="92" cy="48" r="11" fill="#eef4fa" stroke="${BLUE}" stroke-width="1.8"/>
  <text x="66" y="30" font-size="11" fill="${MUTED}">v = 0</text>

  <circle cx="300" cy="212" r="11" fill="#eef4fa" stroke="${BLUE}" stroke-width="1.8"/>
  <text x="270" y="192" font-size="11" fill="${MUTED}">half way</text>

  <circle cx="556" cy="236" r="11" fill="#eef4fa" stroke="${BLUE}" stroke-width="1.8"/>
  <text x="512" y="270" font-size="11" fill="${MUTED}">bottom, v max</text>

  <g>
    <text x="60" y="284" font-size="11" font-weight="700" fill="${AMBER}">PE high</text>
    <text x="204" y="284" font-size="11" font-weight="700" fill="${BLUE}">KE swapping</text>
    <text x="470" y="284" font-size="11" font-weight="700" fill="${BLUE}">KE max</text>
  </g>
</svg>`
  },

  "collisions": {
    caption: "Momentum is the same before and after every collision. Kinetic energy survives only in the elastic case; in a perfectly inelastic collision the bodies stick and the maximum energy is lost.",
    svg: `
<svg viewBox="0 0 680 260" role="img" aria-labelledby="cl-t cl-d" xmlns="http://www.w3.org/2000/svg">
  <title id="cl-t">Elastic and inelastic collisions compared</title>
  <desc id="cl-d">Two panels. In the upper panel two equal balls bounce apart after impact, reversing their speeds — an elastic collision. In the lower panel the same balls remain joined and move together, with the kinetic energy reduced — a perfectly inelastic collision.</desc>
  <defs>
    <marker id="cl-a" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${GREEN}"/></marker>
    <marker id="cl-b" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${AMBER}"/></marker>
  </defs>

  <text x="30" y="24" font-size="12.5" font-weight="700" fill="${GREEN}">elastic: speeds reverse, KE kept</text>
  <circle cx="90" cy="72" r="18" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
  <circle cx="220" cy="72" r="18" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
  <path d="M112 72 H176" stroke="${GREEN}" stroke-width="2" marker-end="url(#cl-a)"/>
  <path d="M198 72 H134" stroke="${GREEN}" stroke-width="2" marker-end="url(#cl-a)"/>
  <path d="M56 72 H24" stroke="${GREEN}" stroke-width="2" marker-end="url(#cl-a)"/>
  <path d="M254 72 H292" stroke="${GREEN}" stroke-width="2" marker-end="url(#cl-a)"/>
  <text x="330" y="66" font-size="11.5" fill="${MUTED}">before: p = mv, KE = ½mv²</text>
  <text x="330" y="86" font-size="11.5" fill="${MUTED}">after: p = 0, KE = ½mv² (same)</text>

  <line x1="30" y1="120" x2="650" y2="120" stroke="${LINE}" stroke-width="1"/>

  <text x="30" y="150" font-size="12.5" font-weight="700" fill="${AMBER}">perfectly inelastic: they stick, some KE lost</text>
  <circle cx="110" cy="200" r="18" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
  <circle cx="152" cy="200" r="18" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
  <path d="M186 200 H256" stroke="${AMBER}" stroke-width="2" marker-end="url(#cl-b)"/>
  <text x="300" y="196" font-size="11.5" fill="${MUTED}">before: p = mv, KE = ½mv²</text>
  <text x="300" y="216" font-size="11.5" fill="${MUTED}">after: p = mv, KE = ½(2m)(v/2)² = ½ of before</text>
</svg>`
  }
};
