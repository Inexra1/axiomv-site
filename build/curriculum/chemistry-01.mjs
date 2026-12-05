export const chapter = {
  id: "chemistry-01",
  subject: "chemistry",
  title: "Some Basic Concepts of Chemistry",
  intro:
    "Chemistry studies matter and the changes it undergoes, but it does so with a unit of measurement that does not exist in everyday life: the mole. " +
    "You cannot count atoms one at a time, and you cannot weigh a single molecule; the mole is the bridge that lets you do both, and almost every calculation in this chapter is a crossing of that bridge. " +
    "This chapter builds the vocabulary — matter, mixtures, significant figures, concentration — and then the arithmetic that the next eight chapters assume you already have.",
  why:
    "Every later chapter is a calculation built on this one. Stoichiometry decides how much product a reaction gives; the mole ratio decides which reactant runs out first; concentration decides how fast a reaction proceeds. " +
    "The most common reason a student loses marks in Class 12 equilibrium is not the equilibrium theory but an inability to convert grams to moles reliably. " +
    "Getting this chapter exact buys you the whole course.",
  prereq: [
    "The structure of the atom at Class 9 level: protons, neutrons, electrons, and the idea of atomic number.",
    "Reading a chemical formula, including subscripts and brackets such as Ca(OH)₂.",
    "Percentage arithmetic and simple ratio reduction.",
    "The idea that a chemical equation must be balanced — atoms are neither created nor destroyed.",
    "Working with powers of ten and significant figures."
  ],
  objectives: [
    "Classify matter as elements, compounds or mixtures, and distinguish homogeneous from heterogeneous mixtures.",
    "State and use the laws of chemical combination, and explain how Dalton's atomic theory accounts for them.",
    "Convert among mass, moles and number of particles using molar mass and Avogadro's number.",
    "Use the molar volume of a gas at STP to relate gas volume to moles.",
    "Calculate percentage composition and derive empirical and molecular formulae.",
    "Balance chemical equations and carry out stoichiometric calculations for mass, volume and concentration.",
    "Identify the limiting reagent and calculate theoretical yields and percentage yields.",
    "Express concentration in molarity, molality and mole fraction, and convert between them.",
    "Apply significant-figure rules to the results of chemical calculations."
  ],
  syllabusNote:
    "The CBSE 2026-27 syllabus for Unit 1 lists: general introduction to chemistry; importance and scope of chemistry; nature of matter; laws of chemical combination; atomic and molecular masses; mole concept and molar mass; Avogadro's number; percentage composition; empirical and molecular formulae; stoichiometry and calculations based on stoichiometry. " +
    "Some older editions of the NCERT textbook also discuss Dalton's atomic theory in detail and specific purity-percentage problems; the current syllabus mentions the laws of chemical combination explicitly but not Dalton's postulates by name. Dalton's theory is included here because the laws are unintelligible without it, and it is labelled as supporting rather than as a separately examinable item.",
  readMinutes: 38,

  sections: [
    {
      id: "matter",
      topic: "Nature of matter, elements, compounds and mixtures",
      title: "The nature of matter",
      body: `
Chemistry is the study of matter, its composition, its properties and the changes it undergoes. Almost every word in that sentence needs defining before it can be used.

## Pure substances
A **pure substance** has a fixed composition and fixed properties, and cannot be separated into simpler substances by physical means.

- An **element** is a pure substance made of only one kind of atom: iron, helium, oxygen. It cannot be broken down chemically either. There are about 118 known elements, and an element is written with a single symbol.
- A **compound** is a pure substance made of two or more elements chemically combined in a fixed ratio. Water is H₂O — always two hydrogen atoms for every oxygen atom, wherever it came from. The fixed ratio is the definitional point: a compound is not a mixture even when it looks like one.

## Mixtures
A **mixture** contains two or more substances that are not chemically combined, in any proportion, and each keeps its own properties.

- A **homogeneous mixture** has the same composition throughout: salt solution, air, brass. The components are indistinguishable by eye.
- A **heterogeneous mixture** does not: sand and iron filings, oil and water, granola. Different samples look different.

> The test question "is it a compound or a mixture?" usually hangs on one word: fixed ratio. Water from a pond and water from a laboratory are both H₂O; that is a compound. Salt water from the sea and salt water you make yourself differ in strength, so that is a mixture.

## Separation methods are diagnostic
Because a compound's components are chemically bound and a mixture's are not, the methods differ:

| What you are separating | Method | Why it works |
| Mixture of solid and liquid | Filtration | The solid does not dissolve; physical size separates it |
| Mixture of two liquids with different boiling points | Fractional distillation | Different boiling points, no chemical bond to break |
| Salt dissolved in water | Evaporation or crystallisation | The water is removed physically; the salt is unchanged |
| Coloured components in ink | Chromatography | Different affinities for the stationary and mobile phases |

A compound cannot be separated by any of these; it requires a **chemical** change, and the products are different substances.

## Physical and chemical changes
A **physical change** alters the form or state but not the identity: ice melting, salt dissolving, glass breaking. It is usually reversible by a physical method. A **chemical change** produces new substances with new properties: iron rusting, wood burning, milk souring. It is generally hard to reverse, often accompanied by heat, light, gas or colour change.

The classification is not about effort but about identity. Melting 100 g of ice gives 100 g of water — the same substance in a different state.
`,
    },
    {
      id: "laws",
      topic: "Laws of chemical combination and Dalton's atomic theory",
      title: "The laws of chemical combination",
      body: `
Chemistry became quantitative in the eighteenth century, when careful weighing showed that reactions obey strict rules. Five laws follow; the first three are the ones the syllabus expects you to use.

## Law of conservation of mass (Lavoisier)
Matter is neither created nor destroyed in a chemical reaction: the total mass of the products equals the total mass of the reactants in a closed system.

= mass of reactants = mass of products

This is precisely why an equation must be balanced. Writing H₂ + O₂ → H₂O is not merely untidy; it claims that two oxygen atoms became one.

## Law of definite proportions (Proust)
A given compound always contains the same elements in the same proportion by mass, regardless of where it came from or how it was prepared. Water is 11.19% hydrogen and 88.81% oxygen by mass, always.

## Law of multiple proportions (Dalton)
If two elements combine to form more than one compound, the masses of one element that combine with a fixed mass of the other are in a small whole-number ratio. Carbon forms CO and CO₂: with 12 g of carbon, the oxygen masses are 16 g and 32 g, a ratio of 1 : 2.

## Law of reciprocal proportions (Richter)
If two elements combine separately with a fixed mass of a third element, the ratio in which they do so is the same as, or a simple multiple of, the ratio in which they combine with each other. It is useful mainly for historical completeness.

## Gay-Lussac's law of gaseous volumes
When gases react, the volumes consumed and produced, measured at the same temperature and pressure, are in a simple whole-number ratio. Two volumes of hydrogen with one volume of oxygen give two volumes of water vapour.

## Dalton's atomic theory
Dalton explained all of this by proposing that matter is made of indivisible atoms.

1. All matter is made of atoms, which are indivisible and cannot be created or destroyed in a chemical reaction.
2. Atoms of the same element are identical in mass and properties; atoms of different elements differ.
3. Compounds form when atoms of different elements combine in small whole-number ratios.
4. A chemical reaction is a rearrangement of atoms, not a creation or destruction of them.

Every one of the laws above now follows from postulate 4 plus postulate 3: conservation of mass is atom conservation, definite proportions is the fixed ratio, and multiple proportions is the small whole-number ratio. That is the sense in which a good theory earns its place — it turns four separate observations into one statement.

> Dalton's theory has since been modified: atoms are divisible into subatomic particles, and isotopes mean atoms of the same element are **not** all identical in mass. The theory is retained because it is the model that makes the laws of chemical combination intelligible at this level, not because it is literally true.

## Atomic and molecular masses
The modern basis for atomic mass is the carbon-12 scale: one atom of ¹²C has a mass of exactly 12 atomic mass units (u). One u is one-twelfth of the mass of a carbon-12 atom, about 1.66 × 10⁻²⁴ g.

The **average atomic mass** accounts for isotopes, weighted by abundance:

= average atomic mass = Σ (isotope mass × fractional abundance)

Chlorine is 75.8% ³⁵Cl and 24.2% ³⁷Cl, giving 0.758(35) + 0.242(37) = 35.5 u — which is why the periodic table shows 35.5, not 35 or 37.

The **molecular mass** of a substance is the sum of the atomic masses in its formula: H₂O is 2(1.008) + 16.00 = 18.02 u.
`,
    },
    {
      id: "mole",
      topic: "The mole, molar mass and Avogadro's number",
      title: "The mole: counting by weighing",
      body: `
{{figure:mole-bridge}}
A single carbon atom has a mass of about 2 × 10⁻²³ g. You cannot weigh that, and you cannot count atoms individually. So chemists do what a shopkeeper does with rice: they count by weighing a fixed number of units rather than the units themselves.

## The definition
One **mole** is the amount of substance that contains exactly 6.022 140 76 × 10²³ elementary entities — atoms, molecules, ions or formula units, as appropriate. This number is **Avogadro's constant**, N_A.

= 1 mol = 6.022 × 10²³ entities

The choice of number is not arbitrary: it is the number of atoms in exactly 12 g of carbon-12. That makes the molar mass in grams numerically equal to the atomic or molecular mass in u — the single convenience on which all mole arithmetic rests.

## Molar mass
The **molar mass** M is the mass of one mole of a substance, in g mol⁻¹. Numerically it equals the molecular mass in u.

- M(H₂O) = 18.02 g mol⁻¹
- M(NaCl) = 23.0 + 35.5 = 58.5 g mol⁻¹
- M(H₂SO₄) = 2(1.008) + 32.06 + 4(16.00) = 98.08 g mol⁻¹

## The three conversions
Everything in this chapter is one of these three, or a chain of them.

= n = m / M          (moles from mass)
= N = n × N_A        (particles from moles)
= V = n × 22.4 L     (gas volume at STP, from moles)

The third needs its condition stated: 22.4 L is the molar volume of an ideal gas at STP, meaning 273.15 K and 1 bar (or 1 atm in older texts — the value 22.7 L is used with 1 bar; AxiomV uses 22.4 L with 1 atm and says so whenever it matters).

> How many molecules are in 9.0 g of water? n = 9.0/18.02 = 0.4994 mol. N = 0.4994 × 6.022 × 10²³ = 3.01 × 10²³ molecules. How many atoms? Each molecule has three, so 9.02 × 10²³ atoms. The last step is the one most often forgotten.

## Why the mole matters beyond arithmetic
A balanced equation's coefficients are **mole ratios**, not mass ratios. 2H₂ + O₂ → 2H₂O means two moles of hydrogen react with one mole of oxygen. Since 2 mol of H₂ has a mass of 4 g and 1 mol of O₂ has a mass of 32 g, the reacting masses are 4 g : 32 g, which is 1 : 8 — nothing like the 2 : 1 of the coefficients. Converting to moles is what makes the equation usable.
`,
    },
    {
      id: "formulae",
      topic: "Percentage composition, empirical and molecular formulae",
      title: "Percentage composition and formulae",
      body: `
## Percentage composition
The mass percentage of an element in a compound is its total mass contribution divided by the molar mass:

= % of element = (atoms of that element × its atomic mass) / molar mass × 100

For H₂O: hydrogen is 2(1.008)/18.02 × 100 = 11.19%; oxygen is 16.00/18.02 × 100 = 88.81%. The two add to 100%, which is the check you should always run.

## Empirical formula
The **empirical formula** gives the simplest whole-number ratio of atoms in a compound. The **molecular formula** gives the actual number of each kind of atom in one molecule. They may be identical (H₂O) or different (CH₂O versus C₆H₁₂O₆).

{{deriv:empirical-to-molecular}}

> A compound contains 40.0% carbon, 6.7% hydrogen and 53.3% oxygen by mass, and its molar mass is 180 g mol⁻¹. In 100 g: 40.0 g C = 3.33 mol, 6.7 g H = 6.65 mol, 53.3 g O = 3.33 mol. Dividing by 3.33 gives 1 : 2 : 1, so the empirical formula is CH₂O with mass 30.03. Then n = 180/30.03 = 6, and the molecular formula is C₆H₁₂O₆ — glucose.

## Practical points that decide marks
- Always use **atomic masses to the precision given in the question**, not to your memory.
- Keep the ratios as decimals until the last step; rounding 3.33 to 3 early changes the answer.
- If the quotients come out as 1 : 1.5 : 2, multiply by 2 to get 2 : 3 : 4. Never write a formula with fractional subscripts.
- State the empirical formula and the molecular formula separately. Writing "CH₂O" when C₆H₁₂O₆ was asked for loses the mark even though the arithmetic was right.
`,
    },
    {
      id: "stoichiometry",
      topic: "Stoichiometry and limiting reagents",
      title: "Stoichiometry: calculations from equations",
      body: `
{{figure:limiting-reagent}}
**Stoichiometry** is the calculation of the quantities of reactants and products from a balanced equation. The coefficients give mole ratios, and the whole method is: convert what you are given into moles, apply the ratio, convert back into what is asked.

## The universal four-step method
1. Write and **balance** the equation. Unbalanced equations cannot be used — this is not a formality.
2. Convert the given quantity to moles: mass ÷ molar mass, or gas volume ÷ 22.4 L, or concentration × volume in litres.
3. Use the mole ratio from the coefficients to find the moles of the required substance.
4. Convert back: × molar mass for mass, × 22.4 L for gas volume at STP.

> How many grams of water form when 4.0 g of hydrogen burns completely? 2H₂ + O₂ → 2H₂O. n(H₂) = 4.0/2.016 = 1.984 mol. The ratio H₂ : H₂O is 2 : 2 = 1 : 1, so n(H₂O) = 1.984 mol. m = 1.984 × 18.02 = 35.8 g.

## Limiting reagent
When reactants are not supplied in the exact stoichiometric ratio, one runs out first and stops the reaction. That one is the **limiting reagent**, and it alone determines how much product forms. The others are in **excess**.

{{deriv:limiting-reagent}}

> 10 g of H₂ and 64 g of O₂ are mixed. 2H₂ + O₂ → 2H₂O. n(H₂) = 4.96 mol, giving 4.96/2 = 2.48 reaction sets; n(O₂) = 2.00 mol, giving 2.00/1 = 2.00 sets. Oxygen is limiting. Water formed = 2 × 2.00 = 4.00 mol = 72.1 g. Hydrogen left = 4.96 − 4.00 = 0.96 mol = 1.94 g.

Note that the limiting reagent here is the one with the **smaller mass**, but that is a coincidence of this example and not a rule. Chlorine and hydrogen react 1 : 1 by moles; 5 g of H₂ (2.48 mol) is not limiting against 5 g of Cl₂ (0.070 mol).

## Percentage yield
= percentage yield = (actual yield / theoretical yield) × 100

The theoretical yield comes from the limiting reagent. A yield above 100% is a signal that the product is impure or wet, not that the reaction beat thermodynamics. Say so in an exam; it earns the reasoning mark.

## Concentration
The amount of solute in a given amount of solution or solvent:

= molarity M = moles of solute / litres of solution
= molality m = moles of solute / kilograms of solvent
= mole fraction x_A = n_A / (n_A + n_B)
= mass % = mass of solute / mass of solution × 100
= ppm = mass of solute / mass of solution × 10⁶

Molarity depends on temperature, because the solution's volume expands on heating; molality does not, because it uses mass. That is why molality is preferred for colligative properties in Chapter 2, and why the distinction is examined.

= moles = molarity × volume in litres
`,
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Moles from mass
Q: Calculate the number of moles in 5.85 g of sodium chloride. (Na = 23.0, Cl = 35.5)
S: M(NaCl) = 23.0 + 35.5 = 58.5 g mol⁻¹.
S: n = m/M = 5.85/58.5.
S: 5.85/58.5 = 0.1000.
S: The unit is mol, and the mass and molar mass units cancel.
A: n = 0.100 mol of NaCl.
C: 0.1 mol × 58.5 g mol⁻¹ = 5.85 g, recovering the given mass.
\`\`\`

\`\`\`ex
Example 2 · Particles from mass
Q: How many molecules and how many atoms are there in 4.4 g of carbon dioxide? (C = 12, O = 16)
S: M(CO₂) = 12 + 32 = 44 g mol⁻¹.
S: n = 4.4/44 = 0.10 mol.
S: N(molecules) = 0.10 × 6.022 × 10²³ = 6.022 × 10²².
S: Each CO₂ molecule has three atoms, so N(atoms) = 3 × 6.022 × 10²² = 1.81 × 10²³.
A: 6.02 × 10²² molecules and 1.81 × 10²³ atoms.
C: The atom count is three times the molecule count, which is what the formula CO₂ demands.
\`\`\`

\`\`\`ex
Example 3 · Percentage composition
Q: Find the percentage by mass of nitrogen in ammonium sulphate, (NH₄)₂SO₄. (N = 14, H = 1, S = 32, O = 16)
S: M = 2(14 + 4) + 32 + 4(16) = 36 + 32 + 64 = 132 g mol⁻¹.
S: Mass of nitrogen = 2 × 14 = 28 g per mole.
S: % N = 28/132 × 100.
S: 28/132 = 0.2121, so 21.2%.
A: Nitrogen is 21.2% by mass.
C: Sulphur is 32/132 = 24.2% and oxygen 64/132 = 48.5%; adding 21.2 + 24.2 + 48.5 = 93.9, plus hydrogen 8/132 = 6.1% gives 100.0%.
\`\`\`

\`\`\`ex
Example 4 · Empirical formula
Q: A hydrocarbon contains 85.7% carbon and 14.3% hydrogen by mass. Find its empirical formula. (C = 12, H = 1)
S: In 100 g, carbon is 85.7 g and hydrogen 14.3 g.
S: n(C) = 85.7/12 = 7.14 mol; n(H) = 14.3/1 = 14.3 mol.
S: Divide by the smaller: 7.14/7.14 = 1 and 14.3/7.14 = 2.00.
S: The ratio is 1 : 2.
A: Empirical formula CH₂.
C: CH₂ has mass 14; a molar mass of 42 would give n = 3 and C₃H₆, and of 28 would give C₂H₄. The question gives no molar mass, so the empirical formula is the complete answer here.
\`\`\`

\`\`\`ex
Example 5 · Molecular formula from empirical formula
Q: A compound has empirical formula CH₂O and molar mass 180 g mol⁻¹. Find its molecular formula. (C = 12, H = 1, O = 16)
S: Empirical formula mass = 12 + 2 + 16 = 30 g mol⁻¹.
S: n = molar mass / empirical formula mass = 180/30 = 6.
S: Multiply each subscript by 6.
S: (CH₂O)₆ = C₆H₁₂O₆.
A: Molecular formula C₆H₁₂O₆.
C: Its molar mass is 6(30) = 180 g mol⁻¹, agreeing with the given value.
\`\`\`

\`\`\`ex
Example 6 · Mass–mass stoichiometry
Q: What mass of calcium oxide forms when 50 g of calcium carbonate is completely decomposed? (Ca = 40, C = 12, O = 16)
S: CaCO₃ → CaO + CO₂. The equation is already balanced, with a 1 : 1 ratio.
S: M(CaCO₃) = 40 + 12 + 48 = 100 g mol⁻¹, so n = 50/100 = 0.50 mol.
S: n(CaO) = 0.50 mol by the 1 : 1 ratio.
S: M(CaO) = 40 + 16 = 56 g mol⁻¹, so m = 0.50 × 56 = 28 g.
A: 28 g of CaO.
C: The mass fell from 50 g to 28 g because CO₂ (22 g) escaped; 28 + 22 = 50, conserving mass.
\`\`\`

\`\`\`ex
Example 7 · Limiting reagent
Q: 5.0 g of hydrogen reacts with 40 g of oxygen. Find the mass of water formed and identify the limiting reagent. (H = 1, O = 16)
S: 2H₂ + O₂ → 2H₂O.
S: n(H₂) = 5.0/2 = 2.5 mol, giving 2.5/2 = 1.25 reaction sets.
S: n(O₂) = 40/32 = 1.25 mol, giving 1.25/1 = 1.25 sets.
S: The quotients are equal at 1.25, so neither is in excess; both are consumed completely.
S: n(H₂O) = 2 × 1.25 = 2.5 mol, so m = 2.5 × 18 = 45 g.
A: 45 g of water; neither reagent is limiting — they are in the exact stoichiometric ratio.
C: Check mass conservation: 5.0 + 40 = 45 g in, 45 g out.
\`\`\`

\`\`\`ex
Example 8 · Concentration
Q: 5.85 g of NaCl is dissolved in water to make 500 mL of solution. Find its molarity.
S: n = 5.85/58.5 = 0.100 mol.
S: Volume = 500 mL = 0.500 L.
S: Molarity = n/V = 0.100/0.500.
S: 0.100/0.500 = 0.200 mol L⁻¹.
A: Molarity = 0.200 M.
C: 1 L of this solution would contain 0.200 mol = 11.7 g, twice the mass in half a litre.
\`\`\`
`,
    },
    {
      id: "practice",
      topic: "Practice with solutions",
      title: "Practice exercises with solutions",
      body: `
Attempt each question before reading the solution.

**1.** How many moles are there in 1.8 g of water?
*Solution:* M(H₂O) = 18 g mol⁻¹, so n = 1.8/18 = 0.10 mol.

**2.** Find the mass of 0.25 mol of calcium carbonate. (Ca = 40, C = 12, O = 16)
*Solution:* M(CaCO₃) = 100 g mol⁻¹, so m = 0.25 × 100 = 25 g.

**3.** What volume does 0.50 mol of an ideal gas occupy at STP?
*Solution:* V = n × 22.4 = 0.50 × 22.4 = 11.2 L.

**4.** Calculate the number of oxygen atoms in 0.5 mol of O₂.
*Solution:* Molecules = 0.5 × 6.022 × 10²³ = 3.01 × 10²³; each O₂ has two oxygen atoms, so 6.02 × 10²³ atoms.

**5.** Find the percentage of water in copper(II) sulphate pentahydrate, CuSO₄·5H₂O. (Cu = 63.5, S = 32, O = 16, H = 1)
*Solution:* M = 63.5 + 32 + 64 + 5(18) = 249.5 g mol⁻¹. Water mass = 90 g, so % = 90/249.5 × 100 = 36.1%.

**6.** A compound of sodium, sulphur and oxygen has 32.4% Na, 22.6% S and 45.0% O. Find its empirical formula. (Na = 23, S = 32, O = 16)
*Solution:* n(Na) = 32.4/23 = 1.41, n(S) = 22.6/32 = 0.706, n(O) = 45.0/16 = 2.81. Dividing by 0.706 gives 2.00 : 1 : 3.98, so the formula is Na₂SO₄.

**7.** Balance Fe + O₂ → Fe₂O₃ and state the mole ratio of iron to oxygen.
*Solution:* 4Fe + 3O₂ → 2Fe₂O₃, because 4 Fe and 6 O appear on each side. The ratio Fe : O₂ is 4 : 3.

**8.** 12 g of magnesium burns in oxygen. Find the mass of magnesium oxide formed. (Mg = 24, O = 16)
*Solution:* 2Mg + O₂ → 2MgO. n(Mg) = 12/24 = 0.50 mol, so n(MgO) = 0.50 mol. M(MgO) = 40, so m = 20 g.

**9.** 20 g of CaCO₃ reacts with 20 g of HCl. Identify the limiting reagent. (Ca = 40, C = 12, O = 16, H = 1, Cl = 35.5)
*Solution:* CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. n(CaCO₃) = 20/100 = 0.20 mol, giving 0.20 sets; n(HCl) = 20/36.5 = 0.548 mol, giving 0.548/2 = 0.274 sets. CaCO₃ is limiting, so at most 0.20 mol of CO₂ forms.

**10.** What is the molality of a solution containing 4.0 g of NaOH in 250 g of water? (Na = 23, O = 16, H = 1)
*Solution:* M(NaOH) = 40 g mol⁻¹, so n = 0.10 mol. Molality = 0.10/0.250 = 0.40 mol kg⁻¹.

**11.** A reaction has a theoretical yield of 25 g but gives 20 g. Find the percentage yield.
*Solution:* 20/25 × 100 = 80%.

**12.** How many significant figures should the answer to 12.11 + 0.2 + 1.023 have?
*Solution:* Addition follows decimal places. The least precise term, 0.2, has one decimal place, so the sum 13.333 is reported as 13.3, with one decimal place.
`,
    },
    {
      id: "mistakes",
      topic: "Common mistakes",
      title: "Common mistakes and misconceptions",
      body: `
> **"One mole of O₂ and one mole of O have the same mass."** They have the same **number** of particles, not the same mass. 1 mol of O₂ is 32 g; 1 mol of O atoms is 16 g.

> **"Avogadro's number counts molecules only."** It counts whatever entity you specify: atoms in a metal, ions in a salt, formula units in an ionic solid. State the entity.

> **"Water is a mixture because it contains hydrogen and oxygen."** It is a compound: the elements are chemically combined in a fixed ratio and no longer have their elemental properties.

> **"A balanced equation gives the mass ratio directly from the coefficients."** The coefficients are mole ratios. Convert to mass using molar masses before comparing masses.

> **"The reactant with the smaller mass is limiting."** Only the moles divided by the coefficients decide. A small mass of a light substance can be a large number of moles.

> **"22.4 L per mole applies to any gas at any temperature."** It applies at STP only. At room temperature the molar volume is about 24 L; at high temperature it is far larger.

> **"Molarity and molality are the same in dilute solution, so it does not matter which you use."** They coincide numerically for very dilute aqueous solutions at room temperature, but only molality is temperature-independent. Use the one the question names.

> **"Rounding the mole ratio early is harmless."** Rounding 2.98 to 3 is fine; rounding 2.5 to 3 changes the formula. Multiply by 2 instead.

> **"A percentage yield over 100% means the reaction worked unusually well."** It means the product is impure or still wet.

> **"Significant figures can be added at each step to keep things tidy."** Carry full precision and round only the final answer, or the rounding error compounds.
`,
    },
    {
      id: "revision",
      topic: "Summary and formula sheet",
      title: "Chapter summary and formula sheet",
      body: `
## Six things to be able to state
1. A compound has a fixed composition; a mixture does not and can be separated physically.
2. The laws of chemical combination are consequences of atoms rearranging in whole-number ratios.
3. One mole contains 6.022 × 10²³ entities and has a mass in grams numerically equal to the molecular mass in u.
4. Balanced-equation coefficients are mole ratios, never mass ratios.
5. The limiting reagent is the reactant with the smallest moles ÷ coefficient, and it fixes the theoretical yield.
6. Molarity uses litres of solution; molality uses kilograms of solvent, and only molality is temperature-independent.

## The arithmetic to rehearse until it is automatic
- mass → moles → particles → atoms, in that order, multiplying by the right constant at each step.
- percentage composition → empirical formula → n = M/M_empirical → molecular formula.
- given quantity → moles → mole ratio → required quantity, for every stoichiometry question.
`,
    },
  ],

  formulas: [
    ["n = m / M", "Moles from mass; M is the molar mass in g mol⁻¹."],
    ["N = n × N_A", "Number of entities; N_A = 6.022 × 10²³ mol⁻¹."],
    ["V = n × 22.4 L", "Volume of an ideal gas at STP (273 K, 1 atm)."],
    ["m = n × M", "Mass from moles."],
    ["% element = (atoms × atomic mass) / M × 100", "Percentage composition by mass."],
    ["empirical formula = simplest whole-number ratio", "Obtained by dividing mole values by the smallest."],
    ["n = molar mass / empirical formula mass", "Multiplier linking empirical and molecular formulae."],
    ["molarity = moles of solute / litres of solution", "Temperature-dependent because volume changes."],
    ["molality = moles of solute / kg of solvent", "Temperature-independent."],
    ["mole fraction x_A = n_A / (n_A + n_B)", "Ratio of moles of A to total moles."],
    ["mass % = mass of solute / mass of solution × 100", "Common commercial concentration."],
    ["ppm = mass of solute / mass of solution × 10⁶", "Parts per million, for trace concentrations."],
    ["% yield = actual yield / theoretical yield × 100", "Theoretical yield comes from the limiting reagent."],
    ["average atomic mass = Σ (isotope mass × fractional abundance)", "Weighted mean over the naturally occurring isotopes."]
  ],

  mistakes: [
    "Using the coefficients of an equation as a mass ratio instead of a mole ratio.",
    "Forgetting to multiply by the number of atoms per molecule when counting atoms from molecules.",
    "Treating the reactant with the smallest mass as the limiting reagent without dividing moles by coefficients.",
    "Applying the 22.4 L mol⁻¹ molar volume at temperatures other than STP.",
    "Rounding the empirical formula ratio too early and losing the correct whole-number multiple.",
    "Confusing molarity (per litre of solution) with molality (per kilogram of solvent).",
    "Reporting a molecular formula when only the empirical formula is justified by the data given.",
    "Quoting percentage yields above 100% without questioning the purity of the product.",
    "Using atomic masses rounded to whole numbers when the question supplies decimals.",
    "Forgetting that a compound is a pure substance, not a mixture of its elements."
  ],

  summary: [
    "Matter is classified as elements, compounds and mixtures; only compounds have a fixed composition.",
    "Mixtures can be separated physically; compounds require chemical change.",
    "The laws of conservation of mass, definite proportions and multiple proportions follow from atoms rearranging in whole-number ratios.",
    "Dalton's atomic theory explains those laws and is retained despite its known modifications.",
    "Atomic masses are measured on the carbon-12 scale, and average atomic mass weights the isotopes by abundance.",
    "One mole contains 6.022 × 10²³ entities and weighs its molar mass in grams.",
    "The mole converts between the mass you can measure and the particles you cannot count.",
    "Percentage composition leads to the empirical formula; the molar mass then fixes the molecular formula.",
    "Stoichiometric calculation is always: balance, convert to moles, apply the ratio, convert back.",
    "The limiting reagent sets the maximum possible product and therefore the theoretical yield.",
    "Molarity is temperature-dependent; molality is not.",
    "Significant figures follow decimal places for addition and significant digits for multiplication."
  ],

  quiz: [
    {
      q: "How many atoms are present in 0.5 mol of ozone, O₃?",
      options: ["3.01 × 10²³", "9.03 × 10²³", "1.81 × 10²⁴", "6.02 × 10²³"],
      correct: 1,
      why: "Molecules = 0.5 × 6.022 × 10²³ = 3.011 × 10²³. Each O₃ molecule has three oxygen atoms, so atoms = 3 × 3.011 × 10²³ = 9.03 × 10²³."
    },
    {
      q: "Which of these is a homogeneous mixture?",
      options: ["Brass", "Sand and iron filings", "Water", "Carbon dioxide"],
      correct: 0,
      why: "Brass is a solid solution of copper and zinc with uniform composition throughout, so it is homogeneous. Sand and iron filings are heterogeneous; water and carbon dioxide are compounds, not mixtures."
    },
    {
      q: "A compound has the empirical formula CH₂O and a molar mass of 60 g mol⁻¹. Its molecular formula is:",
      options: ["CH₂O", "C₂H₄O₂", "C₃H₆O₃", "C₆H₁₂O₆"],
      correct: 1,
      why: "The empirical formula mass is 12 + 2 + 16 = 30, so n = 60/30 = 2 and the molecular formula is (CH₂O)₂ = C₂H₄O₂."
    },
    {
      q: "In the reaction 2H₂ + O₂ → 2H₂O, 4 mol of H₂ reacts with 4 mol of O₂. Which is the limiting reagent?",
      options: ["Hydrogen", "Oxygen", "Neither, they are in exact ratio", "Both are limiting"],
      correct: 0,
      why: "Moles ÷ coefficient: hydrogen gives 4/2 = 2 reaction sets, oxygen gives 4/1 = 4 sets. Hydrogen is smaller, so hydrogen is limiting; oxygen is in excess and 2 mol of it remains."
    },
    {
      q: "The molarity of a solution changes when it is heated but the molality does not, because:",
      options: ["Molarity depends on the number of moles", "Molarity uses volume, which expands on heating", "Molality uses grams of solute", "Molality is measured in kg"],
      correct: 1,
      why: "Molarity is moles per litre of solution, and the solution's volume increases with temperature, so the ratio falls. Molality is moles per kilogram of solvent, and neither moles nor mass changes with temperature."
    }
  ]
};
