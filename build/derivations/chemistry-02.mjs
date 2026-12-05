/* Original derivations for Chemistry 2 — Structure of Atom. */
export const derivations = {
  "bohr-energy-levels": {
    title: "Where the −13.6/n² eV energy levels come from",
    steps: [
      "Take a hydrogen atom with one electron of charge −e at distance r from a nucleus of charge +e. The electrostatic attraction supplies the centripetal force: mv²/r = e²/(4πε₀r²), so mv² = e²/(4πε₀r).",
      "The total energy is kinetic plus potential: E = ½mv² − e²/(4πε₀r). Substituting the first result gives E = −e²/(8πε₀r), which is negative for every finite r — the electron is bound.",
      "Bohr's quantisation condition restricts the allowed radii: mvr = nh/2π. Squaring it gives m²v²r² = n²h²/4π².",
      "Divide that by the force equation mv² = e²/(4πε₀r), rearranged as mv²r = e²/(4πε₀). The mass and velocity cancel, leaving mr = n²h²ε₀/(πe²), so r = n²h²ε₀/(πme²).",
      "Putting n = 1 and the constants in SI units gives r₁ = 5.29 × 10⁻¹¹ m, the Bohr radius. The radius grows as n², so the second orbit is four times as far out as the first.",
      "Substituting r back into E gives Eₙ = −me⁴/(8ε₀²h²n²). Every factor except n is a constant, and evaluating it gives −2.18 × 10⁻¹⁸ J per n², that is −13.6/n² eV.",
      "The energy difference between two levels therefore gives the photon energy for a transition: hν = 13.6(1/n₁² − 1/n₂²) eV. Converting frequency to wavelength reproduces the Rydberg formula with R = me⁴/(8ε₀²h³c)."
    ],
    after: "The derivation is a genuine success — it predicts the Rydberg constant from e, m, h and ε₀, none of which were fitted to the spectrum. It also predicts the failure: because the model assumes a definite orbit, it cannot survive the uncertainty principle, and it cannot describe helium, where the electron–electron repulsion is not in the equations."
  },

  "de-broglie-wavelength": {
    title: "Why λ = h/mv, and how to compute it for an accelerated electron",
    steps: [
      "Start from the photon relations E = hν and E = pc for light. Dividing the second by the first gives p = hν/c = h/λ, so λ = h/p.",
      "De Broglie's hypothesis is that the same relation holds for any particle with momentum p = mv, not only for photons. There is no derivation of the hypothesis itself — it is an assumption whose justification is that it predicts measurable diffraction.",
      "For an electron accelerated from rest through a potential difference V, the work done is eV and it becomes kinetic energy: eV = ½mv².",
      "Solve for the momentum. From ½mv² = eV, multiply by 2m: m²v² = 2meV, so p = √(2meV).",
      "Substitute into λ = h/p: λ = h/√(2meV). Every quantity on the right is known, so the wavelength of any accelerated electron can be predicted without measuring it.",
      "Putting in h = 6.626 × 10⁻³⁴ J s, m = 9.109 × 10⁻³¹ kg and e = 1.602 × 10⁻¹⁹ C gives λ = 1.227/√V nm. At 100 V this is 0.123 nm, comparable with atomic spacings, which is why electrons diffract from crystals.",
      "For a macroscopic object the same formula applies but the mass is enormous, so the wavelength is far too small to detect. A 0.1 kg ball at 1 m s⁻¹ has λ ≈ 7 × 10⁻³³ m."
    ],
    after: "The Davisson–Germer experiment in 1927 diffracted electrons from a nickel crystal and found exactly the predicted wavelength, which turned the hypothesis into evidence. The same relation later produced the electron microscope, whose resolution is set by the wavelength rather than by any optical limit."
  },

  "filling-order": {
    title: "Predicting a ground-state configuration with the (n + l) rule",
    steps: [
      "Count the electrons. For a neutral atom this is the atomic number Z; for an ion add or subtract electrons before you start.",
      "Compute n + l for every subshell that might be involved. For example 3d has 3 + 2 = 5 and 4s has 4 + 0 = 4.",
      "Fill in order of increasing n + l. Where two subshells tie, fill the one with the smaller n first — this is why 4s (4) precedes 3d (5), but 4p (5) comes after 3d (5).",
      "Fill each orbital with one electron before pairing any, and give the unpaired electrons parallel spins — Hund's rule. This is what makes chromium 3d⁵ 4s¹ rather than 3d⁴ 4s².",
      "Cap every orbital at two electrons of opposite spin — the Pauli principle. A subshell therefore holds 2, 6, 10 or 14 electrons for l = 0, 1, 2, 3.",
      "Check the total against Z. If it does not match, an orbital has been over- or under-filled, which is the commonest slip with the transition metals.",
      "Apply the known exceptions rather than deriving them: chromium 3d⁵ 4s¹ and copper 3d¹⁰ 4s¹ gain stability from half-filled or filled d subshells."
    ],
    after: "The rule is a good predictor, not a law. There are several anomalies among the heavier elements, and the underlying reason is always a small change in the balance of electron–electron repulsion and exchange energy. If an exam question asks for a configuration, use the rule and then check the mass number or ion charge."
  }
};
