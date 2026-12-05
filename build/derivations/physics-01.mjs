/* Original derivations for Physics 1 — Units and Measurements.
 * The two results a Class 11 student is actually asked to reproduce: the
 * combination-of-errors formula and the period of a simple pendulum by
 * dimensional analysis. */
export const derivations = {
  "error-combination": {
    title: "ΔZ/Z = ΔA/A + ΔB/B for a quotient, and why absolute errors add in a sum",
    steps: [
      "Take Z = A/B and let A change to A + ΔA while B is held fixed. Differentiate: dZ = dA/B.",
      "Now let B change to B − ΔB while A is held fixed: dZ = −A dB/B².",
      "Add the two effects and use the fact that errors may go either way, so worst-case magnitudes add rather than cancel: |ΔZ| = |ΔA|/B + A|ΔB|/B².",
      "Divide by Z = A/B: |ΔZ|/Z = |ΔA|/A + |ΔB|/B.",
      "For a sum Z = A + B the same argument gives |ΔZ| = |ΔA| + |ΔB| directly, with no division by Z, because a change in either term passes straight through.",
    ],
    after: "The practical rule: for a product or quotient the fractional errors add, and for a sum or difference the absolute errors add. Powers follow from repeated multiplication, which is why ΔZ/Z = nΔA/A for Z = Aⁿ.",
  },
  "pendulum-dimensions": {
    title: "T ∝ √(L/g) from dimensions alone",
    steps: [
      "Assume the period depends only on length L and gravitational acceleration g, so T = k L^a g^b with k dimensionless.",
      "Write the dimensions: [T] = [L]^a ([L][T]⁻²)^b = [L]^(a+b) [T]^(−2b).",
      "Match powers of time: 1 = −2b, so b = −½.",
      "Match powers of length: 0 = a + b, so a = ½.",
      "Therefore T = k √(L/g), and dimensional analysis cannot fix k.",
    ],
    after: "The exact result from simple harmonic motion is T = 2π√(L/g), so k = 2π — a dimensionless number that dimensions can never supply. This is the honest limit of the method, and it is why the formula is quoted with the caveat.",
  },
};
