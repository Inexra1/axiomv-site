/* Original AxiomV diagrams for Mathematics 2 — Relations and Functions. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a";

export const figures = {
  "relation-types": {
    caption: "The three defining properties, drawn as arrow diagrams on a three-element set. Every vertex has a loop in the first picture, every arrow has a partner in the second, and a chain closes in the third.",
    svg: `
<svg viewBox="0 0 660 250" role="img" aria-labelledby="rt-t rt-d" xmlns="http://www.w3.org/2000/svg">
  <title id="rt-t">Reflexive, symmetric and transitive relations as arrow diagrams</title>
  <desc id="rt-d">Three arrow diagrams on a three element set. In the first every element has a loop. In the second each arrow between two elements is matched by an arrow back. In the third an arrow from a to b and from b to c is accompanied by an arrow from a to c.</desc>
  <defs>
    <marker id="rt-a" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${BLUE}"/></marker>
    <marker id="rt-b" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${GREEN}"/></marker>
    <marker id="rt-c" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${AMBER}"/></marker>
  </defs>

  <g>
    <text x="24" y="22" font-size="13" font-weight="700" fill="${INK}">reflexive: a R a</text>
    <circle cx="60" cy="110" r="5" fill="${INK}"/><text x="55" y="136" font-size="12" fill="${MUTED}">a</text>
    <circle cx="112" cy="68" r="5" fill="${INK}"/><text x="107" y="94" font-size="12" fill="${MUTED}">b</text>
    <circle cx="164" cy="120" r="5" fill="${INK}"/><text x="159" y="146" font-size="12" fill="${MUTED}">c</text>
    <path d="M71 104 a13 13 0 1 1 0 12" fill="none" stroke="${BLUE}" stroke-width="1.8" marker-end="url(#rt-a)"/>
    <path d="M123 62 a13 13 0 1 1 0 12" fill="none" stroke="${BLUE}" stroke-width="1.8" marker-end="url(#rt-a)"/>
    <path d="M175 114 a13 13 0 1 1 0 12" fill="none" stroke="${BLUE}" stroke-width="1.8" marker-end="url(#rt-a)"/>
    <text x="24" y="196" font-size="11.5" fill="${MUTED}">every element is related to itself</text>
  </g>

  <g>
    <text x="248" y="22" font-size="13" font-weight="700" fill="${INK}">symmetric: a R b ⟹ b R a</text>
    <circle cx="292" cy="110" r="5" fill="${INK}"/><text x="287" y="136" font-size="12" fill="${MUTED}">a</text>
    <circle cx="392" cy="110" r="5" fill="${INK}"/><text x="387" y="136" font-size="12" fill="${MUTED}">b</text>
    <path d="M300 102 H384" stroke="${GREEN}" stroke-width="1.8" marker-end="url(#rt-b)"/>
    <path d="M384 118 H300" stroke="${GREEN}" stroke-width="1.8" marker-end="url(#rt-b)"/>
    <text x="248" y="196" font-size="11.5" fill="${MUTED}">each arrow has a partner back</text>
  </g>

  <g>
    <text x="470" y="22" font-size="13" font-weight="700" fill="${INK}">transitive</text>
    <circle cx="502" cy="118" r="5" fill="${INK}"/><text x="497" y="144" font-size="12" fill="${MUTED}">a</text>
    <circle cx="566" cy="66" r="5" fill="${INK}"/><text x="561" y="92" font-size="12" fill="${MUTED}">b</text>
    <circle cx="630" cy="118" r="5" fill="${INK}"/><text x="625" y="144" font-size="12" fill="${MUTED}">c</text>
    <path d="M509 113 L559 72" stroke="${AMBER}" stroke-width="1.8" marker-end="url(#rt-c)"/>
    <path d="M574 72 L623 113" stroke="${AMBER}" stroke-width="1.8" marker-end="url(#rt-c)"/>
    <path d="M506 126 Q566 186 626 126" fill="none" stroke="${AMBER}" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#rt-c)"/>
    <text x="596" y="168" font-size="11" fill="${MUTED}">must exist</text>
    <text x="470" y="212" font-size="11.5" fill="${MUTED}">a R b and b R c force a R c</text>
  </g>
</svg>`
  },

  "function-test": {
    caption: "A function gives every input exactly one output. The mapping on the left passes — two inputs may share an output, that is allowed. The mapping on the right fails, because one input leaves twice.",
    svg: `
<svg viewBox="0 0 680 280" role="img" aria-labelledby="ft-t ft-d" xmlns="http://www.w3.org/2000/svg">
  <title id="ft-t">A mapping that is a function next to one that is not</title>
  <desc id="ft-d">Two sets A and B. On the left each of the three elements of A has one arrow, and two of them arrive at the same element of B, which is still a function. On the right one element of A has two arrows, so the mapping is only a relation.</desc>
  <defs>
    <marker id="ft-a" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${BLUE}"/></marker>
    <marker id="ft-b" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${AMBER}"/></marker>
  </defs>

  <g>
    <text x="30" y="26" font-size="13" font-weight="700" fill="${GREEN}">a function</text>
    <ellipse cx="92" cy="150" rx="40" ry="78" fill="#fff" stroke="${LINE}" stroke-width="2"/>
    <ellipse cx="252" cy="150" rx="40" ry="78" fill="#fff" stroke="${LINE}" stroke-width="2"/>
    <text x="88" y="64" font-size="12" font-weight="700" fill="${MUTED}">A</text>
    <text x="248" y="64" font-size="12" font-weight="700" fill="${MUTED}">B</text>
    <circle cx="80" cy="112" r="4" fill="${INK}"/><text x="62" y="107" font-size="11" fill="${MUTED}">1</text>
    <circle cx="80" cy="150" r="4" fill="${INK}"/><text x="62" y="145" font-size="11" fill="${MUTED}">2</text>
    <circle cx="80" cy="188" r="4" fill="${INK}"/><text x="62" y="183" font-size="11" fill="${MUTED}">3</text>
    <circle cx="240" cy="130" r="4" fill="${INK}"/><text x="256" y="134" font-size="11" fill="${MUTED}">x</text>
    <circle cx="240" cy="176" r="4" fill="${INK}"/><text x="256" y="180" font-size="11" fill="${MUTED}">y</text>
    <path d="M89 112 L231 128" stroke="${BLUE}" stroke-width="1.8" marker-end="url(#ft-a)"/>
    <path d="M89 150 L231 132" stroke="${BLUE}" stroke-width="1.8" marker-end="url(#ft-a)"/>
    <path d="M89 188 L231 178" stroke="${BLUE}" stroke-width="1.8" marker-end="url(#ft-a)"/>
    <text x="30" y="256" font-size="11.5" fill="${MUTED}">two inputs may share an output</text>
  </g>

  <g>
    <text x="392" y="26" font-size="13" font-weight="700" fill="${AMBER}">not a function</text>
    <ellipse cx="452" cy="150" rx="40" ry="78" fill="#fff" stroke="${LINE}" stroke-width="2"/>
    <ellipse cx="612" cy="150" rx="40" ry="78" fill="#fff" stroke="${LINE}" stroke-width="2"/>
    <text x="448" y="64" font-size="12" font-weight="700" fill="${MUTED}">A</text>
    <text x="608" y="64" font-size="12" font-weight="700" fill="${MUTED}">B</text>
    <circle cx="440" cy="150" r="4" fill="${INK}"/><text x="422" y="145" font-size="11" fill="${MUTED}">1</text>
    <circle cx="452" cy="196" r="4" fill="${INK}"/><text x="434" y="191" font-size="11" fill="${MUTED}">2</text>
    <circle cx="600" cy="130" r="4" fill="${INK}"/><text x="616" y="134" font-size="11" fill="${MUTED}">x</text>
    <circle cx="600" cy="176" r="4" fill="${INK}"/><text x="616" y="180" font-size="11" fill="${MUTED}">y</text>
    <path d="M449 146 L591 130" stroke="${AMBER}" stroke-width="1.8" marker-end="url(#ft-b)"/>
    <path d="M449 154 L591 172" stroke="${AMBER}" stroke-width="1.8" marker-end="url(#ft-b)"/>
    <text x="392" y="256" font-size="11.5" fill="${MUTED}">input 1 leaves twice: rejected</text>
  </g>
</svg>`
  },

  "special-graphs": {
    caption: "Six standard real functions. Learn the shape, the domain and the range together — an examiner can ask for any one of the three from the other two.",
    svg: `
<svg viewBox="0 0 680 400" role="img" aria-labelledby="sg-t sg-d" xmlns="http://www.w3.org/2000/svg">
  <title id="sg-t">Graphs of six standard functions</title>
  <desc id="sg-d">Panels showing the identity function as a straight line through the origin, the modulus function as a V, the greatest integer function as a staircase, the signum function as three constant pieces, the exponential curve rising steeply, and the logarithmic curve passing through one zero.</desc>
  <defs>
    <marker id="sg-ax" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${MUTED}"/></marker>
  </defs>
  <g stroke="${LINE}" stroke-width="1" fill="none">
    <rect x="20" y="20" width="200" height="150" rx="6"/>
    <rect x="240" y="20" width="200" height="150" rx="6"/>
    <rect x="460" y="20" width="200" height="150" rx="6"/>
    <rect x="20" y="210" width="200" height="150" rx="6"/>
    <rect x="240" y="210" width="200" height="150" rx="6"/>
    <rect x="460" y="210" width="200" height="150" rx="6"/>
  </g>

  <g>
    <text x="32" y="40" font-size="12" font-weight="700" fill="${INK}">f(x) = x</text>
    <path d="M40 150 H210" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M120 160 V40" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M56 144 L190 56" stroke="${BLUE}" stroke-width="2.2"/>
    <text x="32" y="164" font-size="10" fill="${MUTED}">domain R, range R</text>
  </g>

  <g>
    <text x="252" y="40" font-size="12" font-weight="700" fill="${INK}">f(x) = |x|</text>
    <path d="M256 150 H430" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M340 160 V40" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M270 60 L340 148 L410 60" fill="none" stroke="${BLUE}" stroke-width="2.2"/>
    <text x="252" y="164" font-size="10" fill="${MUTED}">range [0, ∞)</text>
  </g>

  <g>
    <text x="472" y="40" font-size="12" font-weight="700" fill="${INK}">f(x) = [x]</text>
    <path d="M472 150 H648" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M540 160 V40" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M480 148 H540 M540 128 H580 M580 108 H620 M620 88 H650" stroke="${BLUE}" stroke-width="2.2"/>
    <path d="M540 128 V116 M580 108 V96" stroke="${BLUE}" stroke-width="2.2" stroke-dasharray="0"/>
    <circle cx="540" cy="148" r="2.5" fill="${BLUE}"/><circle cx="540" cy="128" r="2.5" fill="#fff" stroke="${BLUE}"/>
    <text x="472" y="164" font-size="10" fill="${MUTED}">range Z, jumps at integers</text>
  </g>

  <g>
    <text x="32" y="230" font-size="12" font-weight="700" fill="${INK}">f(x) = sgn(x)</text>
    <path d="M36 300 H210" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M120 330 V236" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M60 320 H118 M122 240 H196" stroke="${BLUE}" stroke-width="2.2"/>
    <circle cx="120" cy="300" r="3" fill="${BLUE}"/>
    <circle cx="120" cy="320" r="3" fill="#fff" stroke="${BLUE}"/>
    <circle cx="120" cy="240" r="3" fill="#fff" stroke="${BLUE}"/>
    <text x="32" y="348" font-size="10" fill="${MUTED}">range {−1, 0, 1}</text>
  </g>

  <g>
    <text x="252" y="230" font-size="12" font-weight="700" fill="${INK}">f(x) = eˣ</text>
    <path d="M256 300 H430" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M300 330 V236" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M258 296 C300 294 320 284 340 262 C362 240 384 236 424 234" fill="none" stroke="${BLUE}" stroke-width="2.2"/>
    <text x="252" y="348" font-size="10" fill="${MUTED}">range (0, ∞), never 0</text>
  </g>

  <g>
    <text x="472" y="230" font-size="12" font-weight="700" fill="${INK}">f(x) = log x</text>
    <path d="M476 300 H648" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M520 330 V236" stroke="${MUTED}" stroke-width="1" marker-end="url(#sg-ax)"/>
    <path d="M490 330 C496 300 508 286 520 272 C540 250 570 244 644 242" fill="none" stroke="${BLUE}" stroke-width="2.2"/>
    <circle cx="520" cy="272" r="3" fill="${INK}"/>
    <text x="526" y="292" font-size="10" fill="${MUTED}">(1, 0)</text>
    <text x="472" y="348" font-size="10" fill="${MUTED}">domain (0, ∞), range R</text>
  </g>
</svg>`
  }
};
