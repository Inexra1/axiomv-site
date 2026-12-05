/* Original AxiomV SVG diagrams for Mathematics 1 — Sets.
 * Venn diagrams are geometry, so they are drawn as real overlapping circles
 * with the shaded region matching the definition given in the text. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1";
const AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#a3212b";

/* Two overlapping circles centred at cx1 and cx2. */
const venn2 = (id, cx1, cx2, cy, r) => `
  <circle cx="${cx1}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>
  <circle cx="${cx2}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>
  <clipPath id="${id}-b"><circle cx="${cx2}" cy="${cy}" r="${r}"/></clipPath>`;

export const figures = {
  /* The two-circle Venn diagram, with element labels inside the regions. */
  "venn-basic": {
    caption: "A two-set Venn diagram drawn inside the universal set. The shaded lens is A ∩ B, the elements in both sets; 8 is in the universal set but in neither A nor B.",
    svg: `
<svg viewBox="0 0 560 300" role="img" aria-labelledby="f-vb-t f-vb-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-vb-t">A two-set Venn diagram with elements placed in each region</title>
  <desc id="f-vb-d">Universal set U contains sets A and B as overlapping circles. Elements 1, 4 and 7 are only in A. Elements 2 and 9 are in the shaded overlap, so they are in both A and B. Elements 3 and 6 are only in B. Element 8 is inside U but outside both circles.</desc>
  <rect x="20" y="20" width="520" height="248" rx="10" fill="#fbfdff" stroke="${LINE}" stroke-width="1.6"/>
  <text x="36" y="44" font-size="13" font-weight="700" fill="${MUTED}">U</text>
  <clipPath id="vb-b"><circle cx="340" cy="150" r="92"/></clipPath>
  <circle cx="220" cy="150" r="92" fill="#fff" stroke="${INK}" stroke-width="1.8"/>
  <circle cx="220" cy="150" r="92" fill="${AMBER}" opacity="0.18" clip-path="url(#vb-b)"/>
  <circle cx="340" cy="150" r="92" fill="none" stroke="${INK}" stroke-width="1.8"/>
  <text x="188" y="106" font-size="15" font-weight="700" fill="${BLUE}">A</text>
  <text x="372" y="106" font-size="15" font-weight="700" fill="${GREEN}">B</text>
  <g font-size="14" fill="${INK}" text-anchor="middle">
    <text x="186" y="156">1</text><text x="168" y="190">4</text><text x="206" y="212">7</text>
    <text x="280" y="146">2</text><text x="280" y="184">9</text>
    <text x="376" y="156">3</text><text x="396" y="196">6</text>
    <text x="486" y="238">8</text>
  </g>
  <text x="36" y="252" font-size="12" fill="${AMBER}">shaded lens: A ∩ B = {2, 9}</text>
</svg>`,
  },

  /* Union and intersection shown as shaded regions, side by side. */
  "union-intersection": {
    caption: "Union shades everything that is in at least one set. Intersection shades only what is in both. The difference is the whole idea.",
    svg: `
<svg viewBox="0 0 680 290" role="img" aria-labelledby="f-ui-t f-ui-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-ui-t">Shaded regions for union and intersection</title>
  <desc id="f-ui-d">On the left both circles are fully shaded for A union B. On the right only the overlapping lens is shaded for A intersection B.</desc>
  <g>
    <text x="20" y="24" font-size="14" font-weight="700" fill="${INK}">A ∪ B</text>
    <rect x="20" y="38" width="300" height="210" rx="10" fill="#fff" stroke="${LINE}"/>
    <g fill="${BLUE}" opacity="0.22">
      <circle cx="130" cy="140" r="78"/><circle cx="210" cy="140" r="78"/>
    </g>
    <circle cx="130" cy="140" r="78" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="210" cy="140" r="78" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <text x="96" y="80" font-size="14" font-weight="700" fill="${INK}">A</text>
    <text x="238" y="80" font-size="14" font-weight="700" fill="${INK}">B</text>
    <text x="170" y="268" font-size="12" text-anchor="middle" fill="${MUTED}">“in A, or in B, or in both”</text>
  </g>
  <g>
    <text x="360" y="24" font-size="14" font-weight="700" fill="${INK}">A ∩ B</text>
    <rect x="360" y="38" width="300" height="210" rx="10" fill="#fff" stroke="${LINE}"/>
    <clipPath id="ui-clip"><circle cx="470" cy="140" r="78"/></clipPath>
    <circle cx="550" cy="140" r="78" fill="${GREEN}" opacity="0.22" clip-path="url(#ui-clip)"/>
    <circle cx="470" cy="140" r="78" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="550" cy="140" r="78" fill="none" stroke="${INK}" stroke-width="1.6"/>
    <text x="436" y="80" font-size="14" font-weight="700" fill="${INK}">A</text>
    <text x="578" y="80" font-size="14" font-weight="700" fill="${INK}">B</text>
    <text x="510" y="268" font-size="12" text-anchor="middle" fill="${MUTED}">“in A and in B”</text>
  </g>
</svg>`,
  },

  /* Complement shading. */
  "complement": {
    caption: "The complement of A is everything in U that is outside A. Shading the outside is the operation.",
    svg: `
<svg viewBox="0 0 560 290" role="img" aria-labelledby="f-cp-t f-cp-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-cp-t">The complement of a set shaded outside the circle</title>
  <desc id="f-cp-d">A rectangle represents the universal set. A single circle is set A. Everything inside the rectangle but outside the circle is shaded, and that is A complement.</desc>
  <defs><mask id="cp-mask"><rect x="0" y="0" width="560" height="290" fill="#fff"/><circle cx="280" cy="150" r="92" fill="#000"/></mask></defs>
  <rect x="20" y="26" width="520" height="230" rx="10" fill="${AMBER}" opacity="0.16" mask="url(#cp-mask)"/>
  <rect x="20" y="26" width="520" height="230" rx="10" fill="none" stroke="${INK}" stroke-width="1.8"/>
  <circle cx="280" cy="150" r="92" fill="#fff" stroke="${INK}" stroke-width="1.8"/>
  <text x="34" y="48" font-size="13" font-weight="700" fill="${MUTED}">U</text>
  <text x="280" y="156" font-size="15" font-weight="700" text-anchor="middle" fill="${INK}">A</text>
  <text x="450" y="242" font-size="13" fill="${AMBER}">shaded = A′</text>
</svg>`,
  },

  /* De Morgan: the shaded halves of the two identities. */
  "de-morgan": {
    caption: "De Morgan's laws, drawn. The unshaded part of the left picture is exactly the shaded part of the right, which is why the two sets are equal.",
    svg: `
<svg viewBox="0 0 680 300" role="img" aria-labelledby="f-dm-t f-dm-d" xmlns="http://www.w3.org/2000/svg">
  <title id="f-dm-t">De Morgan's first law shown as two shaded diagrams</title>
  <desc id="f-dm-d">Left: the region outside both A and B is shaded, which is the complement of A union B. Right: the same region is built as the intersection of the complement of A with the complement of B. The shaded areas are identical.</desc>
  <g>
    <text x="24" y="26" font-size="13.5" font-weight="700" fill="${INK}">(A ∪ B)′</text>
    <defs><mask id="dm1"><rect x="24" y="36" width="290" height="220" fill="#fff"/>
      <circle cx="120" cy="146" r="72" fill="#000"/><circle cx="196" cy="146" r="72" fill="#000"/></mask></defs>
    <rect x="24" y="36" width="290" height="220" rx="8" fill="${AMBER}" opacity="0.2" mask="url(#dm1)"/>
    <rect x="24" y="36" width="290" height="220" rx="8" fill="none" stroke="${INK}"/>
    <circle cx="120" cy="146" r="72" fill="#fff" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="196" cy="146" r="72" fill="#fff" stroke="${INK}" stroke-width="1.6"/>
    <text x="88" y="92" font-size="13" font-weight="700" fill="${INK}">A</text>
    <text x="222" y="92" font-size="13" font-weight="700" fill="${INK}">B</text>
    <text x="40" y="54" font-size="11" fill="${MUTED}">U</text>
  </g>
  <g>
    <text x="372" y="26" font-size="13.5" font-weight="700" fill="${INK}">A′ ∩ B′</text>
    <defs><mask id="dm2"><rect x="372" y="36" width="290" height="220" fill="#fff"/>
      <circle cx="468" cy="146" r="72" fill="#000"/><circle cx="544" cy="146" r="72" fill="#000"/></mask></defs>
    <rect x="372" y="36" width="290" height="220" rx="8" fill="${AMBER}" opacity="0.2" mask="url(#dm2)"/>
    <rect x="372" y="36" width="290" height="220" rx="8" fill="none" stroke="${INK}"/>
    <circle cx="468" cy="146" r="72" fill="#fff" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="544" cy="146" r="72" fill="#fff" stroke="${INK}" stroke-width="1.6"/>
    <text x="436" y="92" font-size="13" font-weight="700" fill="${INK}">A</text>
    <text x="570" y="92" font-size="13" font-weight="700" fill="${INK}">B</text>
    <text x="388" y="54" font-size="11" fill="${MUTED}">U</text>
  </g>
  <text x="340" y="288" font-size="12" text-anchor="middle" fill="${MUTED}">The two shaded regions are the same region — that is the proof, read sideways.</text>
</svg>`,
  },
};
