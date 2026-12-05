/* Original AxiomV diagrams for Physics 6 — System of Particles and Rotational Motion. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "torque-lever": {
    caption: "Torque is the turning effect of a force about an axis, and it depends on the perpendicular distance from the axis to the line of action. A force directed at the pivot produces no torque at all.",
    svg: `
<svg viewBox="0 0 640 250" role="img" aria-labelledby="tl-t tl-d" xmlns="http://www.w3.org/2000/svg">
  <title id="tl-t">Torque produced by a force at a distance from a pivot</title>
  <desc id="tl-d">A rod pivoted at its left end. A force acts at the right end at an angle, and the perpendicular distance from the pivot to the line of action is marked as the moment arm. A second panel shows a force along the rod producing no turning effect.</desc>
  <defs>
    <marker id="tl-a" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${RED}"/></marker>
    <marker id="tl-b" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${MUTED}"/></marker>
    <marker id="tl-c" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${BLUE}"/></marker>
  </defs>

  <g>
    <line x1="60" y1="150" x2="300" y2="150" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="150" r="6" fill="${INK}"/>
    <path d="M300 150 L368 96" stroke="${RED}" stroke-width="2.2" marker-end="url(#tl-a)"/>
    <text x="372" y="94" font-size="12" fill="${RED}">F</text>
    <path d="M300 150 L344 172" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 3"/>
    <path d="M60 150 L60 108" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="2 2"/>
    <path d="M300 150 L300 100" stroke="${BLUE}" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#tl-c)"/>
    <text x="306" y="112" font-size="11.5" fill="${BLUE}">r</text>
    <text x="196" y="186" font-size="11.5" fill="${MUTED}">moment arm r sin θ</text>
    <text x="60" y="196" font-size="12" font-weight="700" fill="${INK}">τ = r F sin θ</text>
  </g>

  <g>
    <line x1="400" y1="150" x2="600" y2="150" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="400" cy="150" r="6" fill="${INK}"/>
    <path d="M600 150 L646 150" stroke="${RED}" stroke-width="2.2" marker-end="url(#tl-a)"/>
    <text x="600" y="132" font-size="12" fill="${RED}">F</text>
    <text x="400" y="196" font-size="12" font-weight="700" fill="${INK}">τ = 0</text>
    <text x="400" y="216" font-size="11" fill="${MUTED}">line of action through the pivot</text>
  </g>
</svg>`
  },

  "rolling-objects": {
    caption: "Two bodies of the same mass and radius can have different moments of inertia, because it is the distribution of mass that matters, not the amount. The hoop resists rotation most.",
    svg: `
<svg viewBox="0 0 660 260" role="img" aria-labelledby="ro-t ro-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ro-t">Moments of inertia of a ring, disc and solid sphere</title>
  <desc id="ro-d">Three circular bodies of equal radius and mass. The ring has all its mass on the rim, the disc is filled uniformly, and the solid sphere has most of its mass near its centre, so their moments of inertia about the centre decrease in that order.</desc>

  <g>
    <circle cx="110" cy="120" r="56" fill="none" stroke="${BLUE}" stroke-width="10"/>
    <text x="82" y="204" font-size="12" font-weight="700" fill="${INK}">ring</text>
    <text x="60" y="224" font-size="11.5" fill="${MUTED}">I = MR²</text>
  </g>

  <g>
    <circle cx="330" cy="120" r="56" fill="#eef4fa" stroke="${BLUE}" stroke-width="2"/>
    <line x1="330" y1="120" x2="330" y2="64" stroke="${LINE}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="302" y="204" font-size="12" font-weight="700" fill="${INK}">disc</text>
    <text x="278" y="224" font-size="11.5" fill="${MUTED}">I = ½MR²</text>
  </g>

  <g>
    <circle cx="550" cy="120" r="56" fill="#dbe9f7" stroke="${BLUE}" stroke-width="2"/>
    <circle cx="550" cy="120" r="28" fill="#b9d4ef" stroke="none"/>
    <text x="516" y="204" font-size="12" font-weight="700" fill="${INK}">solid sphere</text>
    <text x="500" y="224" font-size="11.5" fill="${MUTED}">I = (2/5)MR²</text>
  </g>

  <path d="M110 40 H550" stroke="${MUTED}" stroke-width="1" marker-end="url(#ro-a)"/>
  <defs>
    <marker id="ro-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${MUTED}"/></marker>
  </defs>
  <text x="252" y="30" font-size="11.5" fill="${MUTED}">same mass, same radius: less mass far from the axis</text>
</svg>`
  },

  "angular-momentum": {
    caption: "Angular momentum is conserved when no external torque acts. A skater pulling her arms in reduces her moment of inertia, so her angular speed rises to keep L = Iω fixed.",
    svg: `
<svg viewBox="0 0 620 280" role="img" aria-labelledby="am-t am-d" xmlns="http://www.w3.org/2000/svg">
  <title id="am-t">A skater changing moment of inertia to spin faster</title>
  <desc id="am-d">Two figures of a spinning skater. On the left the arms are extended, giving a large moment of inertia and a slow spin; on the right the arms are drawn in, reducing the moment of inertia so the spin is faster. The product of moment of inertia and angular velocity is the same.</desc>
  <defs>
    <marker id="am-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
  </defs>

  <g stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round">
    <line x1="130" y1="90" x2="130" y2="190"/>
    <line x1="70" y1="120" x2="190" y2="120"/>
    <line x1="130" y1="190" x2="110" y2="236"/>
    <line x1="130" y1="190" x2="150" y2="236"/>
    <circle cx="130" cy="72" r="14" fill="#fff"/>
  </g>
  <path d="M170 60 A 86 86 0 0 1 186 150" fill="none" stroke="${BLUE}" stroke-width="2" marker-end="url(#am-a)"/>
  <text x="70" y="262" font-size="11.5" fill="${MUTED}">I large, ω small</text>

  <g stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round">
    <line x1="420" y1="90" x2="420" y2="190"/>
    <line x1="392" y1="118" x2="448" y2="118"/>
    <line x1="420" y1="190" x2="400" y2="236"/>
    <line x1="420" y1="190" x2="440" y2="236"/>
    <circle cx="420" cy="72" r="14" fill="#fff"/>
  </g>
  <path d="M450 56 A 100 100 0 0 1 470 160" fill="none" stroke="${BLUE}" stroke-width="2.4" marker-end="url(#am-a)"/>
  <text x="360" y="262" font-size="11.5" fill="${MUTED}">I small, ω large</text>

  <text x="230" y="150" font-size="13" font-weight="700" fill="${INK}">I₁ω₁ = I₂ω₂</text>
</svg>`
  }
};
