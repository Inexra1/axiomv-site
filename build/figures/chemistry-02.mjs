/* Original AxiomV diagrams for Chemistry 2 — Structure of Atom. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", LINE = "#dce6f1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "bohr-levels": {
    caption: "Hydrogen's energy levels crowd together as n rises, and the gaps set the spectral series. The Balmer transitions are the only ones that land in the visible range.",
    svg: `
<svg viewBox="0 0 660 400" role="img" aria-labelledby="bl-t bl-d" xmlns="http://www.w3.org/2000/svg">
  <title id="bl-t">Hydrogen energy levels with the Lyman, Balmer and Paschen series</title>
  <desc id="bl-d">Vertical energy ladder for hydrogen from n equals one to n equals infinity at zero energy. Downward arrows from higher levels to n equals one are marked Lyman and lie in the ultraviolet region; arrows to n equals two are marked Balmer and one of them, from n equals three, is visible red; arrows to n equals three are marked Paschen and lie in the infrared.</desc>
  <defs>
    <marker id="bl-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
    <marker id="bl-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${GREEN}"/></marker>
    <marker id="bl-c" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${AMBER}"/></marker>
  </defs>

  <line x1="70" y1="30" x2="470" y2="30" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="476" y="34" font-size="11.5" fill="${MUTED}">n = ∞, E = 0</text>
  <line x1="70" y1="70" x2="470" y2="70" stroke="${LINE}" stroke-width="2"/>
  <text x="476" y="74" font-size="11.5" fill="${MUTED}">n = 4, −0.85 eV</text>
  <line x1="70" y1="105" x2="470" y2="105" stroke="${LINE}" stroke-width="2"/>
  <text x="476" y="109" font-size="11.5" fill="${MUTED}">n = 3, −1.51 eV</text>
  <line x1="70" y1="170" x2="470" y2="170" stroke="${INK}" stroke-width="2.4"/>
  <text x="476" y="174" font-size="11.5" fill="${INK}" font-weight="700">n = 2, −3.40 eV</text>
  <line x1="70" y1="330" x2="470" y2="330" stroke="${INK}" stroke-width="2.4"/>
  <text x="476" y="334" font-size="11.5" fill="${INK}" font-weight="700">n = 1, −13.6 eV</text>

  <path d="M110 66 L110 326" stroke="${BLUE}" stroke-width="1.6" marker-end="url(#bl-a)"/>
  <path d="M150 101 L150 326" stroke="${BLUE}" stroke-width="1.6" marker-end="url(#bl-a)"/>
  <path d="M190 166 L190 326" stroke="${BLUE}" stroke-width="1.6" marker-end="url(#bl-a)"/>
  <text x="96" y="356" font-size="11.5" font-weight="700" fill="${BLUE}">Lyman (UV)</text>

  <path d="M250 101 L250 166" stroke="${GREEN}" stroke-width="1.6" marker-end="url(#bl-b)"/>
  <path d="M290 66 L290 166" stroke="${GREEN}" stroke-width="1.6" marker-end="url(#bl-b)"/>
  <text x="236" y="200" font-size="11.5" font-weight="700" fill="${GREEN}">Balmer (visible)</text>
  <text x="236" y="216" font-size="10.5" fill="${MUTED}">3 → 2 is the red 656 nm line</text>

  <path d="M400 66 L400 105" stroke="${AMBER}" stroke-width="1.6" marker-end="url(#bl-c)"/>
  <text x="356" y="130" font-size="11.5" font-weight="700" fill="${AMBER}">Paschen (IR)</text>

  <line x1="70" y1="30" x2="70" y2="330" stroke="${LINE}" stroke-width="1"/>
  <text x="24" y="200" font-size="11.5" fill="${MUTED}" transform="rotate(-90 24 200)">energy</text>
</svg>`
  },

  "orbital-shapes": {
    caption: "An s orbital is a sphere; the three p orbitals are dumb-bells along x, y and z. Colour marks the sign of the wave function, not a charge.",
    svg: `
<svg viewBox="0 0 680 260" role="img" aria-labelledby="os-t os-d" xmlns="http://www.w3.org/2000/svg">
  <title id="os-t">Shapes of the s and p orbitals</title>
  <desc id="os-d">On the left a sphere labelled 1s. On the right three dumb-bell shapes labelled p x, p y and p z, each with two lobes of opposite shading lying along one axis.</desc>
  <g>
    <circle cx="110" cy="130" r="58" fill="#e8f2fb" stroke="${BLUE}" stroke-width="1.6"/>
    <circle cx="110" cy="130" r="4" fill="${INK}"/>
    <text x="96" y="216" font-size="12" font-weight="700" fill="${INK}">1s</text>
    <text x="60" y="236" font-size="11" fill="${MUTED}">spherical, holds 2 e⁻</text>
  </g>

  <g>
    <ellipse cx="270" cy="130" rx="22" ry="46" fill="#e8f2fb" stroke="${BLUE}" stroke-width="1.4"/>
    <ellipse cx="314" cy="130" rx="22" ry="46" fill="#fdf3e3" stroke="${AMBER}" stroke-width="1.4"/>
    <line x1="240" y1="130" x2="344" y2="130" stroke="${MUTED}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="282" y="196" font-size="12" font-weight="700" fill="${INK}">pₓ</text>
  </g>

  <g>
    <ellipse cx="440" cy="92" rx="22" ry="46" fill="#e8f2fb" stroke="${BLUE}" stroke-width="1.4"/>
    <ellipse cx="440" cy="168" rx="22" ry="46" fill="#fdf3e3" stroke="${AMBER}" stroke-width="1.4"/>
    <line x1="440" y1="36" x2="440" y2="224" stroke="${MUTED}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="466" y="134" font-size="12" font-weight="700" fill="${INK}">p_y</text>
  </g>

  <g>
    <ellipse cx="590" cy="130" rx="42" ry="20" fill="#e8f2fb" stroke="${BLUE}" stroke-width="1.4" transform="rotate(-30 590 130)"/>
    <ellipse cx="614" cy="100" rx="42" ry="20" fill="#fdf3e3" stroke="${AMBER}" stroke-width="1.4" transform="rotate(-30 614 100)"/>
    <text x="556" y="196" font-size="12" font-weight="700" fill="${INK}">p_z</text>
    <text x="540" y="216" font-size="11" fill="${MUTED}">three p orbitals, six e⁻ in all</text>
  </g>
</svg>`
  },

  "photoelectric": {
    caption: "The photoelectric graph. Below the threshold frequency nothing happens; above it the maximum kinetic energy rises linearly, and the slope is h/e for every metal.",
    svg: `
<svg viewBox="0 0 560 360" role="img" aria-labelledby="pe-t pe-d" xmlns="http://www.w3.org/2000/svg">
  <title id="pe-t">Stopping potential against frequency for two metals</title>
  <desc id="pe-d">A graph with frequency on the horizontal axis and stopping potential on the vertical axis, showing two parallel straight lines with different threshold frequencies. The slope of both is Planck's constant divided by the electronic charge.</desc>
  <line x1="70" y1="300" x2="500" y2="300" stroke="${MUTED}" stroke-width="1.2" marker-end="url(#pe-a)"/>
  <line x1="70" y1="300" x2="70" y2="50" stroke="${MUTED}" stroke-width="1.2" marker-end="url(#pe-a)"/>
  <defs>
    <marker id="pe-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${MUTED}"/></marker>
  </defs>
  <text x="470" y="324" font-size="11.5" fill="${MUTED}">frequency ν</text>
  <text x="26" y="56" font-size="11.5" fill="${MUTED}">V₀</text>

  <path d="M170 300 L470 90" stroke="${BLUE}" stroke-width="2"/>
  <path d="M270 300 L500 138" stroke="${AMBER}" stroke-width="2"/>
  <circle cx="170" cy="300" r="3.5" fill="${BLUE}"/>
  <circle cx="270" cy="300" r="3.5" fill="${AMBER}"/>
  <text x="150" y="322" font-size="11" fill="${BLUE}">ν₀ (metal A)</text>
  <text x="256" y="342" font-size="11" fill="${AMBER}">ν₀ (metal B)</text>
  <text x="330" y="150" font-size="11.5" fill="${BLUE}">slope = h/e</text>
  <text x="96" y="252" font-size="11" fill="${MUTED}">below ν₀: no emission</text>
  <line x1="70" y1="300" x2="168" y2="300" stroke="${MUTED}" stroke-width="3" stroke-dasharray="2 3"/>
</svg>`
  }
};
