/* Original derivations for Physics 11 — Thermodynamics. */
export const derivations = {
  "first-law": {
    title: "First law of thermodynamics",
    steps: [
      "Consider a system (a gas in a cylinder with a piston) that absorbs heat Q from its surroundings and does work W by expanding against the piston.",
      "Energy is conserved: the energy that enters as heat must either stay in the system or leave as work — it cannot vanish.",
      "The energy that stays raises the system's internal energy by ΔU (the random kinetic and potential energy of its molecules).",
      "So, balancing energy in and out:",
      "= ΔQ = ΔU + ΔW",
      "where ΔQ is heat absorbed by the system, ΔU is the increase in internal energy, and ΔW is work done by the system.",
      "Equivalently, ΔU = Q − W. Heat absorbed and work done by the system are positive; heat released and work done on the system are negative.",
    ],
    after: "This is the first law of thermodynamics — energy conservation applied to heat and work. It says energy can be transferred as heat or work, or stored as internal energy, but the total is always conserved.",
  },

  "isothermal-work": {
    title: "Work done in an isothermal expansion",
    steps: [
      "For an isothermal change the temperature T is constant, so for an ideal gas PV = nRT gives PV = constant — Boyle's law.",
      "When the gas expands by a small amount dV against pressure P, the work done is dW = P dV.",
      "Substitute P = nRT/V:",
      "= dW = (nRT/V) dV",
      "Integrate from V₁ to V₂ at constant T:",
      "= W = ∫_{V₁}^{V₂} (nRT/V) dV = nRT ∫_{V₁}^{V₂} dV/V",
      "= W = nRT [ln V]_{V₁}^{V₂} = nRT ln(V₂/V₁)",
      "Since T is constant, ΔU = 0 for an ideal gas, so by the first law the heat absorbed equals the work done: Q = W.",
    ],
    after: "Expansion (V₂ > V₁) gives positive work done by the gas; compression (V₂ < V₁) gives negative work — work is done on the gas. The logarithm means work grows slowly with the expansion ratio.",
  },

  "carnot-efficiency": {
    title: "Carnot engine efficiency",
    steps: [
      "A Carnot engine runs reversibly between a hot reservoir at T₁ and a cold reservoir at T₂, in four steps: isothermal expansion at T₁ (absorbs Q₁), adiabatic expansion (cools to T₂), isothermal compression at T₂ (rejects Q₂), adiabatic compression (heats back to T₁).",
      "Over the full cycle ΔU = 0, so by the first law the net work is W = Q₁ − Q₂, and the efficiency is η = W/Q₁ = 1 − Q₂/Q₁.",
      "For the two isothermal steps, the heats are proportional to the absolute temperatures (a result of the second law and the definition of thermodynamic temperature):",
      "= Q₂/Q₁ = T₂/T₁",
      "Substitute into the efficiency expression:",
      "= η = 1 − Q₂/Q₁ = 1 − T₂/T₁",
      "This is the Carnot efficiency — the maximum possible efficiency of any engine operating between T₁ and T₂.",
      "Since T₂ > 0, η < 1; η approaches 1 only as T₂ → 0 K (unattainable) or T₁ → ∞.",
    ],
    after: "No real engine can beat the Carnot efficiency because all real engines have irreversibilities (friction, finite-temperature heat transfer). The Carnot cycle is therefore the theoretical benchmark for every heat engine and refrigerator.",
  }
};
