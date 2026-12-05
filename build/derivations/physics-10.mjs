/* Original derivations for Physics 10 — Thermal Properties of Matter. */
export const derivations = {
  "linear-expansion": {
    title: "Linear thermal expansion of a solid",
    steps: [
      "When a solid rod of original length L₀ is heated through a temperature rise ΔT, its atoms vibrate more strongly and settle slightly further apart on average, so the rod lengthens.",
      "For small temperature changes the fractional increase in length is proportional to the temperature rise: ΔL/L₀ ∝ ΔT.",
      "The constant of proportionality is the coefficient of linear expansion α:",
      "= ΔL/L₀ = αΔT, so ΔL = αL₀ΔT and the new length is L = L₀(1 + αΔT).",
      "α has units K⁻¹ and is small for most solids: steel ≈ 1.2 × 10⁻⁵ K⁻¹, copper ≈ 1.7 × 10⁻⁵ K⁻¹, invar ≈ 1 × 10⁻⁶ K⁻¹.",
      "A 1 m steel rail heated by 30 K expands by ΔL = 1.2 × 10⁻⁵ × 30 ≈ 3.6 × 10⁻⁴ m = 0.36 mm — small, but enough to buckle rails if expansion gaps are not provided.",
      "The same idea applies to area (≈ 2αΔT) and volume (≈ 3αΔT) expansion, since each linear dimension expands by αΔT."
    ],
    after: "Because expansion is proportional to the original length, long structures are the most vulnerable — which is why bridges, pipelines and railway lines have expansion joints, and why a pendulum clock runs slow in summer (its rod lengthens, so the period increases)."
  },

  "thermal-conduction": {
    title: "Rate of heat flow by conduction",
    steps: [
      "Consider a slab of material of cross-sectional area A and thickness d, with its two faces held at temperatures θ₁ (hot) and θ₂ (cold). In the steady state, heat flows from the hot face to the cold face at a constant rate.",
      "Experiments show the rate of heat flow H = dQ/dt is proportional to the area A and to the temperature difference (θ₁ − θ₂), and inversely proportional to the thickness d:",
      "= H = dQ/dt = kA(θ₁ − θ₂)/d",
      "The constant k is the **thermal conductivity** of the material, with units W m⁻¹ K⁻¹. Large k means a good conductor (copper ≈ 400, air ≈ 0.024, wood ≈ 0.1).",
      "Equivalently, the temperature gradient (θ₁ − θ₂)/d drives the heat flow, just as a potential difference drives current — this is the conduction analogue of Ohm's law, with thermal resistance R = d/(kA).",
      "A 1 mm glass window (k ≈ 1) loses heat far faster than a 10 cm wood wall (k ≈ 0.1), which is why double glazing traps a thin air layer (k ≈ 0.024) between two panes."
    ],
    after: "Conduction needs a material medium and molecular contact — it cannot happen across a vacuum. That is why a thermos flask uses a vacuum gap to suppress conduction (and convection) between its walls."
  },

  "wien-stefan": {
    title: "Wien's displacement law and Stefan's law",
    steps: [
      "A blackbody is an ideal body that absorbs all radiation incident on it and, at temperature T, emits a characteristic spectrum depending only on T.",
      "The spectral intensity rises to a peak at wavelength λ_max and then falls. Experiments show the peak shifts to shorter wavelengths as T rises:",
      "= λ_max T = b",
      "where b ≈ 2.9 × 10⁻³ m K is Wien's constant. This is Wien's displacement law — a hotter body looks bluer (the Sun's peak is in the visible; a cooler star peaks in the infrared).",
      "The total power radiated per unit area grows much faster than linearly with temperature:",
      "= P = σT⁴",
      "where σ ≈ 5.67 × 10⁻⁸ W m⁻² K⁻⁴ is Stefan's constant — Stefan's law (or Stefan–Boltzmann law).",
      "Doubling the temperature increases the radiated power by 2⁴ = 16 times, which is why small temperature changes matter enormously for radiative cooling and for stars."
    ],
    after: "Real bodies are not perfect blackbodies, so Stefan's law is written P = eσT⁴ with emissivity e < 1. A good absorber is also a good emitter at the same temperature — a blackened radiator works better than a shiny one."
  }
};
