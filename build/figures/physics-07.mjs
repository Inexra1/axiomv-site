/* Original AxiomV diagrams for Physics 7 — Gravitation. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "kepler-ellipse": {
    caption: "Kepler's first law: each planet moves in an ellipse with the Sun at one focus, not at the centre. The second law says the radius vector sweeps out equal areas in equal times — the planet moves faster when nearer the Sun.",
    svg: `
<svg viewBox="0 0 700 340" role="img" aria-labelledby="ke-t ke-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ke-t">Elliptical orbit with the Sun at one focus</title>
  <desc id="ke-d">An ellipse with the Sun marked at the left focus. A planet is shown at two positions, near and far from the Sun. Two shaded sectors from the focus to the planet mark equal areas swept in equal times; the nearer sector is wider but shorter in arc, illustrating the second law.</desc>
  <defs>
    <marker id="ke-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
  </defs>
  <path d="M120 170 C120 90 560 90 560 170 C560 250 120 250 120 170 Z" fill="none" stroke="${INK}" stroke-width="2.2"/>
  <path d="M120 170 C120 90 560 90 560 170" fill="none" stroke="${LINE}" stroke-width="1" stroke-dasharray="6 4"/>
  <path d="M120 170 C120 250 560 250 560 170" fill="none" stroke="${LINE}" stroke-width="1" stroke-dasharray="6 4"/>
  <circle cx="220" cy="170" r="13" fill="#fdebd0" stroke="${AMBER}" stroke-width="2"/>
  <text x="240" y="166" font-size="12" font-weight="700" fill="${AMBER}">Sun</text>
  <text x="240" y="184" font-size="11" fill="${MUTED}">at one focus</text>
  <circle cx="170" cy="170" r="9" fill="#eef4fa" stroke="${BLUE}" stroke-width="1.8"/>
  <text x="130" y="130" font-size="11" fill="${MUTED}">perihelion — nearest, fastest</text>
  <circle cx="530" cy="170" r="9" fill="#eef4fa" stroke="${BLUE}" stroke-width="1.8"/>
  <text x="535" y="210" font-size="11" fill="${MUTED}">aphelion — farthest, slowest</text>
  <path d="M220 170 L260 120 L220 170 L320 220 Z" fill="#e8f2fb" stroke="${BLUE}" stroke-width="1" opacity="0.55"/>
  <path d="M220 170 L260 120" stroke="${BLUE}" stroke-width="1.4" marker-end="url(#ke-a)"/>
  <path d="M220 170 L320 220" stroke="${BLUE}" stroke-width="1.4" marker-end="url(#ke-a)"/>
  <text x="300" y="135" font-size="11" fill="${MUTED}">equal area, equal time</text>
  <text x="60" y="310" font-size="11" fill="${MUTED}">Third law (not shown): T² ∝ a³, so more distant planets have longer years.</text>
</svg>`
  },

  "inverse-square": {
    caption: "Newton's law of universal gravitation: every mass attracts every other mass with a force F = Gm₁m₂/r². Because of the r² in the denominator, the field weakens rapidly with distance — twice as far means one quarter the force.",
    svg: `
<svg viewBox="0 0 700 300" role="img" aria-labelledby="is-t is-d" xmlns="http://www.w3.org/2000/svg">
  <title id="is-t">Gravitational field weakens with distance</title>
  <desc id="is-d">Earth at the centre with field arrows at three distances. Arrows point inward and their length falls as 1/r²: at distance r the arrow is long, at 2r it is one quarter the length, at 3r one ninth.</desc>
  <circle cx="160" cy="170" r="26" fill="#eef4fa" stroke="${INK}" stroke-width="1.8"/>
  <text x="160" cy="170" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">Earth</text>
  <g>
    <line x1="210" y1="170" x2="290" y2="170" stroke="${RED}" stroke-width="2.6" marker-end="url(#is-m)"/>
    <text x="295" y="178" font-size="12" fill="${MUTED}">r</text>
    <text x="210" y="205" font-size="11" fill="${MUTED}">field ∝ 1</text>
    <defs>
      <marker id="is-m" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${RED}"/></marker>
    </defs>
  </g>
  <g>
    <line x1="330" y1="170" x2="450" y2="170" stroke="${AMBER}" stroke-width="1.3" marker-end="url(#is-m2)"/>
    <text x="455" y="178" font-size="12" fill="${MUTED}">2r</text>
    <text x="330" y="205" font-size="11" fill="${MUTED}">field ∝ 1/4</text>
    <defs>
      <marker id="is-m2" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${AMBER}"/></marker>
    </defs>
  </g>
  <g>
    <line x1="490" y1="170" x2="640" y2="170" stroke="${GREEN}" stroke-width="0.7" marker-end="url(#is-m3)"/>
    <text x="645" y="178" font-size="12" fill="${MUTED}">3r</text>
    <text x="490" y="205" font-size="11" fill="${MUTED}">field ∝ 1/9</text>
    <defs>
      <marker id="is-m3" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${GREEN}"/></marker>
    </defs>
  </g>
  <text x="160" y="260" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">F = Gm₁m₂/r² — inverse square: double the distance, quarter the force</text>
</svg>`
  },

  "satellite-orbit": {
    caption: "A satellite in a circular orbit falls around the Earth: gravity supplies the centripetal force, so GMm/r² = mv²/r and the orbital speed is v = √(GM/r). Its total energy is negative, E = −GMm/2r, which is why it stays bound.",
    svg: `
<svg viewBox="0 0 700 340" role="img" aria-labelledby="so-t so-d" xmlns="http://www.w3.org/2000/svg">
  <title id="so-t">Circular satellite orbit</title>
  <desc id="so-d">Earth at the centre with a circular orbit drawn around it. A satellite on the orbit has a tangential velocity vector and an inward gravitational force vector; the orbit radius r is marked from Earth's centre to the satellite.</desc>
  <circle cx="300" cy="200" r="28" fill="#eef4fa" stroke="${INK}" stroke-width="1.8"/>
  <text x="300" cy="200" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">Earth</text>
  <circle cx="300" cy="200" r="120" fill="none" stroke="${LINE}" stroke-width="1.6" stroke-dasharray="5 4"/>
  <circle cx="460" cy="200" r="10" fill="#eef4fa" stroke="${BLUE}" stroke-width="1.8"/>
  <path d="M460 200 L560 200" stroke="${BLUE}" stroke-width="2" marker-end="url(#so-a)"/>
  <text x="475" y="182" font-size="12" fill="${BLUE}">v = √(GM/r)</text>
  <path d="M460 200 L300 200" stroke="${RED}" stroke-width="2" marker-end="url(#so-b)"/>
  <text x="395" y="225" font-size="12" fill="${RED}">F = GMm/r²</text>
  <line x1="300" y1="200" x2="460" y2="200" stroke="${INK}" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="385" y="180" font-size="11" fill="${MUTED}">r</text>
  <text x="300" y="315" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">Circular orbit: gravity provides the centripetal force, so speed is fixed by the radius.</text>
  <defs>
    <marker id="so-a" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${BLUE}"/></marker>
    <marker id="so-b" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${RED}"/></marker>
  </defs>
</svg>`
  }
};
