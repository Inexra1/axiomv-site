/* Original AxiomV diagrams for Physics 10 — Thermal Properties of Matter. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "linear-expansion": {
    caption: "Linear thermal expansion: a rod of length L₀ at temperature T₁ expands to L = L₀(1 + αΔT) when heated to T₂, where α is the coefficient of linear expansion. The change is small — for steel α ≈ 1.2 × 10⁻⁵ K⁻¹ — but it matters in rails, bridges and pendulum clocks.",
    svg: `
<svg viewBox="0 0 700 300" role="img" aria-labelledby="le-t le-d" xmlns="http://www.w3.org/2000/svg">
  <title id="le-t">Linear expansion of a heated rod</title>
  <desc id="le-d">Two rods: a cool rod of length L₀ and a hot rod of length L = L₀(1 + αΔT), drawn longer and shaded red. A dimension line shows the increase ΔL. The expansion is exaggerated for clarity.</desc>
  <defs>
    <marker id="le-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
  </defs>
  <g>
    <rect x="60" y="130" width="200" height="24" fill="#eef4fa" stroke="${INK}" stroke-width="1.4"/>
    <text x="160" y="120" font-size="11" fill="${INK}" text-anchor="middle">cool: length L₀, temperature T₁</text>
    <text x="160" y="170" font-size="11" fill="${MUTED}" text-anchor="middle">L₀</text>
  </g>
  <g transform="translate(0 60)">
    <rect x="60" y="130" width="232" height="24" fill="#fdebd0" stroke="${AMBER}" stroke-width="1.4"/>
    <text x="176" y="120" font-size="11" fill="${INK}" text-anchor="middle">hot: length L, temperature T₂</text>
    <text x="176" y="170" font-size="11" fill="${MUTED}" text-anchor="middle">L = L₀(1 + αΔT)</text>
  </g>
  <line x1="60" y1="110" x2="60" y2="126" stroke="${INK}" stroke-width="1"/>
  <line x1="60" y1="110" x2="292" y2="110" stroke="${INK}" stroke-width="1"/>
  <line x1="292" y1="110" x2="292" y2="126" stroke="${INK}" stroke-width="1"/>
  <text x="176" y="100" font-size="11" fill="${MUTED}" text-anchor="middle">ΔL = αL₀ΔT</text>
  <path d="M56 110 L64 110" stroke="${INK}" stroke-width="1.4" marker-end="url(#le-a)"/>
  <path d="M288 110 L296 110" stroke="${INK}" stroke-width="1.4" marker-end="url(#le-a)"/>
  <text x="60" y="250" font-size="11.5" font-weight="700" fill="${INK}" text-anchor="middle">Linear expansion: ΔL/L₀ = αΔT — same fractional change for every part of the rod.</text>
</svg>`
  },

  "heat-transfer": {
    caption: "Three modes of heat transfer. Conduction passes heat through a solid by molecular collisions; convection carries it by bulk fluid motion; radiation needs no medium and travels as electromagnetic waves — how the Sun warms the Earth.",
    svg: `
<svg viewBox="0 0 700 320" role="img" aria-labelledby="ht-t ht-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ht-t">Conduction, convection and radiation</title>
  <desc id="ht-d">Three panels: a metal bar heated at one end showing conduction along the bar; hot water rising and cold water sinking in a beaker showing convection; the Sun radiating to Earth across empty space showing radiation.</desc>
  <g transform="translate(30 40)">
    <rect x="20" y="110" width="160" height="30" fill="#eef4fa" stroke="${INK}" stroke-width="1.4"/>
    <path d="M20 125 L60 50" stroke="${RED}" stroke-width="2.4" marker-end="url(#ht-a)"/>
    <path d="M100 125 L140 50" stroke="${RED}" stroke-width="2.4" marker-end="url(#ht-a)"/>
    <path d="M180 125 L220 50" stroke="${RED}" stroke-width="2.4" marker-end="url(#ht-a)"/>
    <text x="100" y="40" font-size="10" fill="${RED}" text-anchor="middle">heat flows</text>
    <text x="100" y="160" font-size="10.5" fill="${INK}" text-anchor="middle">conduction — through a solid</text>
    <defs>
      <marker id="ht-a" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L5,3.5 L0,7 z" fill="${RED}"/></marker>
    </defs>
  </g>
  <g transform="translate(270 40)">
    <rect x="40" y="30" width="80" height="120" fill="#e3f2fd" stroke="${INK}" stroke-width="1.4"/>
    <path d="M60 140 L60 80 L80 40" fill="none" stroke="${BLUE}" stroke-width="1.4" stroke-dasharray="4 2" marker-end="url(#ht-b)"/>
    <path d="M100 40 L120 80 L120 140" fill="none" stroke="${AMBER}" stroke-width="1.4" stroke-dasharray="4 2" marker-end="url(#ht-c)"/>
    <text x="50" y="162" font-size="10" fill="${BLUE}" text-anchor="middle">cold sinks</text>
    <text x="110" y="162" font-size="10" fill="${AMBER}" text-anchor="middle">hot rises</text>
    <text x="80" y="178" font-size="10.5" fill="${INK}" text-anchor="middle">convection — by fluid motion</text>
    <defs>
      <marker id="ht-b" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L5,3.5 L0,7 z" fill="${BLUE}"/></marker>
      <marker id="ht-c" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L5,3.5 L0,7 z" fill="${AMBER}"/></marker>
    </defs>
  </g>
  <g transform="translate(510 40)">
    <circle cx="60" cy="90" r="22" fill="#fdebd0" stroke="${AMBER}" stroke-width="1.8"/>
    <text x="60" cy="92" font-size="12" fill="${INK}" text-anchor="middle">Sun</text>
    <path d="M82 90 L100 90" stroke="${AMBER}" stroke-width="2" marker-end="url(#ht-d)"/>
    <path d="M60 112 L60 130" stroke="${AMBER}" stroke-width="2" marker-end="url(#ht-d)"/>
    <path d="M38 112 L20 130" stroke="${AMBER}" stroke-width="2" marker-end="url(#ht-d)"/>
    <text x="108" y="88" font-size="10" fill="${AMBER}">radiation</text>
    <rect x="10" y="170" width="30" height="18" fill="#eef4fa" stroke="${INK}" stroke-width="1.2"/>
    <text x="25" cy="184" font-size="9" fill="${INK}" text-anchor="middle">Earth</text>
    <text x="60" y="200" font-size="10.5" fill="${INK}" text-anchor="middle">radiation — needs no medium</text>
    <defs>
      <marker id="ht-d" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L5,3.5 L0,7 z" fill="${AMBER}"/></marker>
    </defs>
  </g>
</svg>`
  },

  "blackbody": {
    caption: "Blackbody radiation: the spectrum emitted by a hot body depends only on its temperature. Wien's law: λ_max T = constant (peak shifts to shorter wavelength as T rises); Stefan's law: total power per unit area P = σT⁴ (hotter bodies radiate vastly more).",
    svg: `
<svg viewBox="0 0 700 300" role="img" aria-labelledby="bb-t bb-d" xmlns="http://www.w3.org/2000/svg">
  <title id="bb-t">Blackbody spectra at two temperatures</title>
  <desc id="bb-d">Two blackbody curves on intensity vs wavelength axes. The hotter curve (T₂) is taller and peaks at a shorter wavelength than the cooler curve (T₁), illustrating Wien's displacement law; its area under the curve is much larger, illustrating Stefan's law T⁴.</desc>
  <defs>
    <marker id="bb-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
    <marker id="bb-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${AMBER}"/></marker>
  </defs>
  <line x1="60" y1="250" x2="640" y2="250" stroke="${INK}" stroke-width="1.4"/>
  <line x1="60" y1="250" x2="60" y2="60" stroke="${INK}" stroke-width="1.4"/>
  <text x="60" y="272" font-size="10" fill="${MUTED}" text-anchor="middle">wavelength λ →</text>
  <text x="40" y="155" font-size="10" fill="${MUTED}" transform="rotate(-90 40 155)">intensity</text>
  <path d="M60 250 Q200 140 340 100 T520 170 T640 220" fill="none" stroke="${BLUE}" stroke-width="2.2" marker-end="url(#bb-a)"/>
  <path d="M60 250 Q160 100 280 60 T400 110 T520 190 T640 230" fill="none" stroke="${AMBER}" stroke-width="2.2" marker-end="url(#bb-b)"/>
  <text x="340" y="88" font-size="11" fill="${BLUE}" text-anchor="middle">T₂ > T₁: higher peak, shorter λ_max</text>
  <text x="280" y="50" font-size="11" fill="${AMBER}" text-anchor="middle">T₁</text>
  <text x="60" y="285" font-size="10" fill="${MUTED}" text-anchor="middle">Wien: λ_maxT = b · Stefan: P = σT⁴ (area under curve grows as T⁴)</text>
</svg>`
  }
};
