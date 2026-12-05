/* Original AxiomV diagrams for Physics 4 — Laws of Motion. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "free-body": {
    caption: "A free-body diagram shows only the forces acting on one body. Weight acts at the centre of mass; the normal force and friction act at the contact surface.",
    svg: `
<svg viewBox="0 0 620 320" role="img" aria-labelledby="fb-t fb-d" xmlns="http://www.w3.org/2000/svg">
  <title id="fb-t">Free-body diagram of a block on an inclined plane</title>
  <desc id="fb-d">A block resting on a plane inclined at theta to the horizontal. The weight acts vertically down, the normal reaction perpendicular to the plane, and friction up the plane. A dashed triangle shows the resolution of the weight into components along and perpendicular to the plane.</desc>
  <defs>
    <marker id="fb-a" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${RED}"/></marker>
    <marker id="fb-b" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${BLUE}"/></marker>
    <marker id="fb-c" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${AMBER}"/></marker>
    <marker id="fb-d2" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${MUTED}"/></marker>
  </defs>

  <path d="M60 250 L520 250" stroke="${MUTED}" stroke-width="1.4"/>
  <path d="M100 250 L440 150" stroke="${INK}" stroke-width="2.4"/>

  <g transform="rotate(-16 270 205)">
    <rect x="230" y="160" width="82" height="52" rx="4" fill="#eef4fa" stroke="${INK}" stroke-width="1.8"/>
  </g>

  <path d="M270 208 L270 286" stroke="${RED}" stroke-width="2" marker-end="url(#fb-a)"/>
  <text x="276" y="300" font-size="12" fill="${RED}">mg</text>

  <path d="M270 205 L233 233" stroke="${BLUE}" stroke-width="2" marker-end="url(#fb-b)"/>
  <text x="196" y="252" font-size="12" fill="${BLUE}">N</text>

  <path d="M258 214 L196 232" stroke="${AMBER}" stroke-width="2" marker-end="url(#fb-c)"/>
  <text x="150" y="238" font-size="12" fill="${AMBER}">f</text>

  <path d="M150 250 A 52 52 0 0 0 148 233" fill="none" stroke="${MUTED}" stroke-width="1.2"/>
  <text x="158" y="243" font-size="12" fill="${MUTED}">θ</text>

  <path d="M270 286 L282 250" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 3" marker-end="url(#fb-d2)"/>
  <path d="M270 286 L258 302" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 3" marker-end="url(#fb-d2)"/>
  <text x="288" y="252" font-size="11" fill="${MUTED}">mg sin θ along the plane</text>
  <text x="150" y="316" font-size="11" fill="${MUTED}">mg cos θ into the plane</text>
</svg>`
  },

  "friction-graph": {
    caption: "How friction grows with applied force. Up to the limiting value it matches the applied force exactly; beyond it, the body moves and kinetic friction is smaller and roughly constant.",
    svg: `
<svg viewBox="0 0 560 340" role="img" aria-labelledby="fg-t fg-d" xmlns="http://www.w3.org/2000/svg">
  <title id="fg-t">Static and kinetic friction against applied force</title>
  <desc id="fg-d">A graph with applied force on the horizontal axis and friction on the vertical axis. Friction rises along a forty-five degree line up to the limiting static value, drops slightly, then stays roughly constant as kinetic friction.</desc>
  <defs>
    <marker id="fg-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${MUTED}"/></marker>
  </defs>
  <line x1="70" y1="280" x2="500" y2="280" stroke="${MUTED}" stroke-width="1.2" marker-end="url(#fg-a)"/>
  <line x1="70" y1="280" x2="70" y2="40" stroke="${MUTED}" stroke-width="1.2" marker-end="url(#fg-a)"/>
  <text x="400" y="304" font-size="11.5" fill="${MUTED}">applied force P</text>
  <text x="22" y="48" font-size="11.5" fill="${MUTED}">friction</text>

  <path d="M70 280 L250 100" stroke="${BLUE}" stroke-width="2.4"/>
  <path d="M250 100 L250 280" stroke="${LINE}" stroke-width="1" stroke-dasharray="4 3"/>
  <circle cx="250" cy="100" r="4" fill="${BLUE}"/>
  <text x="196" y="90" font-size="11.5" fill="${BLUE}">f_max = μₛN</text>

  <path d="M250 100 L256 118" stroke="${AMBER}" stroke-width="2" stroke-dasharray="3 2"/>
  <path d="M256 118 L470 118" stroke="${GREEN}" stroke-width="2.4"/>
  <text x="330" y="110" font-size="11.5" fill="${GREEN}">f_k = μₖN (sliding)</text>

  <text x="96" y="176" font-size="11.5" fill="${BLUE}">static: f = P</text>
  <text x="250" y="304" font-size="11" fill="${MUTED}">motion starts</text>
  <text x="86" y="60" font-size="11" fill="${MUTED}">μₛ &gt; μₖ always</text>
</svg>`
  },

  "banking": {
    caption: "Banking a road lets the normal force supply part of the centripetal force, so a car can turn faster before friction alone runs out.",
    svg: `
<svg viewBox="0 0 640 300" role="img" aria-labelledby="bk-t bk-d" xmlns="http://www.w3.org/2000/svg">
  <title id="bk-t">A car on a banked road, with the normal and weight resolved</title>
  <desc id="bk-d">A road surface tilted at theta to the horizontal with a car on it. The normal force is perpendicular to the road, the weight vertical, and their horizontal components combine to give the centripetal force towards the centre of the turn.</desc>
  <defs>
    <marker id="bk-a" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${BLUE}"/></marker>
    <marker id="bk-b" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${RED}"/></marker>
    <marker id="bk-c" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${GREEN}"/></marker>
  </defs>

  <path d="M60 240 L560 240" stroke="${MUTED}" stroke-width="1.2"/>
  <path d="M90 240 L520 120" stroke="${INK}" stroke-width="3"/>
  <path d="M150 240 A 70 70 0 0 0 152 218" fill="none" stroke="${MUTED}" stroke-width="1.2"/>
  <text x="158" y="234" font-size="12" fill="${MUTED}">θ</text>

  <g transform="rotate(-19 300 172)">
    <rect x="266" y="136" width="86" height="36" rx="5" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <rect x="286" y="120" width="46" height="18" rx="4" fill="#eef4fa" stroke="${INK}" stroke-width="1.4"/>
  </g>

  <path d="M309 172 L309 264" stroke="${RED}" stroke-width="2" marker-end="url(#bk-b)"/>
  <text x="314" y="278" font-size="12" fill="${RED}">mg</text>

  <path d="M309 160 L262 144" stroke="${BLUE}" stroke-width="2" marker-end="url(#bk-a)"/>
  <text x="222" y="140" font-size="12" fill="${BLUE}">N</text>

  <path d="M309 160 L260 168" stroke="${GREEN}" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#bk-c)"/>
  <text x="184" y="188" font-size="11.5" fill="${GREEN}">N sin θ = mv²/r</text>
  <text x="352" y="150" font-size="11.5" fill="${MUTED}">N cos θ = mg</text>
  <text x="330" y="286" font-size="11" fill="${MUTED}">centre of the turn is to the left</text>
</svg>`
  }
};
