/* Original AxiomV diagrams for Physics 3 — Motion in a Plane. */
const INK="#152943", MUTED="#5d6e82", BLUE="#176fc1", LINE="#dce6f1", AMBER="#8a5a00", GREEN="#0f7a5a";

export const figures = {
  "components": {
    caption: "A vector resolves into two perpendicular components. The component along x is A cos θ and along y is A sin θ only when θ is measured from the x-axis — measuring from the y-axis swaps them.",
    svg: `
<svg viewBox="0 0 620 300" role="img" aria-labelledby="fc-t fc-d" xmlns="http://www.w3.org/2000/svg">
  <title id="fc-t">Resolution of a vector into rectangular components</title>
  <desc id="fc-d">A vector A of length 230 pixels making an angle theta with the horizontal. Dropping a perpendicular gives a horizontal component A cos theta and a vertical component A sin theta, forming a right triangle.</desc>
  <line x1="70" y1="250" x2="540" y2="250" stroke="${INK}" stroke-width="1.6"/>
  <line x1="70" y1="250" x2="70" y2="40" stroke="${INK}" stroke-width="1.6"/>
  <text x="544" y="268" font-size="12" fill="${MUTED}">x</text>
  <text x="52" y="48" font-size="12" fill="${MUTED}">y</text>
  <line x1="70" y1="250" x2="410" y2="110" stroke="${BLUE}" stroke-width="3"/>
  <path d="M410 110 l-26 4 l14 12 z" fill="${BLUE}"/>
  <text x="330" y="150" font-size="15" font-weight="700" fill="${BLUE}">A</text>
  <line x1="410" y1="110" x2="410" y2="250" stroke="${GREEN}" stroke-width="2.4" stroke-dasharray="6 4"/>
  <line x1="70" y1="110" x2="410" y2="110" stroke="${GREEN}" stroke-width="2.4" stroke-dasharray="6 4"/>
  <text x="200" y="286" font-size="13" fill="${GREEN}">Aₓ = A cos θ</text>
  <text x="424" y="190" font-size="13" fill="${GREEN}">A_y = A sin θ</text>
  <path d="M118 250 A48 48 0 0 0 110 222" fill="none" stroke="${AMBER}" stroke-width="2"/>
  <text x="126" y="238" font-size="14" font-weight="700" fill="${AMBER}">θ</text>
  <text x="70" y="26" font-size="12" fill="${MUTED}">θ is measured from the x-axis, between A and Aₓ</text>
</svg>`,
  },

  "projectile": {
    caption: "Projectile motion is two independent motions sharing one clock: constant velocity horizontally, constant acceleration vertically. The curved path is what results.",
    svg: `
<svg viewBox="0 0 680 320" role="img" aria-labelledby="fp-t fp-d" xmlns="http://www.w3.org/2000/svg">
  <title id="fp-t">The parabolic path of a projectile with its velocity components</title>
  <desc id="fp-d">A ball launched at angle theta travels a parabola. At three points the horizontal velocity component is drawn as an equal arrow, while the vertical component shrinks to zero at the top and reverses on the way down.</desc>
  <line x1="40" y1="270" x2="650" y2="270" stroke="${INK}" stroke-width="2"/>
  <path d="M60 270 Q340 -40 620 270" fill="none" stroke="${BLUE}" stroke-width="2.6"/>
  <g stroke="${GREEN}" stroke-width="2.2">
    <line x1="60" y1="270" x2="120" y2="270"/>
    <line x1="200" y1="196" x2="260" y2="196"/>
    <line x1="330" y1="140" x2="390" y2="140"/>
    <line x1="460" y1="196" x2="520" y2="196"/>
  </g>
  <g stroke="${AMBER}" stroke-width="2.2">
    <line x1="60" y1="270" x2="60" y2="196"/>
    <line x1="200" y1="196" x2="200" y2="140"/>
    <line x1="460" y1="196" x2="460" y2="256"/>
  </g>
  <circle cx="60" cy="270" r="5" fill="${INK}"/>
  <circle cx="330" cy="140" r="5" fill="${INK}"/>
  <circle cx="540" cy="196" r="5" fill="${INK}"/>
  <text x="86" y="292" font-size="12" fill="${MUTED}">uₓ = u cos θ, constant</text>
  <text x="252" y="132" font-size="12" fill="${AMBER}">u_y = 0 at the top</text>
  <text x="366" y="120" font-size="12" fill="${MUTED}">the only acceleration is g, downward</text>
  <text x="40" y="308" font-size="12" fill="${MUTED}">Horizontal: no force, so no acceleration. Vertical: weight only.</text>
</svg>`,
  },

  "circular": {
    caption: "In uniform circular motion the speed is constant but the velocity changes direction every instant, so there is always a centripetal acceleration pointing to the centre.",
    svg: `
<svg viewBox="0 0 520 330" role="img" aria-labelledby="fci-t fci-d" xmlns="http://www.w3.org/2000/svg">
  <title id="fci-t">Velocity and centripetal acceleration in uniform circular motion</title>
  <desc id="fci-d">A particle moves on a circle of radius r. At four positions the velocity arrow is tangent to the circle and the acceleration arrow points towards the centre.</desc>
  <circle cx="260" cy="165" r="110" fill="none" stroke="${INK}" stroke-width="2"/>
  <circle cx="260" cy="165" r="4" fill="${INK}"/>
  <line x1="260" y1="165" x2="370" y2="165" stroke="${LINE}" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="300" y="158" font-size="13" fill="${MUTED}">r</text>
  ${[[370,165],[260,55],[150,165],[260,275]].map(([x,y])=>{
    const dx=260-x, dy=165-y, L=Math.hypot(dx,dy);
    const ux=dx/L, uy=dy/L;
    const tx=-uy, ty=ux;
    return `<g>
      <circle cx="${x}" cy="${y}" r="5" fill="${BLUE}"/>
      <line x1="${x}" y1="${y}" x2="${x+tx*52}" y2="${y+ty*52}" stroke="${BLUE}" stroke-width="2.4"/>
      <line x1="${x}" y1="${y}" x2="${x+ux*44}" y2="${y+uy*44}" stroke="${AMBER}" stroke-width="2.4"/>
    </g>`;
  }).join("")}
  <text x="380" y="212" font-size="12" fill="${BLUE}">v is tangent</text>
  <text x="120" y="250" font-size="12" fill="${AMBER}">a꜀ points to the centre</text>
</svg>`,
  },
};
