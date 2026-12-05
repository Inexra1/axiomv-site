/* Original AxiomV diagrams for Physics 11 — Thermodynamics. */
const INK = "#152943", MUTED = "#5d6e82", BLUE = "#176fc1", AMBER = "#8a5a00", GREEN = "#0f7a5a", RED = "#b03a2e";

export const figures = {
  "pv-diagram": {
    caption: "PV diagram: isotherms (PV = constant) and adiabats (PV^γ = constant). An adiabat is steeper than an isotherm through the same point because γ = C_p/C_v > 1 — the gas cools as it expands adiabatically, so pressure falls faster.",
    svg: `
<svg viewBox="0 0 700 340" role="img" aria-labelledby="pv-t pv-d" xmlns="http://www.w3.org/2000/svg">
  <title id="pv-t">Isotherms and adiabats on a PV diagram</title>
  <desc id="pv-d">Pressure P (vertical axis) against volume V (horizontal axis). Two isotherms (blue, shallower) and two steeper adiabats (amber), showing that an adiabat drops more steeply than an isotherm during expansion.</desc>
  <line x1="70" y1="280" x2="620" y2="280" stroke="${INK}" stroke-width="1.4"/>
  <line x1="70" y1="280" x2="70" y2="50" stroke="${INK}" stroke-width="1.4"/>
  <text x="70" y="302" font-size="10" fill="${MUTED}" text-anchor="middle">volume V →</text>
  <text x="50" y="165" font-size="10" fill="${MUTED}" transform="rotate(-90 50 165)">pressure P →</text>
  <path d="M100 270 Q170 180 260 130 T420 90 T560 70" fill="none" stroke="${BLUE}" stroke-width="2.2"/>
  <path d="M110 260 Q180 150 280 95 T460 52" fill="none" stroke="${BLUE}" stroke-width="2.2"/>
  <text x="260" y="118" font-size="10" fill="${BLUE}" text-anchor="middle">isotherm (shallower)</text>
  <path d="M100 270 Q150 190 210 130 Q300 70 420 55" fill="none" stroke="${AMBER}" stroke-width="2.2"/>
  <path d="M120 250 Q170 150 240 90 Q340 48 470 40" fill="none" stroke="${AMBER}" stroke-width="2.2"/>
  <text x="240" y="78" font-size="10" fill="${AMBER}" text-anchor="middle">adiabat (steeper)</text>
  <text x="500" y="295" font-size="11" fill="${INK}" text-anchor="middle">PV = constant (isotherm)   PV^γ = constant (adiabat)</text>
</svg>`
  },

  "carnot-cycle": {
    caption: "Carnot cycle on a PV diagram: isothermal expansion at T₁ (absorbs Q₁), adiabatic expansion to T₂, isothermal compression at T₂ (rejects Q₂), adiabatic compression back to T₁. The enclosed area is the net work per cycle.",
    svg: `
<svg viewBox="0 0 700 340" role="img" aria-labelledby="cc-t cc-d" xmlns="http://www.w3.org/2000/svg">
  <title id="cc-t">Carnot cycle on a PV diagram</title>
  <desc id="cc-d">Closed loop: top curve is isothermal expansion at T₁ (amber), right curve adiabatic expansion cooling to T₂ (blue), bottom curve isothermal compression at T₂ (amber), left curve adiabatic compression heating back to T₁ (blue). Clockwise traversal gives positive net work — a heat engine.</desc>
  <line x1="90" y1="270" x2="590" y2="270" stroke="${INK}" stroke-width="1.4"/>
  <line x1="90" y1="270" x2="90" y2="50" stroke="${INK}" stroke-width="1.4"/>
  <text x="90" y="292" font-size="10" fill="${MUTED}" text-anchor="middle">volume V →</text>
  <text x="60" y="160" font-size="10" fill="${MUTED}" transform="rotate(-90 60 160)">pressure P →</text>
  <path d="M120 260 Q200 140 300 100 T460 80" fill="none" stroke="${AMBER}" stroke-width="2.4" marker-end="url(#cc-a)"/>
  <path d="M460 80 Q520 130 560 190 Q520 250 460 290" fill="none" stroke="${BLUE}" stroke-width="2.4" marker-end="url(#cc-b)"/>
  <path d="M460 290 Q380 220 300 190 T120 260" fill="none" stroke="${AMBER}" stroke-width="2.4" marker-end="url(#cc-c)"/>
  <path d="M120 260 Q80 200 90 130 Q110 70 170 100" fill="none" stroke="${BLUE}" stroke-width="2.4"/>
  <defs>
    <marker id="cc-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${AMBER}"/></marker>
    <marker id="cc-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
    <marker id="cc-c" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${AMBER}"/></marker>
  </defs>
  <text x="300" y="62" font-size="10" fill="${AMBER}" text-anchor="middle">isothermal expansion at T₁ (absorbs Q₁)</text>
  <text x="565" y="185" font-size="10" fill="${BLUE}" text-anchor="middle">adiabatic expansion → T₂</text>
  <text x="300" y="315" font-size="10" fill="${AMBER}" text-anchor="middle">isothermal compression at T₂ (rejects Q₂)</text>
  <text x="145" y="140" font-size="10" fill="${BLUE}" text-anchor="middle">adiabatic compression → T₁</text>
  <text x="340" y="285" font-size="11" fill="${INK}" text-anchor="middle">clockwise cycle = net work done by gas = enclosed area</text>
</svg>`
  },

  "first-law-flow": {
    caption: "First law of thermodynamics: heat Q supplied to a system splits into a change in internal energy ΔU and work W done by the system — ΔQ = ΔU + ΔW, energy in equals energy out plus stored change.",
    svg: `
<svg viewBox="0 0 700 300" role="img" aria-labelledby="fl-t fl-d" xmlns="http://www.w3.org/2000/svg">
  <title id="fl-t">First law energy flow</title>
  <desc id="fl-d">Heat Q flows into a system box; inside it splits into ΔU (stored, green) and W (work done by the system, blue, flowing out to the surroundings). The balance ΔQ = ΔU + ΔW is shown as an equation.</desc>
  <rect x="60" y="100" width="260" height="100" fill="#eef4fa" stroke="${INK}" stroke-width="1.6" rx="8"/>
  <text x="190" y="120" font-size="12" font-weight="700" fill="${INK}" text-anchor="middle">SYSTEM (gas)</text>
  <text x="190" y="145" font-size="10.5" fill="${MUTED}" text-anchor="middle">state: P, V, T → internal energy U</text>
  <path d="M20 150 L55 150" stroke="${AMBER}" stroke-width="2.6" marker-end="url(#fl-a)"/>
  <text x="38" y="130" font-size="11" fill="${AMBER}" text-anchor="middle">heat Q in</text>
  <path d="M320 150 L360 150" stroke="${BLUE}" stroke-width="2.6" marker-end="url(#fl-b)"/>
  <text x="340" y="130" font-size="11" fill="${BLUE}" text-anchor="middle">work W out</text>
  <rect x="380" y="100" width="260" height="100" fill="#f3f7fb" stroke="${MUTED}" stroke-width="1" rx="8"/>
  <text x="510" y="120" font-size="11" fill="${MUTED}" text-anchor="middle">surroundings</text>
  <path d="M190 215 L190 255" stroke="${GREEN}" stroke-width="2.6" marker-end="url(#fl-c)"/>
  <text x="215" y="238" font-size="11" fill="${GREEN}">stored: ΔU</text>
  <text x="190" y="280" font-size="13" font-weight="700" fill="${INK}" text-anchor="middle">ΔQ = ΔU + ΔW  —  heat in = stored + work out</text>
  <defs>
    <marker id="fl-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${AMBER}"/></marker>
    <marker id="fl-b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${BLUE}"/></marker>
    <marker id="fl-c" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="${GREEN}"/></marker>
  </defs>
</svg>`
  }
};
