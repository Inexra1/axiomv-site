/* Original derivations for Physics 8 — Mechanical Properties of Solids. */
export const derivations = {
  "youngs-modulus": {
    title: "Young's modulus of a stretched wire",
    steps: [
      "A wire of original length L and cross-sectional area A is loaded with a force F, producing an extension ΔL. The tensile stress is F/A and the tensile strain is ΔL/L.",
      "Within the proportional limit, Hooke's law says stress is proportional to strain. The constant of proportionality is Young's modulus:",
      "= Y = stress / strain = (F/A) / (ΔL/L) = FL / (A ΔL)",
      "Y has units of pressure, N m⁻² (pascal), because strain is dimensionless. A large Y means a stiff material that stretches little under load — steel (~2 × 10¹¹ Pa) against rubber (~10⁶–10⁷ Pa).",
      "The extension under a given load is ΔL = FL/(AY), so a longer or thinner wire stretches more, and a larger Y reduces the extension.",
      "This is the most used elastic modulus in the Board paper: numerical problems give F, L, A and ΔL (or Y) and ask for the missing one."
    ],
    after: "Elastomers like rubber do not obey Hooke's law over a wide range, so Young's modulus is only quoted for the initial linear part, if at all. The syllabus treats Hooke's law as holding within the proportional limit only."
  },

  "elastic-energy-density": {
    title: "Elastic energy stored in a deformed body",
    steps: [
      "When a wire is stretched by a force F through an extension ΔL, the work done is stored as elastic potential energy. Since the force rises from 0 to F as the extension grows from 0 to ΔL (Hooke's law), the average force is F/2.",
      "The work done is therefore W = average force × extension = ½F ΔL.",
      "Divide by the volume V = AL of the wire to get the energy per unit volume:",
      "= energy density = ½ (F/A) (ΔL/L) = ½ × stress × strain",
      "Since stress = Y × strain, this can also be written ½ Y (strain)² = stress² / 2Y.",
      "The same ½ × stress × strain form applies to any elastic deformation — shear, compression — so it is the general expression for elastic energy density."
    ],
    after: "This is the solid-mechanics analogue of ½kx² for a spring: energy is stored in the deformed configuration and recovered when the load is removed, as long as the elastic limit is not exceeded. Beyond it, some work becomes permanent deformation and heat."
  },

  "bulk-modulus": {
    title: "Bulk modulus and compressibility",
    steps: [
      "When a body is subjected to a uniform pressure p from all sides, its volume changes from V to V + ΔV (ΔV negative). The volumetric strain is ΔV/V.",
      "The bulk modulus is defined as B = −p / (ΔV/V). The minus sign makes B positive because pressure (positive) produces a volume decrease (negative).",
      "Compressibility is the reciprocal, k = 1/B = −(1/V)(ΔV/p) — how easily a substance's volume changes under pressure.",
      "Solids have the largest bulk modulus, liquids less, and gases the least: steel B ≈ 1.6 × 10¹¹ Pa, water B ≈ 2.2 × 10⁹ Pa, air at atmospheric pressure B ≈ 1 × 10⁵ Pa. This is why gases are easily compressed and liquids nearly incompressible.",
      "For an isotropic material the three moduli are related, approximately Y = 9BG/(3B + G), where G is the shear modulus — so knowing any two fixes the third."
    ],
    after: "Bulk modulus explains why deep-sea divers and submarines must withstand enormous pressure: water's bulk modulus is large, so even great pressure produces only a small volume change, but the pressure itself still acts on every surface. Poisson's ratio — the ratio of lateral to longitudinal strain — completes the description of how a stretched body thins sideways."
  }
};
