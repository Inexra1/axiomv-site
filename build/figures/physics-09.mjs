/* Original AxiomV diagrams for Physics 9 — Mechanical Properties of Fluids. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "pressure-columns": {
    caption: "Pressure in a fluid increases with depth: p = p₀ + ρgh. The same pressure acts at all points at the same depth, and Pascal's law says an applied pressure is transmitted undiminished throughout an enclosed fluid — the principle behind hydraulic lifts and brakes.",
    svg: `
<svg viewBox="0 0 700 340" role="img" aria-labelledby="pc-t pc-d" xmlns="http://www.w3.org/2000/svg">
  <title id="pc-t">Pressure increases with depth</title>
  <desc id="pc-d">A container of liquid with depth markers. Arrows at three depths show pressure increasing downward; all arrows at the same depth are equal. A hydraulic lift inset shows a small force on a narrow piston producing a large force on a wide piston.</desc>
  <defs>
    <marker id="pc-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
  </defs>
  <path d="M100 140 L100 300 L260 300 L260 140 Z" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
  <line x1="100" y1="300" x2="260" y2="300" stroke="${LINE}" stroke-width="1"/>
  <text x="140" y="220" font-size="11" fill="${MUTED}">h₁</text>
  <text x="140" y="270" font-size="11" fill="${MUTED}">h₂ &gt; h₁</text>
  <path d="M160 140 L180 140" stroke="${BLUE}" stroke-width="2" marker-end="url(#pc-a)"/>
  <path d="M160 220 L180 220" stroke="${BLUE}" stroke-width="2.4" marker-end="url(#pc-a)"/>
  <path d="M160 290 L180 290" stroke="${BLUE}" stroke-width="3" marker-end="url(#pc-a)"/>
  <text x="185" y="138" font-size="11" fill="${BLUE}">shallow</text>
  <text x="185" y="288" font-size="11" fill="${BLUE}">deep — larger pressure</text>
  <text x="100" y="120" font-size="11" fill="${MUTED}">p = p₀ + ρgh</text>

  <g transform="translate(380 120)">
    <rect x="0" y="60" width="40" height="120" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <rect x="160" y="140" width="80" height="40" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M40 120 L0 120" stroke="${RED}" stroke-width="2" marker-end="url(#pc-a)"/>
    <path d="M240 160 L300 160" stroke="${AMBER}" stroke-width="3" marker-end="url(#pc-a)"/>
    <text x="20" y="100" font-size="10" fill="${RED}">small F</text>
    <text x="240" y="200" font-size="10" fill="${AMBER}" font-weight="700">large F</text>
    <text x="0" y="210" font-size="10" fill="${MUTED}">narrow piston</text>
    <text x="160" y="210" font-size="10" fill="${MUTED}">wide piston</text>
    <text x="0" y="240" font-size="10" fill="${MUTED}" text-anchor="middle">Pascal's law: pressure transmitted undiminished</text>
  </g>
  <text x="350" y="310" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">Hydraulic lift: F₂/A₂ = F₁/A₁, so a small force on a small piston lifts a large load.</text>
</svg>`
  },

  "bernoulli": {
    caption: "Bernoulli's theorem: along a streamline, p + ½ρv² + ρgh is constant. Where the fluid speeds up, the pressure drops — explaining dynamic lift on wings and the narrowing of a stream from a tap.",
    svg: `
<svg viewBox="0 0 700 300" role="img" aria-labelledby="be-t be-d" xmlns="http://www.w3.org/2000/svg">
  <title id="be-t">Bernoulli's principle and streamlines</title>
  <desc id="be-d">A horizontal pipe narrowing in the middle. Streamlines are closer together where the pipe is narrow, showing higher speed; pressure is lower there (larger cross-section of arrows at wide parts, smaller at narrow). A wing section above shows faster flow over the top and lift upward.</desc>
  <defs>
    <marker id="be-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
  </defs>
  <path d="M40 200 L120 200 L160 140 L220 140 L260 200 L340 200" fill="none" stroke="${INK}" stroke-width="1.4"/>
  <path d="M40 260 L120 260 L160 260 L220 260 L260 260 L340 260" fill="none" stroke="${INK}" stroke-width="1.4"/>
  <path d="M70 230 L110 230 L150 200 L190 200 L230 230 L270 230" fill="none" stroke="${BLUE}" stroke-width="1.4" stroke-dasharray="4 2"/>
  <text x="70" y="190" font-size="10" fill="${MUTED}">wide — slow, high p</text>
  <text x="190" y="128" font-size="10" fill="${MUTED}" font-weight="700">narrow — fast, low p</text>
  <text x="270" y="190" font-size="10" fill="${MUTED}">wide — slow, high p</text>
  <path d="M60 245 L80 245 L100 220 L120 220 L140 245 L160 245" fill="none" stroke="${BLUE}" stroke-width="1.4" marker-end="url(#be-a)"/>

  <g transform="translate(420 40)">
    <path d="M0 140 Q80 40 160 140 Q80 240 0 140 Z" fill="#eef4fa" stroke="${INK}" stroke-width="1.4"/>
    <path d="M20 100 L120 80" fill="none" stroke="${BLUE}" stroke-width="1.4" stroke-dasharray="4 2"/>
    <path d="M20 180 L120 160" fill="none" stroke="${BLUE}" stroke-width="1.4" stroke-dasharray="4 2"/>
    <text x="40" y="260" font-size="10" fill="${MUTED}">fast over top</text>
    <text x="40" y="30" font-size="10" fill="${MUTED}">slower below</text>
    <path d="M80 140 L80 50" stroke="${AMBER}" stroke-width="2" marker-end="url(#pc-a)"/>
    <text x="88" y="80" font-size="10" fill="${AMBER}" font-weight="700">lift</text>
  </g>
  <text x="350" y="280" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">Bernoulli: p + ½ρv² + ρgh = constant — faster flow means lower pressure, producing lift.</text>
</svg>`
  },

  "surface-tension": {
    caption: "Surface tension: the free surface of a liquid behaves like a stretched membrane. A drop or bubble has excess pressure inside (2T/r for a drop, 4T/r for a soap bubble), liquid rises in a capillary by h = 2T cosθ/(rρg), and wetting depends on the angle of contact θ.",
    svg: `
<svg viewBox="0 0 700 340" role="img" aria-labelledby="st-t st-d" xmlns="http://www.w3.org/2000/svg">
  <title id="st-t">Surface tension: drops, bubbles and capillary rise</title>
  <desc id="st-d">Three panels: a spherical drop with inward surface-tension arrows and excess pressure inside; a capillary tube in water showing the meniscus and rise height h; a needle supported by surface tension on the surface.</desc>
  <defs>
    <marker id="st-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${RED}"/></marker>
    <marker id="st-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
  </defs>
  <g>
    <circle cx="110" cy="150" r="40" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <text x="110" cy="158" font-size="12" fill="${INK}" text-anchor="middle">drop</text>
    <path d="M110 110 L110 60" stroke="${RED}" stroke-width="2" marker-end="url(#st-a)"/>
    <path d="M110 190 L110 240" stroke="${RED}" stroke-width="2" marker-end="url(#st-a)"/>
    <path d="M70 150 L20 150" stroke="${RED}" stroke-width="2" marker-end="url(#st-a)"/>
    <path d="M150 150 L200 150" stroke="${RED}" stroke-width="2" marker-end="url(#st-a)"/>
    <text x="110" y="260" font-size="10.5" fill="${RED}" text-anchor="middle">surface tension pulls inward</text>
    <text x="110" y="35" font-size="10.5" fill="${INK}" text-anchor="middle">excess pressure: p_in − p_out = 2T/r</text>
  </g>
  <g transform="translate(280 60)">
    <rect x="60" y="120" width="20" height="140" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M40 200 Q60 150 80 200 Q60 250 40 200 Z" fill="#b8e6ff" stroke="${BLUE}" stroke-width="1.6"/>
    <line x1="40" y1="200" x2="80" y2="200" stroke="${INK}" stroke-width="1"/>
    <text x="60" y="188" font-size="9" fill="${BLUE}" text-anchor="middle">meniscus</text>
    <line x1="60" y1="120" x2="60" y2="200" stroke="${MUTED}" stroke-width="1" stroke-dasharray="3 2"/>
    <text x="30" y="160" font-size="9" fill="${MUTED}">h</text>
    <text x="60" y="280" font-size="10" fill="${MUTED}" text-anchor="middle">capillary rise: h = 2T cosθ/(rρg)</text>
  </g>
  <g transform="translate(500 120)">
    <rect x="20" y="100" width="120" height="8" fill="${LINE}" stroke="${INK}" stroke-width="1"/>
    <rect x="50" y="60" width="20" height="40" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M60 100 L60 90" stroke="${GREEN}" stroke-width="2" marker-end="url(#st-b)"/>
    <text x="80" y="140" font-size="10" fill="${GREEN}" text-anchor="middle">needle supported</text>
    <text x="80" y="160" font-size="10" fill="${MUTED}" text-anchor="middle">by surface tension</text>
  </g>
</svg>`
  }
};
