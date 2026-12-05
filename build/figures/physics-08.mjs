/* Original AxiomV diagrams for Physics 8 — Mechanical Properties of Solids. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "stress-strain": {
    caption: "A typical stress–strain curve for a ductile metal. Up to the proportional limit stress is proportional to strain (Hooke's law). Beyond the elastic limit the deformation becomes permanent; past the yield point the material flows, and at the breaking stress it fractures.",
    svg: `
<svg viewBox="0 0 720 360" role="img" aria-labelledby="ss-t ss-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ss-t">Typical stress–strain curve</title>
  <desc id="ss-d">A curve rising linearly from the origin to the proportional limit, then bending over through the elastic limit and yield point, strain hardening slightly, necking, and fracturing at the breaking point. Key points are marked with labels.</desc>
  <defs>
    <marker id="ss-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
  </defs>
  <line x1="60" y1="300" x2="660" y2="300" stroke="${INK}" stroke-width="1.4"/>
  <line x1="60" y1="300" x2="60" y2="40" stroke="${INK}" stroke-width="1.4"/>
  <text x="60" y="322" font-size="11" fill="${MUTED}" text-anchor="middle">strain</text>
  <text x="40" y="170" font-size="11" fill="${MUTED}" transform="rotate(-90 40 170)">stress</text>
  <path d="M60 300 L180 200 L300 140 L400 125 L480 135 L540 180 L600 210" fill="none" stroke="${BLUE}" stroke-width="2.4"/>
  <g fill="${INK}" font-size="10.5" font-weight="700">
    <text x="190" y="190">${"proportional limit"}</text>
    <text x="305" y="128">${"elastic limit"}</text>
    <text x="405" y="115">${"yield point"}</text>
    <text x="490" y="150">${"breaking point"}</text>
  </g>
  <circle cx="180" cy="200" r="4" fill="${RED}"/><circle cx="300" cy="140" r="4" fill="${RED}"/>
  <circle cx="400" cy="125" r="4" fill="${RED}"/><circle cx="600" cy="210" r="4" fill="${RED}"/>
  <text x="60" y="350" font-size="11" fill="${MUTED}">Straight initial part: Hooke's law, stress = Young's modulus × strain.</text>
</svg>`
  },

  "elastic-moduli": {
    caption: "The three elastic moduli compare different deformations. Young's modulus resists longitudinal stretch, bulk modulus resists uniform compression, and shear modulus resists shape change without volume change.",
    svg: `
<svg viewBox="0 0 700 280" role="img" aria-labelledby="em-t em-d" xmlns="http://www.w3.org/2000/svg">
  <title id="em-t">Three elastic moduli compared</title>
  <desc id="em-d">Three panels: a rod stretched longitudinally (Young's modulus), a cube compressed uniformly (bulk modulus), and a block sheared sideways (shear modulus). Each shows the deforming force and the resulting change.</desc>
  <g>
    <rect x="60" y="140" width="120" height="40" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M60 140 L60 100" stroke="${RED}" stroke-width="2" marker-end="url(#em-a)"/>
    <path d="M180 140 L180 100" stroke="${RED}" stroke-width="2" marker-end="url(#em-a)"/>
    <text x="110" y="90" font-size="11" fill="${RED}" text-anchor="middle">stretch</text>
    <text x="120" y="200" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">Young's modulus Y = tensile stress / tensile strain</text>
    <defs>
      <marker id="em-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${RED}"/></marker>
    </defs>
  </g>
  <g>
    <rect x="300" y="110" width="100" height="100" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M300 160 L270 160" stroke="${BLUE}" stroke-width="2" marker-end="url(#em-b)"/>
    <path d="M400 160 L430 160" stroke="${BLUE}" stroke-width="2" marker-end="url(#em-b)"/>
    <path d="M350 110 L350 80" stroke="${BLUE}" stroke-width="2" marker-end="url(#em-b)"/>
    <path d="M350 210 L350 240" stroke="${BLUE}" stroke-width="2" marker-end="url(#em-b)"/>
    <text x="350" y="260" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">Bulk modulus B = −(pressure) / (fractional volume change)</text>
    <defs>
      <marker id="em-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
    </defs>
  </g>
  <g>
    <rect x="520" y="150" width="120" height="60" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
    <path d="M640 150 L680 150" stroke="${GREEN}" stroke-width="2" marker-end="url(#em-c)"/>
    <path d="M520 180 L580 180" stroke="${GREEN}" stroke-width="2" marker-end="url(#em-c)"/>
    <text x="580" y="230" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">Shear modulus G = shear stress / shear strain</text>
    <defs>
      <marker id="em-c" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${GREEN}"/></marker>
    </defs>
  </g>
</svg>`
  },

  "elastic-energy": {
    caption: "Work done in stretching a wire is stored as elastic potential energy. For a wire obeying Hooke's law, the energy density is ½ × stress × strain, and the total energy is ½ × force × extension.",
    svg: `
<svg viewBox="0 0 700 280" role="img" aria-labelledby="ee-t ee-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ee-t">Elastic energy in a stretched wire</title>
  <desc id="ee-d">A wire fixed at the top with a load hanging at the bottom, stretched by an extension. A force–extension graph beneath shows a straight line through the origin; the shaded triangle under it is the work done, equal to the stored elastic energy.</desc>
  <line x1="220" y1="60" x2="220" y2="180" stroke="${INK}" stroke-width="1.4"/>
  <line x1="220" y1="180" x2="220" y2="220" stroke="${BLUE}" stroke-width="2.4"/>
  <rect x="190" y="210" width="60" height="30" fill="#eef4fa" stroke="${INK}" stroke-width="1.6"/>
  <text x="220" y="232" font-size="11" fill="${INK}" text-anchor="middle">load</text>
  <text x="240" y="110" font-size="11" fill="${BLUE}">extension ΔL</text>
  <line x1="40" y1="250" x2="420" y2="250" stroke="${INK}" stroke-width="1.4"/>
  <line x1="40" y1="250" x2="40" y2="90" stroke="${INK}" stroke-width="1.4"/>
  <path d="M40 250 L220 90" fill="${BLUE}" fill-opacity="0.12" stroke="${BLUE}" stroke-width="1.8"/>
  <text x="230" y="90" font-size="11" fill="${BLUE}">F</text>
  <text x="130" y="270" font-size="11" fill="${MUTED}">ΔL</text>
  <text x="230" y="270" font-size="11" fill="${MUTED}">force–extension line</text>
  <text x="230" y="310" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">Energy stored = area under the graph = ½FΔL = ½ stress × strain × volume</text>
</svg>`
  }
};
