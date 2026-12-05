/* Original derivations for Chemistry 1 — Some Basic Concepts of Chemistry. */
export const derivations = {
  "empirical-to-molecular": {
    title: "From percentage composition to an empirical and then a molecular formula",
    steps: [
      "Assume exactly 100 g of the compound, so each percentage becomes a mass in grams. This turns a ratio problem into a mass problem with no loss of generality.",
      "Divide each mass by the atomic mass of that element to obtain the number of moles of each element.",
      "Divide every mole value by the smallest of them. This gives the simplest whole-number ratio, which is the empirical formula's subscripts.",
      "If a quotient is not close to a whole number, multiply every quotient by the same small integer (2, 3 or 4) until they are — the ratio, not the absolute numbers, defines the formula.",
      "Find the empirical formula mass by adding the atomic masses in that ratio.",
      "Divide the given molar mass by the empirical formula mass. The result n tells you how many empirical units are in one molecule, and the molecular formula is (empirical formula)ⁿ.",
    ],
    after: "An empirical formula alone does not identify a compound: glucose and formaldehyde share the empirical formula CH₂O but have different molecular formulas. The molecular formula needs the molar mass as well.",
  },
  "limiting-reagent": {
    title: "Identifying the limiting reagent and calculating the yield",
    steps: [
      "Write the balanced equation first. Without whole-number coefficients, no mole ratio is defined and any comparison of amounts is meaningless.",
      "Convert every reactant's given amount — mass, gas volume or solution volume times concentration — into moles.",
      "Divide each reactant's moles by its coefficient in the balanced equation. This gives the number of 'reaction sets' that reactant could support.",
      "The smallest of these quotients identifies the limiting reagent; the others are in excess. Comparing raw moles without dividing by the coefficients is the standard error.",
      "Use the limiting reagent's moles, with the mole ratio from the equation, to calculate the moles of product.",
      "Convert those product moles to whatever the question asks for: mass (× molar mass), gas volume at STP (× 22.4 L), or concentration (÷ solution volume).",
    ],
    after: "The theoretical yield is the maximum obtainable from the limiting reagent. The actual yield is smaller because of side reactions and losses, and percentage yield = actual ÷ theoretical × 100. Quoting a yield above 100% means the product was not dry or not pure.",
  },
};
