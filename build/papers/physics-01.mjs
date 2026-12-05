/* Physics 1 — Units and Measurements. Five 100-mark papers.
   AxiomV practice pattern: A 10×1, B 5×2, C 6×3, D 4×5, E 3×6, F 2×12 = 100. */

const S = (name, note, questions) => ({ name, note, questions });
const q = (marks, text, sol, marking) => ({ marks, q: text, sol, marking });

export const papers = [
  /* ------------------------------------------------------------------ PAPER 1 */
  {
    level: "Foundation",
    time: "2 hours",
    instructions:
      "All questions are compulsory. Marks are shown against each question. Use g = 9.8 m s⁻² where needed. " +
      "Carry units through every calculation, and state the correct number of significant figures in numerical answers. " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Name the SI base unit of electric current and give its symbol.",
          "The ampere, symbol A. It is the SI base unit of electric current.",
          "1 mark for unit and symbol together."),
        q(1, "Write the dimensional formula of force.",
          "[F] = [M L T⁻²], since force = mass × acceleration and acceleration has dimensions [L T⁻²].",
          "1 mark; deduct if brackets or powers are wrong."),
        q(1, "How many significant figures are there in 0.00450?",
          "Three. The leading zeros are not significant; the digits 4, 5 and the trailing zero after the decimal point are.",
          "1 mark."),
        q(1, "Express 1 newton in dyne.",
          "1 N = 1 kg m s⁻² = 10³ g × 10² cm s⁻² = 10⁵ g cm s⁻² = 10⁵ dyne.",
          "1 mark; 10⁵ with the correct direction of conversion."),
        q(1, "Which physical quantity has the SI unit pascal?",
          "Pressure (and equivalently stress, and any elastic modulus). 1 Pa = 1 N m⁻².",
          "1 mark."),
        q(1, "Write 0.000 0025 in scientific notation.",
          "2.5 × 10⁻⁶.",
          "1 mark."),
        q(1, "State the dimensional formula of angular velocity.",
          "[T⁻¹]. Angle is dimensionless, so angular velocity has the dimensions of reciprocal time.",
          "1 mark. Award if the student notes angle is dimensionless."),
        q(1, "How many cubic centimetres are there in one cubic metre?",
          "1 m³ = (10² cm)³ = 10⁶ cm³.",
          "1 mark."),
        q(1, "Name one dimensionless physical quantity.",
          "Any valid example: relative density, refractive index, strain, angle in radians, coefficient of friction. (One is enough.)",
          "1 mark for any correct example."),
        q(1, "State the SI base unit of amount of substance.",
          "The mole, symbol mol.",
          "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Convert 72 km h⁻¹ into m s⁻¹, showing the conversion factors used.",
          "72 km h⁻¹ = 72 × (1000 m / 3600 s) = 72 × (5/18) m s⁻¹ = 20 m s⁻¹.",
          "1 mark for the factor 1000/3600 (or 5/18); 1 mark for the value 20 m s⁻¹ with unit."),
        q(2, "Distinguish between a fundamental and a derived unit, giving one example of each.",
          "A fundamental unit is defined independently for a base quantity chosen by the system, e.g. the metre for length. " +
          "A derived unit is formed by combining fundamental units according to the defining relation of the quantity, e.g. the newton = kg m s⁻² for force.",
          "1 mark for each correct distinction/example pair."),
        q(2, "The mass of a body is measured with 2% error and its volume with 3% error. Find the maximum percentage error in the density.",
          "ρ = m/V, so Δρ/ρ = Δm/m + ΔV/V = 2% + 3% = 5%.",
          "1 mark for choosing the product/quotient rule; 1 mark for 5%."),
        q(2, "Check dimensionally whether v = u + at is consistent.",
          "[v] = [L T⁻¹] and [u] = [L T⁻¹]. Also [at] = [L T⁻²][T] = [L T⁻¹]. All three terms share the dimension of velocity, so the equation is dimensionally consistent.",
          "1 mark for each side evaluated; 1 mark for the conclusion."),
        q(2, "State two limitations of dimensional analysis.",
          "Any two of: it cannot determine dimensionless numerical constants (½, 2π); it cannot handle sums, differences, trigonometric, exponential or logarithmic functions; it cannot distinguish quantities of the same dimensions (work and torque); it cannot prove an equation correct, only show that it is wrong.",
          "1 mark per valid limitation, maximum 2.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "Convert 1 joule into erg, showing each step.",
          "1 J = 1 kg m² s⁻². Now 1 kg = 10³ g and 1 m² = (10² cm)² = 10⁴ cm². " +
          "So 1 J = 10³ g × 10⁴ cm² s⁻² = 10⁷ g cm² s⁻² = 10⁷ erg.",
          "1 mark for expressing J in base units; 1 mark for substituting 10³ and 10⁴; 1 mark for 10⁷ erg."),
        q(3, "A potential difference of (100 ± 2) V drives a current of (10.0 ± 0.1) A. Find the resistance with its uncertainty.",
          "R = V/I = 100/10.0 = 10 Ω. ΔR/R = ΔV/V + ΔI/I = 0.02 + 0.01 = 0.03, so ΔR = 0.03 × 10 = 0.3 Ω. R = (10.0 ± 0.3) Ω.",
          "1 mark for R = 10 Ω; 1 mark for the fractional-uncertainty rule; 1 mark for (10.0 ± 0.3) Ω."),
        q(3, "Derive the dimensional formula of the coefficient of viscosity η.",
          "From F = η A (dv/dx): η = F / [A (dv/dx)]. " +
          "[F] = [M L T⁻²], [A] = [L²], [dv/dx] = [L T⁻¹]/[L] = [T⁻¹]. " +
          "So [η] = [M L T⁻²] / ([L²][T⁻¹]) = [M L⁻¹ T⁻¹].",
          "1 mark for the defining relation; 1 mark for the dimensions of dv/dx; 1 mark for [M L⁻¹ T⁻¹]."),
        q(3, "Round the following to three significant figures: (a) 0.004567, (b) 45 678, (c) 2.3451.",
          "(a) 0.004567 → 4.57 × 10⁻³ (the first three significant digits are 4, 5, 6; the next digit 7 rounds 6 up). " +
          "(b) 45 678 → 4.57 × 10⁴. (c) 2.3451 → 2.35 (the discarded digit is 5 followed by 1, which is more than half, so round up).",
          "1 mark each. Deduct in (b) if the answer is written 45 700, which implies a different precision."),
        q(3, "For P = a²b³/c, the percentage errors in a, b and c are 1%, 2% and 3%. Find the maximum percentage error in P.",
          "ΔP/P = 2(Δa/a) + 3(Δb/b) + (Δc/c) = 2(1) + 3(2) + 3 = 2 + 6 + 3 = 11%.",
          "1 mark for the power rule; 1 mark for correct substitution; 1 mark for 11%."),
        q(3, "Show by dimensional analysis that the time period T of a simple pendulum can depend on its length l and g as T ∝ √(l/g), and state why mass does not appear.",
          "Let T = k lᵃ gᵇ. Then [T] = [L]ᵃ[L T⁻²]ᵇ, so [T¹] = [L^(a+b) T^(−2b)]. " +
          "Comparing powers: a + b = 0 and −2b = 1, giving b = −½ and a = ½. Hence T = k √(l/g). " +
          "Mass cannot appear because it is the only quantity carrying [M], and the left side has no [M] term; any power of m would be unbalanced.",
          "1 mark for setting up the product of powers; 1 mark for solving the exponents; 1 mark for excluding mass on dimensional grounds.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "The speed v of a transverse wave on a stretched string depends on the tension T and the mass per unit length µ. Using dimensional analysis, obtain the form of the relation.",
          "Assume v = k Tᵃ µᵇ where k is dimensionless. " +
          "[v] = [L T⁻¹]; [T] = [M L T⁻²]; [µ] = [M L⁻¹]. " +
          "So [L T⁻¹] = [M^(a+b) L^(a−b) T^(−2a)]. " +
          "Equating powers: M: a + b = 0; L: a − b = 1; T: −2a = −1. " +
          "From the T equation a = ½; then b = −½; and the L equation checks: ½ − (−½) = 1. " +
          "Therefore v = k √(T/µ). Dimensional analysis cannot supply k; dynamics gives k = 1.",
          "1 mark for assuming the product form; 2 marks for the three simultaneous equations; 1 mark for a = ½, b = −½; 1 mark for the final relation with the note that k is undetermined."),
        q(5, "For P = a³b²/(√c · d), the percentage errors are: a 1%, b 3%, c 4%, d 2%. Find the maximum percentage error in P.",
          "Take logs: log P = 3 log a + 2 log b − ½ log c − log d. " +
          "So ΔP/P = 3(Δa/a) + 2(Δb/b) + ½(Δc/c) + (Δd/d). " +
          "= 3(1) + 2(3) + ½(4) + 2 = 3 + 6 + 2 + 2 = 13%.",
          "1 mark for the logarithmic method (or for correctly applying powers); 2 marks for the four contributions 3, 6, 2, 2; 1 mark for handling √c as ½ × 4 = 2; 1 mark for 13%."),
        q(5, "An electric heater rated 1 kW runs for one hour. Express the energy consumed in joules, in kWh, and in erg.",
          "Energy = P × t = 1000 W × 3600 s = 3.6 × 10⁶ J. " +
          "Since 1 kW × 1 h = 1 kWh by definition, the energy is 1 kWh. " +
          "1 J = 10⁷ erg, so 3.6 × 10⁶ J = 3.6 × 10¹³ erg.",
          "2 marks for 3.6 × 10⁶ J with the time converted to seconds; 1 mark for 1 kWh; 2 marks for 3.6 × 10¹³ erg (1 mark for the 10⁷ factor, 1 mark for the arithmetic)."),
        q(5, "Carry out the following calculation and state the answer to the correct number of significant figures: (12.11 + 0.3) × 2.5 ÷ 1.25.",
          "Work step by step without rounding: 12.11 + 0.3 = 12.41. " +
          "Then 12.41 × 2.5 = 31.025, and 31.025 ÷ 1.25 = 24.82. " +
          "Now decide the precision. The sum 12.41 is limited by 0.3, which has one decimal place, so the sum should be quoted as 12.4 — three significant figures. " +
          "Multiplication and division then take the fewest significant figures among the factors: 12.4 (3), 2.5 (2), 1.25 (3) → two significant figures. " +
          "So the result is 24.82 → 25 (two significant figures).",
          "2 marks for correct arithmetic 24.82; 1 mark for identifying 2.5 as the limiting factor for the multiplicative part; 1 mark for the addition rule; 1 mark for the final 25.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "The radius of a sphere is measured five times, giving 2.63, 2.56, 2.42, 2.71 and 2.80 cm. Find the mean radius, the mean absolute error, the percentage error, and the volume with its uncertainty.",
          "Mean: (2.63 + 2.56 + 2.42 + 2.71 + 2.80)/5 = 13.12/5 = 2.624 cm ≈ 2.62 cm. " +
          "Deviations: 0.006, 0.064, 0.204, 0.086, 0.176 cm; sum = 0.536 cm. " +
          "Mean absolute error = 0.536/5 = 0.107 cm ≈ 0.11 cm. " +
          "Percentage error = (0.107/2.624) × 100 ≈ 4.1%. " +
          "Volume = (4/3)πr³ = (4/3)π(2.624)³ = 75.7 cm³. " +
          "ΔV/V = 3Δr/r = 3 × 0.0408 = 0.122, so ΔV = 0.122 × 75.7 ≈ 9.2 cm³. " +
          "V = (76 ± 9) cm³.",
          "1 mark for the mean; 2 marks for deviations and mean absolute error; 1 mark for the percentage error; 1 mark for the volume; 1 mark for applying ΔV/V = 3Δr/r and quoting the answer with unit."),
        q(6, "Examine each equation dimensionally and state whether it is consistent: (i) v = u + at², (ii) s = vt + ½at², (iii) F = mv²/r.",
          "(i) [v] = [L T⁻¹] but [at²] = [L T⁻²][T²] = [L]. A length cannot equal a velocity, so the equation is **not** consistent — the correct form is v = u + at. " +
          "(ii) [s] = [L]; [vt] = [L T⁻¹][T] = [L]; [at²] = [L T⁻²][T²] = [L]. All terms are lengths, so it is consistent. " +
          "(iii) [F] = [M L T⁻²]; [mv²/r] = [M][L² T⁻²]/[L] = [M L T⁻²]. Consistent.",
          "2 marks each: 1 for evaluating each side, 1 for the verdict. Allow error carried forward within a part."),
        q(6, "Explain why the SI base units were redefined in terms of constants of nature rather than physical objects. Give two examples of defining constants and the units they define.",
          "Physical artefacts change. The international prototype of the kilogram, a platinum–iridium cylinder held near Paris, could be damaged, could gain or lose mass through handling and cleaning, and was not accessible to most laboratories. " +
          "Its mass was compared with national copies only occasionally, and those comparisons themselves had uncertainty. " +
          "An artefact therefore makes the unit depend on the safety of one object in one place, and it drifts relative to the constants that govern atoms and light. " +
          "Defining a unit by fixing the numerical value of a constant of nature removes both problems: the definition is exact by decree, it is the same everywhere, and any laboratory able to realise the constant can realise the unit. " +
          "Examples: the metre is defined by fixing the speed of light c = 299 792 458 m s⁻¹ exactly; the kilogram is defined by fixing the Planck constant h = 6.626 070 15 × 10⁻³⁴ J s exactly. " +
          "(Accept also: second/caesium frequency, ampere/elementary charge, kelvin/Boltzmann constant, mole/Avogadro constant.)",
          "2 marks for the artefact problem; 2 marks for the reproducibility argument; 2 marks for two correct constant–unit pairs."),
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "A metal cylinder has length L = (10.00 ± 0.05) cm, diameter d = (2.00 ± 0.02) cm and mass m = (25.0 ± 0.2) g. " +
          "(a) Calculate the volume. (b) Calculate the density. (c) Find the percentage uncertainty in the density, identifying which measurement dominates it. (d) State the density with its absolute uncertainty to an appropriate number of significant figures. (e) Suggest which measurement should be improved first to reduce the overall uncertainty.",
          "(a) V = πd²L/4 = π(2.00)²(10.00)/4 = π × 4.00 × 10.00/4 = 31.42 cm³. " +
          "(b) ρ = m/V = 25.0/31.42 = 0.7955 g cm⁻³. " +
          "(c) ΔL/L = 0.05/10.00 = 0.0050; Δd/d = 0.02/2.00 = 0.0100; Δm/m = 0.2/25.0 = 0.0080. " +
          "Because V ∝ d²L, ΔV/V = 2(0.0100) + 0.0050 = 0.0250. " +
          "Then Δρ/ρ = Δm/m + ΔV/V = 0.0080 + 0.0250 = 0.0330, i.e. 3.3%. " +
          "The diameter contributes 0.020 of the 0.033, so it dominates. " +
          "(d) Δρ = 0.0330 × 0.7955 = 0.026 g cm⁻³. The mass has three significant figures but the uncertainty is in the second decimal place, so ρ = (0.80 ± 0.03) g cm⁻³. " +
          "(e) Improve the diameter measurement: it enters squared and contributes about 60% of the total fractional uncertainty. Halving Δd would cut the total uncertainty from 3.3% to about 2.3%.",
          "(a) 1 mark for the correct formula and 1 for 31.4 cm³. (b) 1 mark for the method and 1 for 0.796 g cm⁻³. " +
          "(c) 3 marks: 1 for each fractional uncertainty, 1 for doubling Δd/d, 1 for the total 3.3% and the identification of d. " +
          "(d) 2 marks: 1 for Δρ, 1 for matching decimal places and significant figures. (e) 2 marks: 1 for the choice, 1 for a quantitative justification."),
        q(12, "(a) Use dimensional analysis to obtain the time period of a simple pendulum, assuming it depends only on its length l, the acceleration due to gravity g and its mass m. " +
          "(b) Explain why the mass disappears from the result, and what this tells you physically. " +
          "(c) State three things dimensional analysis cannot do, illustrating each with an example.",
          "(a) Assume T = k lᵃ gᵇ mᶜ. " +
          "[T] = [L]ᵃ [L T⁻²]ᵇ [M]ᶜ = [Mᶜ L^(a+b) T^(−2b)]. " +
          "Comparing: M: c = 0; T: −2b = 1 ⟹ b = −½; L: a + b = 0 ⟹ a = ½. " +
          "Hence T = k √(l/g), with k a dimensionless constant that dimensional analysis cannot determine. " +
          "(b) The dimension of mass appears nowhere on the left, so c must be zero: the period cannot depend on the mass. " +
          "Physically this is the same statement as the equivalence of inertial and gravitational mass — the restoring force is proportional to m and so is the inertia, and the two cancel. " +
          "It is also a testable prediction: pendulums of the same length but different masses keep the same time. " +
          "(c) It cannot find dimensionless constants: it gives T = k√(l/g) but never k = 2π. " +
          "It cannot handle sums or transcendental functions: it can say nothing about whether a formula needs sin θ or θ, because the argument of a trigonometric function must be dimensionless and carries no dimensional information. " +
          "It cannot distinguish quantities of identical dimension: work and torque both have [M L² T⁻²], so a formula that confuses them passes every dimensional check.",
          "(a) 5 marks: 1 for the product assumption, 2 for the three equations, 2 for the solution and statement about k. " +
          "(b) 3 marks: 1 for c = 0, 1 for the physical reason, 1 for the testable consequence. " +
          "(c) 4 marks: 1 for each of three limitations with an illustration, 1 for the overall clarity of the third.")
      ])
    ]
  },

  /* ------------------------------------------------------------------ PAPER 2 */
  {
    level: "Easy to moderate",
    time: "2 hours",
    instructions:
      "All questions are compulsory. Marks are shown in the margin. Show your working; method marks are awarded separately from the final answer. " +
      "Use g = 9.8 m s⁻². This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "How many base quantities does SI define?", "Seven.", "1 mark."),
        q(1, "Write the SI unit of luminous intensity.", "The candela (cd).", "1 mark."),
        q(1, "Express 1 g cm⁻³ in kg m⁻³.", "1 g cm⁻³ = 10⁻³ kg / 10⁻⁶ m³ = 10³ kg m⁻³.", "1 mark."),
        q(1, "State the dimensional formula of power.", "[M L² T⁻³], since power = work/time = [M L² T⁻²]/[T].", "1 mark."),
        q(1, "How many significant figures are in 2.500 × 10³?", "Four: 2, 5, 0, 0. The written zeros after the decimal point in the mantissa are significant.", "1 mark."),
        q(1, "Give the SI unit of the universal gravitational constant G.", "N m² kg⁻², equivalently m³ kg⁻¹ s⁻².", "1 mark."),
        q(1, "Is the radian a dimensionless unit? Answer in one word.", "Yes. It is a ratio of two lengths and carries no dimension.", "1 mark."),
        q(1, "What is the least count of an instrument?", "The smallest value that the instrument can measure directly.", "1 mark."),
        q(1, "Write the prefix and symbol for 10⁻⁹.", "Nano, symbol n.", "1 mark."),
        q(1, "Two quantities have the same dimensional formula. Does that make them the same quantity?", "No. Work and torque share [M L² T⁻²] but are different physical quantities.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Express 0.000 000 45 m in scientific notation and state its number of significant figures.",
          "4.5 × 10⁻⁷ m, with two significant figures.",
          "1 mark for the correct power; 1 mark for two significant figures."),
        q(2, "A student writes the density of a metal as 7.87432 g cm⁻³ after measuring mass to three significant figures and volume to two. Identify the error and give the correct value.",
          "The result cannot be more precise than the least precise input. The volume has two significant figures, so the density must be quoted to two: 7.9 g cm⁻³. " +
          "Six digits falsely claim precision far beyond the data.",
          "1 mark for identifying the limiting input; 1 mark for 7.9 g cm⁻³."),
        q(2, "The length and breadth of a rectangle are (4.0 ± 0.1) cm and (3.0 ± 0.1) cm. Find the perimeter with uncertainty.",
          "Perimeter = 2(l + b) = 2(7.0) = 14.0 cm. " +
          "Δ(l + b) = 0.1 + 0.1 = 0.2 cm, so ΔP = 2 × 0.2 = 0.4 cm. P = (14.0 ± 0.4) cm.",
          "1 mark for the perimeter; 1 mark for adding absolute errors and doubling."),
        q(2, "Why is the mean of several readings not improved by taking more readings if the instrument has a zero error?",
          "A zero error is systematic: it shifts every reading in the same direction by the same amount. " +
          "Averaging cancels quantities that scatter randomly about the true value, but a constant offset survives any number of readings. " +
          "It must be measured and subtracted, or the instrument recalibrated.",
          "1 mark for identifying it as systematic; 1 mark for the explanation that averaging cannot remove a constant bias."),
        q(2, "State the principle of dimensional homogeneity and give one equation that violates it.",
          "Every term in a physically meaningful equation, and each side of it, must have the same dimensions. " +
          "A violating example: s = ut² (a length equated to [L T⁻¹][T²] = [L T]). Accept any correct example.",
          "1 mark for the statement; 1 mark for a genuinely inconsistent example."),
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "The period of a wave is measured as (0.50 ± 0.01) s. Find the frequency with its uncertainty.",
          "f = 1/T = 1/0.50 = 2.0 Hz. " +
          "For a reciprocal, Δf/f = ΔT/T = 0.01/0.50 = 0.02, so Δf = 0.02 × 2.0 = 0.04 Hz. " +
          "f = (2.00 ± 0.04) Hz.",
          "1 mark for f = 2.0 Hz; 1 mark for the reciprocal rule; 1 mark for (2.00 ± 0.04) Hz."),
        q(3, "A body of mass (5.0 ± 0.1) kg moves with speed (10.0 ± 0.2) m s⁻¹. Find its kinetic energy with uncertainty.",
          "K = ½mv² = ½(5.0)(10.0)² = 250 J. " +
          "ΔK/K = Δm/m + 2(Δv/v) = 0.1/5.0 + 2(0.2/10.0) = 0.02 + 0.04 = 0.06. " +
          "ΔK = 0.06 × 250 = 15 J, so K = (250 ± 15) J.",
          "1 mark for K; 1 mark for doubling the velocity term; 1 mark for (250 ± 15) J."),
        q(3, "Find the dimensional formula of the universal gas constant R, using PV = nRT.",
          "R = PV/(nT). [P] = [M L⁻¹ T⁻²], [V] = [L³], [n] = [mol], [T] = [K]. " +
          "So [R] = [M L⁻¹ T⁻²][L³]/([mol][K]) = [M L² T⁻² mol⁻¹ K⁻¹].",
          "1 mark for rearranging; 1 mark for the dimensions of P and V; 1 mark for the full formula including mol and K."),
        q(3, "Convert a pressure of 1 atmosphere (1.013 × 10⁵ Pa) into dyne cm⁻².",
          "1 Pa = 1 N m⁻² = 10⁵ dyne / 10⁴ cm² = 10 dyne cm⁻². " +
          "So 1.013 × 10⁵ Pa = 1.013 × 10⁵ × 10 dyne cm⁻² = 1.013 × 10⁶ dyne cm⁻².",
          "1 mark for 1 Pa = 10 dyne cm⁻²; 1 mark for the multiplication; 1 mark for the answer."),
        q(3, "State whether each is a base or derived SI unit: newton, kelvin, mole, pascal, candela, joule.",
          "Base: kelvin, mole, candela. Derived: newton (kg m s⁻²), pascal (N m⁻²), joule (N m).",
          "1 mark for all three base units correct; 1 mark for all three derived; 1 mark for showing one derived unit in base units."),
        q(3, "The percentage error in a measurement is 4% and the measured value is 2.50 m. Find the absolute error and state how the result should be written.",
          "Δx = 4% of 2.50 = 0.10 m. The result is (2.50 ± 0.10) m. " +
          "Note that 2.50 has three significant figures and the uncertainty lies in the second decimal place, so the decimals match.",
          "1 mark for the absolute error; 1 mark for correct notation; 1 mark for matching decimal places.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "A student measures the thickness of 50 identical sheets with a screw gauge and finds the total thickness to be 2.50 cm with an uncertainty of 0.01 cm. Find the thickness of one sheet and its uncertainty, and explain why this method beats measuring one sheet directly.",
          "Thickness of one sheet = 2.50/50 = 0.0500 cm. " +
          "Δ(single) = Δ(total)/50 = 0.01/50 = 0.0002 cm. So t = (0.0500 ± 0.0002) cm. " +
          "Percentage uncertainty = 0.0002/0.0500 × 100 = 0.4%. " +
          "Measuring one sheet directly would give about (0.005 ± 0.001) cm for a finer instrument, or worse — an uncertainty of order 20% with an ordinary gauge. " +
          "Dividing the total by the count divides the absolute error by the same factor, which is why stacking many thin objects is a standard technique.",
          "2 marks for the division and 0.0500 cm; 2 marks for dividing the uncertainty and the percentage; 1 mark for the comparison with the single-sheet method."),
        q(5, "Using dimensions, show that the expression ½mv² has the dimensions of energy, and find the dimensions of the quantity h in E = hν.",
          "[½mv²] = [M][L T⁻¹]² = [M L² T⁻²], which is the dimension of work and energy. " +
          "For h: h = E/ν, so [h] = [M L² T⁻²]/[T⁻¹] = [M L² T⁻¹]. " +
          "This is the dimension of angular momentum as well, which is why h and angular momentum can be compared.",
          "2 marks for the kinetic-energy check; 2 marks for [M L² T⁻¹]; 1 mark for the observation about angular momentum."),
        q(5, "Explain the difference between accuracy and precision. A set of readings is 9.81, 9.82, 9.80, 9.83 m s⁻² against an accepted value of 9.81 m s⁻². Comment on both.",
          "Accuracy is closeness to the true or accepted value; precision is how closely repeated readings agree with one another. " +
          "The readings cluster tightly around 9.815, so they are precise. Their mean, 9.815, is within 0.005 of the accepted 9.81, so they are also accurate. " +
          "A precise but inaccurate set would cluster far from the truth — the signature of an uncorrected systematic error, such as a zero error or a miscalibrated instrument. " +
          "An accurate but imprecise set would scatter widely but average out near the truth.",
          "1 mark for each definition; 2 marks for analysing this data set on both criteria; 1 mark for describing the two mismatch cases."),
        q(5, "Convert 90 km h⁻¹ into m s⁻¹ and then into cm s⁻¹, and state the significant figures properly at each stage.",
          "90 km h⁻¹ = 90 × (5/18) m s⁻¹ = 25 m s⁻¹. " +
          "In cm s⁻¹: 25 m s⁻¹ = 25 × 100 cm s⁻¹ = 2.5 × 10³ cm s⁻¹. " +
          "The value 90 has two significant figures (the trailing zero in a whole number without a decimal point is ambiguous), so each answer carries two: 25 m s⁻¹ and 2.5 × 10³ cm s⁻¹.",
          "2 marks for 25 m s⁻¹; 2 marks for 2.5 × 10³ cm s⁻¹; 1 mark for the significant-figure reasoning.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "The mass and radius of a sphere are measured as (2.00 ± 0.02) kg and (5.0 ± 0.1) cm. Find the density with its percentage and absolute uncertainty, and state which measurement limits the result.",
          "V = (4/3)πr³ = (4/3)π(5.0)³ = 523.6 cm³. " +
          "ρ = m/V = 2.00 kg / 523.6 cm³ = 3.82 × 10⁻³ kg cm⁻³ = 3.82 × 10³ kg m⁻³. " +
          "Δm/m = 0.02/2.00 = 0.010; Δr/r = 0.1/5.0 = 0.020, so ΔV/V = 3(0.020) = 0.060. " +
          "Δρ/ρ = 0.010 + 0.060 = 0.070, i.e. 7%. " +
          "Δρ = 0.070 × 3.82 × 10³ = 0.27 × 10³ kg m⁻³. " +
          "ρ = (3.8 ± 0.3) × 10³ kg m⁻³. The radius limits the result: it contributes 6 of the 7 percentage points.",
          "1 mark for the volume; 1 mark for the density; 2 marks for the fractional uncertainties; 1 mark for the total; 1 mark for quoting ρ with matching uncertainty and naming r as the limit."),
        q(6, "Test dimensionally whether each relation can be correct: (i) T = 2π√(m/k), (ii) v = √(P/ρ) for the speed of sound, (iii) E = mc².",
          "(i) k is a force constant, so [k] = [M T⁻²]. Then [m/k] = [M]/[M T⁻²] = [T²], and √ gives [T]. Consistent with a period. " +
          "(ii) [P] = [M L⁻¹ T⁻²] and [ρ] = [M L⁻³], so [P/ρ] = [L² T⁻²] and the square root is [L T⁻¹], a speed. Consistent. " +
          "(iii) [mc²] = [M][L² T⁻²] = [M L² T⁻²], an energy. Consistent. " +
          "Note that all three are consistent but dimensional analysis alone cannot tell you the factors 2π or the constants multiplying them.",
          "2 marks each: 1 for evaluating the dimensions, 1 for the verdict. Deduct in (iii) if no note is made that consistency is not proof."),
        q(6, "Explain, with two examples, why measurements are always accompanied by uncertainty, and distinguish between the maximum-error rule and the quadrature rule for combining uncertainties.",
          "Every measurement is a comparison made with a finite instrument by a finite observer in an environment that is not perfectly constant. " +
          "Example one: a metre scale can only be read to about a millimetre, so any length has at least ±0.5 mm of reading uncertainty. " +
          "Example two: repeated timing of a pendulum with a stopwatch varies because of human reaction time, which is irreducible. " +
          "The maximum-error rule adds absolute uncertainties for sums and fractional uncertainties for products, giving the worst case in which every error conspires in the same direction. " +
          "The quadrature rule adds independent random errors in squares and takes the square root, which is the statistically expected size of the combined error. " +
          "The maximum-error rule always gives the larger, more conservative bound; the quadrature rule is smaller and more realistic when the errors are independent and random. " +
          "CBSE examinations use the maximum-error rule unless told otherwise.",
          "2 marks for the two examples; 2 marks for the maximum-error rule; 1 mark for the quadrature rule; 1 mark for comparing them.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Define significant figures and state the rules for multiplication and for addition. " +
          "(b) Evaluate 3.45 × 2.1 + 0.0028, stating the correct number of significant figures at each stage and explaining the reasoning. " +
          "(c) Explain why rounding intermediate results is a mistake, using this calculation as an illustration.",
          "(a) Significant figures are the digits in a measured value that carry real information about its precision: all non-zero digits, zeros between them, and trailing zeros after a decimal point. " +
          "For multiplication and division, the result carries the fewest significant figures among the inputs. " +
          "For addition and subtraction, the result is rounded to the fewest decimal places among the inputs. " +
          "(b) First the product: 3.45 × 2.1 = 7.245. The inputs have three and two significant figures, so the product is 7.2 — two significant figures. " +
          "Then the sum: 7.245 + 0.0028 = 7.2478. For addition the rule is decimal places: 0.0028 has four decimal places and the product, as an intermediate, would be taken at its computed value; but since the product is limited to two significant figures, its meaningful value is 7.2, which has one decimal place. " +
          "The sum is therefore limited to one decimal place: 7.2. " +
          "The final answer is 7.2 — the 0.0028 is entirely swallowed by the uncertainty in the product, which is the honest conclusion. " +
          "(c) Rounding intermediate results throws away information that the later steps may need, and the discarded amounts can accumulate in one direction. " +
          "Here, if one rounded 7.245 to 7.2 at once and then added, one would get 7.2; but in a chain of ten multiplications, rounding each step to two figures can shift the last digit by several units. " +
          "The safe rule is to carry two or three extra digits through the working and round once, at the end.",
          "(a) 3 marks: 1 for the definition, 1 for the multiplication rule, 1 for the addition rule. " +
          "(b) 5 marks: 1 for the product 7.245, 1 for identifying the limiting input, 1 for the sum, 1 for the decimal-place rule, 1 for the final 7.2 with justification. " +
          "(c) 4 marks: 2 for the principle, 2 for the illustration."),
        q(12, "(a) State the seven SI base quantities and their units. " +
          "(b) Express the watt and the pascal entirely in base SI units. " +
          "(c) A power of 5 kW is delivered for 2.0 hours through a device across which the potential difference is (240 ± 5) V. Find the energy delivered, the current, and the percentage uncertainty in the current.",
          "(a) Length — metre (m); mass — kilogram (kg); time — second (s); electric current — ampere (A); thermodynamic temperature — kelvin (K); amount of substance — mole (mol); luminous intensity — candela (cd). " +
          "(b) 1 W = 1 J s⁻¹ = 1 kg m² s⁻³. 1 Pa = 1 N m⁻² = 1 kg m⁻¹ s⁻². " +
          "(c) Energy = Pt = 5000 W × (2.0 × 3600 s) = 5000 × 7200 = 3.6 × 10⁷ J. " +
          "Current I = P/V = 5000/240 = 20.8 A. " +
          "ΔI/I = ΔP/P + ΔV/V. The power rating of 5 kW is a nominal device rating with no stated uncertainty, so treat it as exact for this purpose; then ΔI/I = 5/240 = 0.021, i.e. 2.1%.",
          "(a) 4 marks for seven correct pairs, half a mark each. (b) 2 marks for W, 2 marks for Pa, both fully in base units. " +
          "(c) 1 mark for the time in seconds, 1 for the energy, 1 for the current, 1 for the percentage uncertainty.")
      ])
    ]
  },

  /* ------------------------------------------------------------------ PAPER 3 */
  {
    level: "Moderate",
    time: "2 hours",
    instructions:
      "All questions are compulsory. Marks are shown against each question. Answers must carry units and correct significant figures. " +
      "Use g = 9.8 m s⁻². This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Which is the only SI base unit that contains a prefix?", "The kilogram (kg).", "1 mark."),
        q(1, "State the dimensional formula of surface tension.", "[M T⁻²], since surface tension = force/length.", "1 mark."),
        q(1, "How many significant figures are in 5000 when written without a decimal point?", "Ambiguous — it could be one, two, three or four. Write 5 × 10³ or 5.000 × 10³ to be explicit.", "1 mark for recognising the ambiguity."),
        q(1, "1 × 10⁻¹⁰ m is called one what?", "One ångström (Å).", "1 mark."),
        q(1, "Give the SI unit of the coefficient of viscosity.", "Pa s, equivalently kg m⁻¹ s⁻¹ or N s m⁻².", "1 mark."),
        q(1, "If a quantity has dimensions [M⁰ L⁰ T⁰], what is it called?", "Dimensionless.", "1 mark."),
        q(1, "Write the number 0.000 000 000 001 m using a prefix.", "1 pm (picometre), since 10⁻¹² m = 1 pm.", "1 mark."),
        q(1, "Can two quantities with different dimensions be added?", "No. Only quantities with the same dimensions can be added or equated.", "1 mark."),
        q(1, "What is the percentage uncertainty in a quantity measured as (50 ± 1) units?", "2%.", "1 mark."),
        q(1, "Name the SI unit of magnetic flux density.", "The tesla (T).", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Why is the kilogram still defined by fixing the Planck constant rather than by a physical object?",
          "The former artefact could change mass through handling and was accessible only by comparison with national copies, so the unit drifted at the level of tens of micrograms. " +
          "Fixing h exactly makes the kilogram reproducible anywhere by an experiment (a Kibble balance) that realises h, independent of any single object.",
          "1 mark for the artefact problem; 1 mark for reproducibility."),
        q(2, "The side of a cube is (2.0 ± 0.1) m. Find the percentage uncertainty in its volume.",
          "V = a³, so ΔV/V = 3(Δa/a) = 3(0.1/2.0) = 3(0.05) = 0.15, i.e. 15%.",
          "1 mark for the cube rule; 1 mark for 15%."),
        q(2, "Explain why an equation can be dimensionally correct but physically wrong.",
          "Dimensions are insensitive to dimensionless factors and to the sign or presence of a term that happens to share the right dimensions. " +
          "For example v = u + 2at is dimensionally correct but wrong by a factor of 2; and a formula containing sin(ωt) or a dimensionless constant can be structurally wrong while passing every dimensional check.",
          "1 mark for the factor/constant argument; 1 mark for a specific counterexample."),
        q(2, "A watch gains 2 seconds per day. Express this in seconds per second and comment on whether it matters.",
          "2 s per 86 400 s = 2.3 × 10⁻⁵ s s⁻¹, a fractional error of 2.3 × 10⁻⁵, or 0.0023%. " +
          "For everyday use it is negligible; for timing a pendulum over minutes it matters, because 0.0023% of 300 s is about 7 ms, comparable to the timing uncertainty itself.",
          "1 mark for the fraction; 1 mark for the comment on relevance."),
        q(2, "Write 3.2 × 10⁵ mm in metres, keeping two significant figures.",
          "3.2 × 10⁵ mm = 3.2 × 10⁵ × 10⁻³ m = 3.2 × 10² m, i.e. 320 m (two significant figures).",
          "1 mark for the factor 10⁻³; 1 mark for the answer with the correct significant figures.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "A resistor is measured as (47 ± 1) Ω and the current through it as (0.50 ± 0.01) A. Find the power dissipated with its uncertainty.",
          "P = I²R = (0.50)²(47) = 11.75 W. " +
          "ΔP/P = 2(ΔI/I) + ΔR/R = 2(0.01/0.50) + 1/47 = 0.040 + 0.021 = 0.061. " +
          "ΔP = 0.061 × 11.75 = 0.72 W, so P = (11.8 ± 0.7) W.",
          "1 mark for P; 2 marks for the two contributions and the total; award 3 only if the uncertainty is quoted with a unit."),
        q(3, "Find the dimensions of the quantity ab/c, where a is a length, b a velocity and c an acceleration.",
          "[L][L T⁻¹]/[L T⁻²] = [L² T⁻¹]/[L T⁻²] = [L T¹] = [L T]. So the quantity has the dimension of a length × time.",
          "1 mark for each numerator dimension; 1 mark for combining correctly."),
        q(3, "Distinguish between a systematic and a random error, and state one method of reducing each.",
          "A systematic error shifts every reading in the same direction by the same amount, arising from calibration, zero error, or a faulty method; it is reduced by recalibration or by correcting for the known offset. " +
          "A random error scatters readings unpredictably about the true value, arising from fluctuations in the observer, instrument or environment; it is reduced by repeating and averaging.",
          "1 mark each for definitions; 1 mark for one valid method each."),
        q(3, "The density of a liquid is (1.20 ± 0.02) g cm⁻³. Express this in kg m⁻³ with its uncertainty.",
          "1.20 g cm⁻³ = 1.20 × 10³ kg m⁻³. " +
          "0.02 g cm⁻³ = 0.02 × 10³ = 20 kg m⁻³. " +
          "So ρ = (1.20 ± 0.02) × 10³ kg m⁻³, or (1200 ± 20) kg m⁻³.",
          "1 mark for the factor 10³; 1 mark for converting the uncertainty with the same factor; 1 mark for the final form."),
        q(3, "Show that the unit of the product of pressure and volume is the joule.",
          "Pressure × volume has units N m⁻² × m³ = N m. Since 1 N m = 1 J, the product is an energy. " +
          "Dimensionally, [M L⁻¹ T⁻²][L³] = [M L² T⁻²], the dimension of energy.",
          "1 mark for the unit algebra; 1 mark for the dimensional check; 1 mark for the conclusion."),
        q(3, "A measurement gives 9.98, and the accepted value is 10.00. Find the absolute, relative and percentage error.",
          "Absolute error = |9.98 − 10.00| = 0.02. " +
          "Relative error = 0.02/10.00 = 2 × 10⁻³. " +
          "Percentage error = 0.2%.",
          "1 mark each.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "The escape velocity from a planet may depend on the gravitational constant G, the planet's mass M and its radius R. Use dimensional analysis to find its form.",
          "Assume v = k Gᵃ Mᵇ Rᶜ. " +
          "[G] = [M⁻¹ L³ T⁻²]; [M] = [M]; [R] = [L]; [v] = [L T⁻¹]. " +
          "So [L T⁻¹] = [M^(−a+b) L^(3a+c) T^(−2a)]. " +
          "Comparing: M: −a + b = 0 ⟹ b = a. T: −2a = −1 ⟹ a = ½. L: 3a + c = 1 ⟹ 3(½) + c = 1 ⟹ c = −½. " +
          "Therefore v = k √(GM/R). The exact result has k = √2, which dimensions cannot supply.",
          "1 mark for the product assumption; 2 marks for the three equations; 1 mark for a = b = ½, c = −½; 1 mark for the final form and the statement about k."),
        q(5, "A student measures the focal length of a mirror five times and obtains 10.2, 10.4, 10.1, 10.3 and 15.0 cm. Identify the problem with the data, explain the effect of including the last reading, and describe what the student should do.",
          "The first four readings cluster tightly around 10.25 cm with a spread of about 0.3 cm. The fifth, 15.0 cm, is 4.75 cm above the mean of the others — far outside that spread. " +
          "It is therefore an outlier, most probably a gross error: a misreading of the scale, a displaced object, or a transcription mistake. " +
          "Including it raises the mean to 11.2 cm and inflates the mean absolute error to about 1.6 cm, corrupting both the best estimate and the stated precision. " +
          "The student should re-examine the observation, and if it cannot be justified as a genuine physical event, repeat it and either correct or exclude it, recording the reason for exclusion. " +
          "Absurd readings should never be silently deleted, and never silently kept.",
          "2 marks for identifying the outlier with a quantitative argument; 2 marks for the effect on mean and error; 1 mark for a defensible procedure."),
        q(5, "Express the following entirely in SI base units, showing your working: (a) 1 kWh, (b) 1 horsepower (746 W), (c) 1 standard atmosphere (1.013 × 10⁵ Pa).",
          "(a) 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J = 3.6 × 10⁶ kg m² s⁻². " +
          "(b) 746 W = 746 kg m² s⁻³. " +
          "(c) 1.013 × 10⁵ Pa = 1.013 × 10⁵ kg m⁻¹ s⁻².",
          "(a) 2 marks; (b) 1 mark; (c) 2 marks. Allocate part marks for the correct base-unit substitution even if the arithmetic slips."),
        q(5, "Explain what is meant by the least count of a measuring instrument and why a smaller least count is not by itself a guarantee of a better measurement.",
          "The least count is the smallest change in the measured quantity that the instrument can display — 1 mm for a metre scale, 0.1 mm for a vernier calipers, 0.01 mm for a typical screw gauge. " +
          "A smaller least count lowers the reading uncertainty, which is necessary for precision. " +
          "But the total uncertainty also includes contributions from the object and the environment: a screw gauge cannot help if the object is soft and deforms under the jaws, if the temperature changes during measurement, or if the zero error is uncorrected. " +
          "There is also a practical floor: reading 0.01 mm requires a steady hand and a clean instrument. " +
          "Beyond a point, additional digits are noise dressed as precision — which is precisely what significant figures are meant to prevent.",
          "2 marks for the definition with examples; 2 marks for the counterargument; 1 mark for linking to significant figures.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "A rectangular block has length (8.00 ± 0.05) cm, breadth (5.00 ± 0.05) cm and thickness (2.00 ± 0.02) cm, and mass (120.0 ± 0.5) g. Find its volume, density, and the percentage uncertainty in each.",
          "V = 8.00 × 5.00 × 2.00 = 80.0 cm³. " +
          "ΔV/V = 0.05/8.00 + 0.05/5.00 + 0.02/2.00 = 0.00625 + 0.0100 + 0.0100 = 0.0263, i.e. 2.6%. " +
          "ΔV = 0.0263 × 80.0 = 2.1 cm³, so V = (80.0 ± 2.1) cm³. " +
          "ρ = m/V = 120.0/80.0 = 1.50 g cm⁻³. " +
          "Δρ/ρ = 0.5/120.0 + 0.0263 = 0.0042 + 0.0263 = 0.0305, i.e. 3.1%. " +
          "Δρ = 0.0305 × 1.50 = 0.046 g cm⁻³, so ρ = (1.50 ± 0.05) g cm⁻³.",
          "1 mark for V; 2 marks for ΔV/V with all three terms; 1 mark for ρ; 2 marks for Δρ/ρ and the final statement."),
        q(6, "Use dimensional analysis to show that the pressure at a depth h in a liquid of density ρ is of the form p = kρgh, and explain why k must be 1 from physical reasoning rather than from dimensions.",
          "Assume p = k ρᵃ gᵇ hᶜ. " +
          "[p] = [M L⁻¹ T⁻²]; [ρ] = [M L⁻³]; [g] = [L T⁻²]; [h] = [L]. " +
          "So [M L⁻¹ T⁻²] = [Mᵃ L^(−3a+b+c) T^(−2b)]. " +
          "Equating: M: a = 1. T: −2b = −2 ⟹ b = 1. L: −3a + b + c = −1 ⟹ −3 + 1 + c = −1 ⟹ c = 1. " +
          "Hence p = k ρ g h with k dimensionless. " +
          "Dimensions cannot fix k. Physically, pressure at depth arises because the column of liquid of height h and cross-sectional area A has weight ρ A h g, and that weight divided by A is ρgh; the geometry supplies the factor 1, not the dimensions. " +
          "This illustrates exactly the boundary of the method: structure from dimensions, constants from physics.",
          "4 marks for the dimensional derivation; 1 mark for stating k is undetermined; 1 mark for the physical argument."),
        q(6, "A thermometer reads 20.0 °C with an uncertainty of 0.5 °C. Convert to kelvin, state the uncertainty in kelvin, and explain why the percentage uncertainty in temperature is a poor measure when the temperature is expressed in kelvin.",
          "T = 20.0 + 273.15 = 293.2 K. The uncertainty is unchanged by adding a constant: ΔT = 0.5 K. " +
          "So T = (293.2 ± 0.5) K. " +
          "As a percentage: 0.5/293.2 × 100 = 0.17%. " +
          "But that figure is misleading. Temperature in kelvin has an arbitrary zero, so a percentage of it has no physical meaning — doubling 293 K does not double any physical effect, and the same 0.5 K uncertainty at 20 K would be 2.5%. " +
          "For quantities with an arbitrary zero, use the absolute uncertainty, not the percentage. " +
          "Percentages are meaningful only for quantities measured from a true zero, such as length or mass.",
          "2 marks for the conversion; 1 mark for keeping the uncertainty unchanged; 3 marks for the argument about arbitrary zero and the correct recommendation.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Define dimensional formula and dimensional equation. " +
          "(b) Derive the dimensional formulae of: (i) Planck's constant, (ii) the universal gas constant, (iii) the Stefan–Boltzmann constant σ in E = σT⁴ where E is energy per unit area per unit time. " +
          "(c) For each, state one other physical quantity that shares its dimensions, and explain why dimensions alone cannot distinguish them.",
          "(a) The dimensional formula expresses a quantity as a product of powers of the base quantities, written in square brackets, e.g. [M L T⁻²]. A dimensional equation states the equality of dimensions between two quantities or two sides of a relation. " +
          "(b)(i) h = E/ν, so [h] = [M L² T⁻²]/[T⁻¹] = [M L² T⁻¹]. " +
          "(ii) R = PV/(nT), so [R] = [M L⁻¹ T⁻²][L³]/([mol][K]) = [M L² T⁻² mol⁻¹ K⁻¹]. " +
          "(iii) σ = E/T⁴ where E is energy per area per time: [E] = [M L² T⁻²]/([L²][T]) = [M T⁻³]. " +
          "So [σ] = [M T⁻³]/[K⁴] = [M T⁻³ K⁻⁴]. " +
          "(c) Angular momentum shares [M L² T⁻¹] with h. Molar entropy shares [M L² T⁻² mol⁻¹ K⁻¹] with R (both are energy per mole per kelvin). " +
          "The Stefan–Boltzmann constant's dimensions [M T⁻³ K⁻⁴] are shared by no common named quantity, but any combination with those powers would be indistinguishable dimensionally. " +
          "Dimensions are a product structure: they record how many powers of M, L, T, A, K, mol and cd a quantity carries, and nothing more. Two quantities built from the same powers necessarily coincide, even though their physics may be entirely different.",
          "(a) 2 marks. (b) 6 marks, 2 each. (c) 4 marks: 1 for each counterpart, 2 for the explanation.")
        ,
        q(12, "(a) State the rules for determining the number of significant figures in a measurement, with one example of each rule. " +
          "(b) A student reports the speed of light as 299 792 458 m s⁻¹ after measuring it to four significant figures. Explain the error. " +
          "(c) Explain why the accepted value of a constant is not the same kind of number as a measurement, and how this affects significant-figure rules in calculations that mix both.",
          "(a) (i) All non-zero digits are significant — 347 has three. " +
          "(ii) Zeros between non-zero digits are significant — 2005 has four. " +
          "(iii) Leading zeros are not significant — 0.0042 has two. " +
          "(iv) Trailing zeros after a decimal point are significant — 2.500 has four. " +
          "(v) Trailing zeros in a whole number without a decimal point are ambiguous — 1500; write 1.5 × 10³ or 1.50 × 10³. " +
          "(vi) Exact counting numbers and defined constants have unlimited significant figures. " +
          "(b) The reported digits beyond the fourth are not measured — they are copied from the accepted value or produced by the calculator. " +
          "Reporting them claims an experimental precision the student does not have, and the trailing digits will not agree with a genuine four-figure measurement such as 2.998 × 10⁸ m s⁻¹. " +
          "The correct report is 3.00 × 10⁸ m s⁻¹ or 2.998 × 10⁸ m s⁻¹ depending on where the measurement actually stands. " +
          "(c) A measured value carries uncertainty from the instrument and the method; a defined or accepted constant is fixed by convention or by many independent determinations and is treated as exact within the precision quoted. " +
          "In a calculation, an exact constant never limits the significant figures — it does not 'use up' precision the way a measured input does. " +
          "So in C = 2πr, the 2 and the π do not restrict the answer; the measured r does. " +
          "Mistakenly treating a constant as limiting leads students to round correct work down to absurd precision, and treating a measured value as exact leads to invented precision.",
          "(a) 5 marks: 1 mark per rule with a correct example. (b) 3 marks. (c) 4 marks: 2 for the distinction, 2 for the consequence in a calculation.")
      ])
    ]
  },

  /* ------------------------------------------------------------------ PAPER 4 */
  {
    level: "Moderate to challenging",
    time: "2 hours 15 minutes",
    instructions:
      "All questions are compulsory. Marks are shown against each question. Justify every uncertainty calculation and state the rule you are using. " +
      "Use g = 9.8 m s⁻². This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "State the dimensional formula of the universal gas constant.", "[M L² T⁻² mol⁻¹ K⁻¹].", "1 mark."),
        q(1, "Express 10⁻¹⁵ m using a prefix.", "1 fm (femtometre).", "1 mark."),
        q(1, "If Δx/x = 0.02, what is the percentage uncertainty?", "2%.", "1 mark."),
        q(1, "Which has more significant figures: 0.0300 or 3.0 × 10⁻²?", "0.0300 has three; 3.0 × 10⁻² has two.", "1 mark."),
        q(1, "Name the base quantity whose SI unit is the ampere.", "Electric current.", "1 mark."),
        q(1, "What are the dimensions of the product of force and time?", "[M L T⁻¹], the dimension of momentum (impulse).", "1 mark."),
        q(1, "Convert 1 g cm⁻³ into SI units.", "10³ kg m⁻³.", "1 mark."),
        q(1, "Give one quantity that is dimensionally identical to frequency.", "Angular velocity, or radioactive decay rate, or the rate of any periodic process.", "1 mark."),
        q(1, "State the dimensional formula of the Stefan–Boltzmann constant.", "[M T⁻³ K⁻⁴].", "1 mark."),
        q(1, "If a reading is 4.00 and another is 4.000, which is more precise?", "4.000, which is stated to the fourth decimal place (four significant figures).", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Explain why the degree is unsuitable in a formula such as v = ωr.",
          "The relation v = ωr is derived from s = rθ with θ in radians, where arc length equals radius times angle. " +
          "The radian is the dimensionless ratio of two lengths; the degree is an arbitrary subdivision. " +
          "Substituting degrees gives a value too small by a factor of π/180 ≈ 0.01745, so ω must be in rad s⁻¹.",
          "1 mark for the arc-length basis; 1 mark for the quantitative factor."),
        q(2, "Two measurements have fractional uncertainties of 3% and 4%. State the combined fractional uncertainty for their sum and for their product, assuming the maximum-error rule.",
          "Without the actual values, only the product rule can be applied as stated: for a product, the fractional uncertainties add to 7%. " +
          "For a sum, absolute uncertainties add, so the combined fractional uncertainty depends on the sizes of the quantities — you cannot give it from the percentages alone. State this explicitly.",
          "1 mark for 7% for the product; 1 mark for recognising the sum needs absolute values."),
        q(2, "A quantity has dimensions [M L² T⁻³]. Identify two different physical quantities it could represent.",
          "Power and the rate of heat transfer (both energy per unit time). Also the luminosity of a source, or the acoustic power of a sound wave.",
          "1 mark for each valid identification."),
        q(2, "Why does doubling the measurement precision of a length that appears squared in a formula lead to a much larger improvement in the final result than doubling the precision of a length that appears to the first power?",
          "For a quantity involving l², the fractional uncertainty contribution is 2Δl/l, so halving Δl halves that contribution — but it starts from twice the size. " +
          "More precisely, for the squared quantity the contribution to the total is twice as large, so improvements there yield twice the absolute reduction in the total fractional uncertainty. " +
          "In a budget of uncertainties, reduce the largest contributor first.",
          "1 mark for the power rule; 1 mark for the optimisation argument."),
        q(2, "Is the radian a base unit in SI? Justify.",
          "No. The radian is a derived, dimensionless unit: it is defined as the ratio of an arc length to a radius, so its dimensions are [M⁰ L⁰ T⁰] and it is a coherent derived unit in SI. " +
          "It is a named unit precisely because it is convenient, not because it is fundamental.",
          "1 mark for the answer; 1 mark for the dimensional justification.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "Using the maximum-error rule, find the uncertainty in z = x²/y³ given x = 4.0 ± 0.2, y = 2.0 ± 0.1.",
          "z = 16/8 = 2.0. " +
          "Δz/z = 2(0.2/4.0) + 3(0.1/2.0) = 2(0.05) + 3(0.05) = 0.10 + 0.15 = 0.25. " +
          "Δz = 0.25 × 2.0 = 0.50, so z = 2.0 ± 0.5.",
          "1 mark for z; 2 marks for the two contributions and the total; 1 mark awarded only with a unit-free uncertainty."),
        q(3, "Show that the dimensions of the quantity hc, where h is Planck's constant and c the speed of light, are those of energy times length.",
          "[h] = [M L² T⁻¹] and [c] = [L T⁻¹]. " +
          "[hc] = [M L² T⁻¹][L T⁻¹] = [M L³ T⁻²]. " +
          "Energy × length = [M L² T⁻²][L] = [M L³ T⁻²]. They agree. (This is the dimension of angular momentum times velocity, and of the product used in photon-momentum relations.)",
          "1 mark for the dimensions of h; 1 mark for the product; 1 mark for the comparison."),
        q(3, "The period of oscillation of a loaded spring depends on the mass m and the force constant k. Given that k has dimensions [M T⁻²], derive the dependence of T on m and k.",
          "Let T = C mᵃ kᵇ. Then [T] = [Mᵃ][M T⁻²]ᵇ = [M^(a+b) T^(−2b)]. " +
          "Equating: a + b = 0 and −2b = 1, so b = −½ and a = ½. Hence T = C √(m/k).",
          "1 mark for the product assumption; 1 mark for the exponents; 1 mark for the final relation."),
        q(3, "A student claims that a dimensionally correct formula for the volume of a sphere is V = 5r³. Is the claim defensible? Explain.",
          "Dimensionally, [r³] = [L³] and [V] = [L³], so the formula passes the dimensional test. " +
          "It is nevertheless wrong, because the constant must be 4π/3 ≈ 4.19 and the student's 5 is a pure number to which dimensional analysis is blind. " +
          "This is the standard illustration that dimensional consistency is necessary but not sufficient.",
          "1 mark for conceding dimensional correctness; 2 marks for the explanation of why it still fails."),
        q(3, "Express the density of water, 1000 kg m⁻³, in g cm⁻³ and in g L⁻¹.",
          "1000 kg m⁻³ = 1000 × 10³ g / 10⁶ cm³ = 1.0 g cm⁻³. " +
          "Since 1 L = 1000 cm³, 1.0 g cm⁻³ = 1000 g L⁻¹.",
          "1 mark for 1.0 g cm⁻³; 1 mark for 1000 g L⁻¹; 1 mark for correct significant figures."),
        q(3, "Explain why the uncertainty in a difference of two nearly equal measurements can greatly exceed the uncertainty in either measurement.",
          "For z = x − y, the absolute uncertainties add: Δz = Δx + Δy. " +
          "But z itself is small when x ≈ y, so the fractional uncertainty Δz/z becomes large even though Δz is modest. " +
          "With x = 100.0 ± 0.1 and y = 99.0 ± 0.1, z = 1.0 ± 0.2 — a 20% uncertainty produced from two 0.1% measurements. " +
          "Good experimental design avoids differences of large nearly equal quantities.",
          "1 mark for the absolute-error rule; 2 marks for the worked illustration and the design implication.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "The energy E of a particle may depend on its mass m, its speed v and the speed of light c. Using dimensional analysis, show that E ∝ mc² up to a dimensionless function of the ratio v/c.",
          "Assume E = k mᵃ vᵇ cᶜ with k dimensionless. " +
          "[E] = [M L² T⁻²]; [m] = [M]; [v] = [L T⁻¹]; [c] = [L T⁻¹]. " +
          "So [M L² T⁻²] = [Mᵃ L^(b+c) T^(−b−c)]. " +
          "Equating: a = 1; b + c = 2; −b − c = −2, which is the same equation, so the system is underdetermined — b and c are not separately fixed. " +
          "This is the important lesson: because v and c have identical dimensions, dimensional analysis cannot distinguish their powers; it only fixes the combination. " +
          "Writing the result as E = k m c² f(v/c), where f is an arbitrary dimensionless function of the dimensionless ratio v/c, satisfies every dimensional requirement. " +
          "Only relativity can tell us that f(v/c) = 1/√(1 − v²/c²) and the rest energy is mc².",
          "2 marks for the dimensional equations; 2 marks for recognising the degeneracy between v and c; 1 mark for correctly expressing the general solution."),
        q(5, "A metal wire has diameter (0.50 ± 0.01) mm. Find its cross-sectional area with absolute and percentage uncertainty, and explain why the diameter uncertainty is the dominant term in any stress or strain calculation that follows.",
          "r = 0.25 mm, A = πr² = π(0.25)² = 0.196 mm². " +
          "Δr/r = 0.01/0.50 = 0.02 (the diameter uncertainty converts directly to the same fractional radius uncertainty). " +
          "ΔA/A = 2(0.02) = 0.04, i.e. 4%. " +
          "ΔA = 0.04 × 0.196 = 0.0079 mm². " +
          "A = (0.196 ± 0.008) mm², or (2.0 ± 0.1) × 10⁻⁷ m². " +
          "Because area enters stress (F/A) and strain calculations, a 4% area uncertainty propagates into every derived modulus. " +
          "The squared dependence doubles the diameter's fractional contribution, so a wire diameter must be measured with a screw gauge, not a scale.",
          "2 marks for A; 2 marks for the fractional and absolute uncertainty; 1 mark for the propagation argument."),
        q(5, "The SI second was once defined by the Earth's rotation and is now defined by the caesium hyperfine transition. Explain the reason for the change and its significance for precision measurement.",
          "The Earth's rotation is a poor clock. The length of the day varies with tides, seasonal redistribution of mass, earthquakes and long-term tidal braking; it is also not a single well-defined interval, since it must be averaged over years. " +
          "Atomic transitions, by contrast, are identical for every atom of the same isotope anywhere in the universe, are unaffected by local conditions, and have extremely narrow linewidths. " +
          "Fixing Δν(Cs) = 9 192 631 770 Hz exactly makes the second reproducible to better than one part in 10¹⁵ with modern fountains. " +
          "The significance is that the second became the most precisely realised unit, and other units are now defined through it: the metre through the speed of light, the ampere through the charge, the kilogram through the Planck constant. " +
          "Precision measurement depends on having at least one unit whose definition is unconditional and universal.",
          "2 marks for the problems with the rotation-based definition; 2 marks for the atomic advantage; 1 mark for the consequence that other units now trace back to the second."),
        q(5, "A measurement of g with a pendulum gives 9.75, 9.81, 9.79, 9.83 and 9.72 m s⁻². Compute the mean, the mean absolute error, and the percentage error. The accepted value is 9.81 m s⁻². Comment on accuracy and precision.",
          "Mean = (9.75 + 9.81 + 9.79 + 9.83 + 9.72)/5 = 48.90/5 = 9.78 m s⁻². " +
          "Deviations: 0.03, 0.03, 0.01, 0.05, 0.06; sum = 0.18; mean absolute error = 0.036 ≈ 0.04 m s⁻². " +
          "Percentage error of the mean against 9.81: 0.03/9.81 × 100 ≈ 0.3%. " +
          "The readings span 9.72 to 9.83, a spread of 0.11, with a mean absolute deviation of 0.04 — reasonably precise. " +
          "The mean is within 0.03 of the accepted value, so the set is also accurate. " +
          "Note that the accepted value lies inside the range, and the four-deviation pattern shows no systematic drift.",
          "2 marks for the mean and deviations; 1 mark for the percentage error; 2 marks for the accuracy/precision analysis."),
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "A cylindrical vessel is measured as height (15.0 ± 0.1) cm and internal diameter (6.00 ± 0.05) cm, and is filled with a liquid of mass (400 ± 4) g. Find the density of the liquid with its uncertainty and state which measurement dominates.",
          "V = πd²h/4 = π(6.00)²(15.0)/4 = π × 36.0 × 15.0/4 = 424.1 cm³. " +
          "ρ = m/V = 400/424.1 = 0.943 g cm⁻³. " +
          "Δd/d = 0.05/6.00 = 0.00833; 2Δd/d = 0.0167. Δh/h = 0.1/15.0 = 0.00667. Δm/m = 4/400 = 0.0100. " +
          "Δρ/ρ = 0.0100 + 0.0167 + 0.00667 = 0.0334, i.e. 3.3%. " +
          "Δρ = 0.0334 × 0.943 = 0.031 g cm⁻³. " +
          "ρ = (0.94 ± 0.03) g cm⁻³. The diameter dominates at 0.0167 of the 0.0334 total, followed by the mass.",
          "1 mark for V; 1 for ρ; 3 for the three fractional terms with the doubling of Δd/d; 1 for the final statement and the identification of the dominant term."),
        q(6, "Explain the principle of dimensional homogeneity in full, and use it to examine the equation P = ρv²/2 + ρgh for the pressure in a flowing liquid.",
          "The principle states that in any physically meaningful equation every additive term must have the same dimensions, and both sides must agree; quantities with different dimensions cannot be added or equated. " +
          "Check each term. [P] = [M L⁻¹ T⁻²]. " +
          "[ρv²/2] = [M L⁻³][L² T⁻²] = [M L⁻¹ T⁻²]. " +
          "[ρgh] = [M L⁻³][L T⁻²][L] = [M L⁻¹ T⁻²]. " +
          "All three terms share the dimension of pressure, so the equation is dimensionally homogeneous. " +
          "Moreover the dimensionless ½ is invisible to the method: dimensions cannot confirm that the coefficient in the kinetic term is exactly ½ rather than 1, though Bernoulli's equation does give ½. " +
          "So the check confirms the structure — pressure, dynamic pressure and hydrostatic head all being pressures — and confirms nothing about the constants.",
          "2 marks for the principle; 3 marks for checking all three terms; 1 mark for the observation about the constant."),
        q(6, "A student measures the same length with three instruments: a metre scale (least count 1 mm), a vernier calipers (0.1 mm) and a screw gauge (0.01 mm), obtaining 12.5 cm, 12.48 cm and 12.478 cm. " +
          "Comment on the three results, explain why quoting all three to five decimal places would be wrong, and state which result should be reported and how.",
          "Each result extends to the precision its instrument supports: 12.5 cm to a tenth of a centimetre, 12.48 cm to a hundredth, 12.478 cm to a thousandth. " +
          "These are consistent with one another, since the intervals overlap — the coarser reading is compatible with the finer. " +
          "Quoting all three as 12.50000, 12.48000 and 12.47800 cm would claim that each instrument measured to 10⁻⁵ cm, which none can do; the trailing zeros are invented. " +
          "The best estimate uses the finest instrument, but only if its zero error has been corrected and the object is rigid enough for the finer jaws. " +
          "The result should be reported as 12.478 cm with an uncertainty of about 0.005 cm from the least count, i.e. (12.478 ± 0.005) cm, and cross-checked against the vernier reading for consistency. " +
          "If the three instruments disagree by more than their uncertainties, the disagreement is itself evidence of a systematic error and must be investigated, not averaged away.",
          "2 marks for characterising the three precisions; 2 marks for the invented-precision argument; 2 marks for the reporting recommendation and the consistency check.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Derive the dimensional formula of the coefficient of viscosity η and of surface tension S. " +
          "(b) Show, using dimensions, that the terminal velocity of a small sphere falling through a viscous liquid can be written v = k r²(ρ − σ)g/η, where r is the radius, ρ the sphere's density and σ the liquid's density. " +
          "(c) State why the constant k cannot be found by this method and what its true value is if you know it.",
          "(a) η: from F = ηA(dv/dx), [η] = [M L T⁻²]/([L²][T⁻¹]) = [M L⁻¹ T⁻¹]. " +
          "S: from F = SL, [S] = [M L T⁻²]/[L] = [M T⁻²]. " +
          "(b) The candidate relation has v = k r²(ρ − σ)g/η. Check the right side dimensionally. " +
          "[r²] = [L²]; [Δρ] = [M L⁻³]; [g] = [L T⁻²]; [η] = [M L⁻¹ T⁻¹]. " +
          "Product: [L²][M L⁻³][L T⁻²]/[M L⁻¹ T⁻¹] = [M L⁰ T⁻²]/[M L⁻¹ T⁻¹] = [L¹ T⁻¹]. " +
          "This is the dimension of velocity, so the relation is dimensionally admissible. " +
          "Note that the method cannot tell us whether the factor is r² or r, because r² is forced by matching the powers; and it cannot tell us whether the density difference is (ρ − σ) or ρ alone — both carry [M L⁻³], so both pass. That is a genuine blind spot. " +
          "(c) The constant k is dimensionless, and dimensional analysis is blind to pure numbers. Stokes' law gives k = 2/9, which comes from solving the fluid equations, not from dimensions. " +
          "A student who reports k from dimensions alone is guessing.",
          "(a) 4 marks, 2 each. (b) 5 marks: 2 for the dimension table, 2 for the combination, 1 for the observation that (ρ − σ) versus ρ cannot be distinguished. (c) 3 marks.")
        ,
        q(12, "(a) Explain what is meant by the uncertainty of a measurement and distinguish it from an error. " +
          "(b) A length is measured as (25.0 ± 0.2) cm and a time as (5.0 ± 0.1) s. Compute the speed and its uncertainty, using the maximum-error rule, and then recompute using the quadrature rule. Compare the two results. " +
          "(c) Which rule should a student use in a CBSE examination, and why does the other rule exist?",
          "(a) An error is the difference between a measured value and the true value — a specific, unknown quantity. Uncertainty is a statement about the range within which that error is expected to lie, based on the instrument and the method. " +
          "Errors are what actually happened; uncertainty is our honest estimate of how large the error might be. We can never know the error exactly, which is why we report uncertainty instead. " +
          "(b) v = l/t = 25.0/5.0 = 5.00 cm s⁻¹. " +
          "Maximum-error rule: Δv/v = Δl/l + Δt/t = 0.2/25.0 + 0.1/5.0 = 0.008 + 0.020 = 0.028. " +
          "Δv = 0.028 × 5.00 = 0.14 cm s⁻¹, so v = (5.00 ± 0.14) cm s⁻¹. " +
          "Quadrature rule: Δv/v = √(0.008² + 0.020²) = √(0.000064 + 0.000400) = √0.000464 = 0.0215. " +
          "Δv = 0.0215 × 5.00 = 0.108 cm s⁻¹, so v = (5.00 ± 0.11) cm s⁻¹. " +
          "The quadrature result is about 23% smaller. The maximum-error rule assumes both errors conspire to the same side, which is the worst case; quadrature assumes independence, which is the typical case. " +
          "(c) CBSE expects the maximum-error rule, because it is unambiguous, teachable without statistics, and always conservative. " +
          "Quadrature exists because adding errors linearly systematically overstates combined uncertainty, and experimental science needs a realistic figure: when errors are independent and random, they partly cancel on average, and the correct combination is in quadrature. " +
          "A student should use the maximum-error rule in the examination and understand that it is a bound, not a prediction.",
          "(a) 3 marks. (b) 6 marks: 1 for v, 2 for the maximum-error result, 2 for the quadrature result, 1 for the comparison. (c) 3 marks.")
      ])
    ]
  },

  /* ------------------------------------------------------------------ PAPER 5 */
  {
    level: "Mixed examination-level practice",
    time: "2 hours 15 minutes",
    instructions:
      "All questions are compulsory. This paper mixes all topics of the chapter at examination difficulty. Marks are shown against each question. " +
      "State units, significant figures and the uncertainty rule you use. Use g = 9.8 m s⁻². This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "The dimension of which quantity is [M L² T⁻¹]?", "Angular momentum (and Planck's constant, and action).", "1 mark."),
        q(1, "Write 7 500 000 in scientific notation with three significant figures.", "7.50 × 10⁶.", "1 mark."),
        q(1, "Give the SI unit of solid angle.", "The steradian (sr), a dimensionless derived unit.", "1 mark."),
        q(1, "What is the fractional uncertainty if the percentage uncertainty is 0.5%?", "5 × 10⁻³.", "1 mark."),
        q(1, "State the number of significant figures in 1.0080.", "Five.", "1 mark."),
        q(1, "Express 1 µm in metres.", "10⁻⁶ m.", "1 mark."),
        q(1, "Is work dimensionally distinguishable from torque?", "No. Both are [M L² T⁻²].", "1 mark."),
        q(1, "Name the unit of pressure in the CGS system.", "The barye, or dyne cm⁻².", "1 mark."),
        q(1, "What is the effect on percentage uncertainty of squaring a measured quantity?", "It doubles the percentage uncertainty.", "1 mark."),
        q(1, "Can a dimensionally wrong equation ever be physically correct?", "No. Dimensional inconsistency is conclusive evidence of error.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "The density of a material is measured as 2.70 g cm⁻³ with a relative uncertainty of 1.5%. Express the density in kg m⁻³ with its absolute uncertainty.",
          "2.70 g cm⁻³ = 2.70 × 10³ kg m⁻³ = 2700 kg m⁻³. " +
          "1.5% of 2700 = 41 kg m⁻³. So ρ = (2.70 ± 0.04) × 10³ kg m⁻³.",
          "1 mark for the conversion; 1 mark for the uncertainty computed from the relative value."),
        q(2, "Explain the difference between the least count of an instrument and its zero error.",
          "The least count is the smallest value the instrument can resolve — a property of its scale. " +
          "The zero error is the reading it shows when it should read zero — a fault in its adjustment. " +
          "The least count sets the size of the unavoidable reading uncertainty; the zero error introduces a systematic offset that must be corrected.",
          "1 mark for each definition; award the second mark for noting one is random-ish precision and the other is systematic."),
        q(2, "Why are prefixes not used with the kilogram in the same way as with the gram?",
          "The kilogram is the base unit, and it already contains the prefix kilo. Attaching another prefix would give a double prefix such as mkg. " +
          "Multiples and submultiples of mass are therefore formed from the gram: milligram, microgram, megagram (tonne).",
          "1 mark for the double-prefix reason; 1 mark for the gram-based practice."),
        q(2, "A quantity y depends on x as y = x³. If x is reduced by 2%, by what percentage does y change?",
          "For a power law, Δy/y = 3(Δx/x) = 3(−2%) = −6%. The quantity falls by about 6%.",
          "1 mark for applying the power rule; 1 mark for the sign and interpretation."),
        q(2, "State one reason why a defined constant of nature is a better basis for a unit than a physical artefact.",
          "An artefact can be damaged, can change mass by adsorption or wear, and exists in one place, so all other laboratories must compare against copies with added uncertainty. " +
          "A constant of nature is identical everywhere and its value is fixed exactly by definition, so any sufficiently precise experiment realises the unit independently.",
          "1 mark for the artefact's defects; 1 mark for the universality of the constant.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "A cube has side (3.00 ± 0.03) cm and mass (81.0 ± 0.5) g. Find its density and the percentage uncertainty.",
          "V = 27.0 cm³; ρ = 81.0/27.0 = 3.00 g cm⁻³. " +
          "ΔV/V = 3(0.03/3.00) = 3(0.01) = 0.03. Δρ/ρ = 0.5/81.0 + 0.03 = 0.0062 + 0.03 = 0.036, i.e. 3.6%.",
          "1 mark for V; 1 mark for ρ; 1 mark for combining the cube rule and the mass term."),
        q(3, "Find the dimensional formula of the quantity (pressure × volume)/temperature and identify what it represents physically.",
          "[M L⁻¹ T⁻²][L³]/[K] = [M L² T⁻² K⁻¹]. " +
          "This is energy per kelvin — the dimension of entropy, and of heat capacity. Dividing by amount of substance would give the molar heat capacity.",
          "1 mark for the dimensional product; 1 mark for the simplification; 1 mark for the physical identification."),
        q(3, "Show that 1 N m⁻² and 1 J m⁻³ have the same dimensions, and explain what this coincidence means.",
          "[N m⁻²] = [M L T⁻²][L⁻²] = [M L⁻¹ T⁻²]. " +
          "[J m⁻³] = [M L² T⁻²][L⁻³] = [M L⁻¹ T⁻²]. Identical. " +
          "Both are energy densities, which is why pressure and energy density are numerically interchangeable — a fact used throughout fluid mechanics and thermodynamics.",
          "1 mark each for the two derivations; 1 mark for the interpretation."),
        q(3, "A measurement is quoted as 9.8 ± 0.2 m s⁻². Find the percentage uncertainty, and state the result if the accepted value is 9.81 m s⁻².",
          "Percentage uncertainty = 0.2/9.8 × 100 = 2.0%. " +
          "The accepted value 9.81 lies within the interval 9.6 to 10.0, so the measurement is consistent with the accepted value at the stated uncertainty. " +
          "The measurement is not precise enough to distinguish 9.8 from 9.81, and cannot be claimed to have 'measured' the second decimal place.",
          "1 mark for 2.0%; 1 mark for the interval comparison; 1 mark for the precision comment."),
        q(3, "Give three examples of physical quantities that are dimensionless and explain in each case why the units cancel.",
          "Relative density: ratio of two densities, [M L⁻³]/[M L⁻³] = 1. " +
          "Refractive index: ratio of two speeds, [L T⁻¹]/[L T⁻¹] = 1. " +
          "Strain: change in length divided by original length, [L]/[L] = 1.",
          "1 mark per example with a correct cancellation."),
        q(3, "Convert 0.5 g cm⁻³ into kg m⁻³ and into g L⁻¹.",
          "0.5 g cm⁻³ = 0.5 × 10³ kg m⁻³ = 500 kg m⁻³. " +
          "0.5 g cm⁻³ = 0.5 g per (10⁻³ L) = 500 g L⁻¹.",
          "1 mark for 500 kg m⁻³; 1 mark for 500 g L⁻¹; 1 mark for consistent significant figures.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "The refractive index of a medium is found from n = sin i / sin r, with i = (45.0 ± 0.5)° and r = (30.0 ± 0.5)°. Explain why you cannot simply add the percentage uncertainties of i and r to find the uncertainty in n, and outline the correct approach.",
          "The angles enter through trigonometric functions, not as simple products or powers. " +
          "The fractional uncertainty of sin i is not the fractional uncertainty of i — it is governed by the derivative: d(sin i)/di = cos i, so Δ(sin i) = cos i × Δi, where Δi must be in radians, not degrees. " +
          "For i = 45.0° ± 0.5°: Δi = 0.5° = 8.73 × 10⁻³ rad, cos 45° = 0.707, so Δ(sin i) = 0.707 × 8.73 × 10⁻³ = 6.17 × 10⁻³, and sin i = 0.707, giving a fractional uncertainty of 0.87%. " +
          "For r = 30.0° ± 0.5°: Δr = 8.73 × 10⁻³ rad, cos 30° = 0.866, so Δ(sin r) = 7.56 × 10⁻³, and sin r = 0.500, giving 1.51%. " +
          "Only after converting each angular uncertainty to an uncertainty in its sine can the product rule be applied: Δn/n = 0.87% + 1.51% = 2.4%. " +
          "The crucial step is that the sensitivity depends on the angle — a degree of error matters far more near 90° than near 0°.",
          "2 marks for identifying the trigonometric difficulty; 2 marks for the derivative approach with radians; 1 mark for the combined 2.4%."),
        q(5, "Show dimensionally that the period of a satellite in a circular orbit of radius r around a planet of mass M is T = k√(r³/GM).",
          "Assume T = k rᵃ Gᵇ Mᶜ. " +
          "[T] = [T]; [r] = [L]; [G] = [M⁻¹ L³ T⁻²]; [M] = [M]. " +
          "So [T] = [M^(−b+c) L^(a+3b) T^(−2b)]. " +
          "Equating: M: −b + c = 0 ⟹ c = b. L: a + 3b = 0. T: −2b = 1 ⟹ b = −½. " +
          "Then c = −½ and a = −3b = 3/2. " +
          "Hence T = k r^(3/2) (GM)^(−1/2) = k √(r³/GM). Dimensional analysis fixes the exponent 3/2 exactly, which is Kepler's third law, and leaves only k = 2π undetermined.",
          "1 mark for the assumption; 2 marks for the three equations; 1 mark for the solution; 1 mark for identifying the result as Kepler's third law."),
        q(5, "A student reports a force as 25.0 N with an uncertainty of 0.15 N. Express this as a percentage uncertainty, compare it with the precision needed to distinguish 25.0 N from 25.1 N, and comment.",
          "Percentage uncertainty = 0.15/25.0 × 100 = 0.6%. " +
          "The absolute uncertainty 0.15 N exceeds the difference 0.1 N, so the measurement cannot distinguish 25.0 N from 25.1 N. " +
          "To resolve that difference the student would need an uncertainty comfortably below 0.1 N — at most about 0.03 N for a convincing distinction (a three-to-one ratio of difference to uncertainty is a common working rule). " +
          "The reported value therefore supports only two reliable significant figures in the sense of discrimination: 25 N rather than 25.0 N. " +
          "This is the practical meaning of significant figures — they mark the last digit you can defend.",
          "1 mark for 0.6%; 2 marks for comparing uncertainty with the difference; 2 marks for the precision recommendation."),
        q(5, "Explain why the same physical quantity can have different numerical values in different unit systems while its dimensional formula remains unchanged, using force as an example.",
          "Dimensions describe the *kind* of quantity — how it is built from M, L and T — and are properties of the physical relation, not of the units chosen. " +
          "Force is always [M L T⁻²] because it is always mass times acceleration. " +
          "The size of the unit differs: 1 N = 1 kg m s⁻² while 1 dyne = 1 g cm s⁻². Since 1 kg = 10³ g and 1 m = 10² cm, one newton is 10⁵ dyne. " +
          "So a force of 1 N is 10⁵ dyne — same physical push, different numbers, same dimension. " +
          "The conversion identity n₁u₁ = n₂u₂ captures exactly this: the number changes inversely with the size of the unit, and the product is invariant.",
          "2 marks for the dimension/unit distinction; 2 marks for the newton–dyne computation; 1 mark for stating the invariance n₁u₁ = n₂u₂.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "A wire of length (2.000 ± 0.005) m and diameter (0.400 ± 0.004) mm is stretched by a force of (50.0 ± 0.5) N and extends by (0.50 ± 0.01) mm. Find Young's modulus with its percentage uncertainty, and identify the dominant source.",
          "A = πd²/4 = π(0.400 × 10⁻³)²/4 = π × 1.60 × 10⁻⁷/4 = 1.257 × 10⁻⁷ m². " +
          "Stress = F/A = 50.0/1.257 × 10⁻⁷ = 3.98 × 10⁸ Pa. " +
          "Strain = Δl/l = (0.50 × 10⁻³)/2.000 = 2.50 × 10⁻⁴. " +
          "Y = stress/strain = 3.98 × 10⁸/2.50 × 10⁻⁴ = 1.59 × 10¹² Pa. " +
          "Fractional uncertainties: ΔF/F = 0.010; 2Δd/d = 2(0.010) = 0.020; ΔΔl/Δl = 0.020; Δl₀/l₀ = 0.0025. " +
          "ΔY/Y = 0.010 + 0.020 + 0.020 + 0.0025 = 0.0525, i.e. 5.3%. " +
          "Y = (1.59 ± 0.08) × 10¹² Pa. The diameter and the extension tie for dominance at 2.0% each.",
          "2 marks for A and the stress; 1 for the strain; 1 for Y; 2 for the four-term uncertainty budget with the doubling noted."),
        q(6, "The density of an irregular solid is to be found. Describe two independent methods, state the main uncertainty in each, and say which you would trust and why.",
          "Method one — geometry. If the solid can be shaped or is roughly regular, measure its dimensions and compute the volume geometrically, then divide the mass by the volume. " +
          "The main uncertainty is in the linear measurement, and it is amplified if the volume depends on a cubed dimension: 3Δl/l. " +
          "Method two — displacement. Suspend the solid in a measuring cylinder partly filled with water and record the rise in level. " +
          "The main uncertainty is the resolution of the cylinder: a 100 cm³ cylinder graduated in 1 cm³ gives ±0.5 cm³, which is 5% of a 10 cm³ solid and 0.5% of a 100 cm³ solid. " +
          "Other issues: the solid must not absorb water, must sink, and must be fully submerged without trapping air; surface tension at the meniscus adds a small systematic effect. " +
          "I would trust the displacement method for an irregular solid of reasonable volume, because it needs no assumption about shape, and its uncertainty can be estimated directly. " +
          "For a small or porous solid, geometry or a pycnometer would be preferable. " +
          "The honest answer is that the better method depends on the size and porosity of the object, and that both should be tried and compared as a check.",
          "2 marks per method with its dominant uncertainty; 1 mark for the systematic issues; 1 mark for a reasoned preference."),
        q(6, "Explain, with the help of one example each, the four limitations of dimensional analysis stated in the syllabus.",
          "Limitation one — no dimensionless constants. Deriving T = k√(l/g) for a pendulum never yields k = 2π, because a pure number has no dimensions to match. " +
          "Limitation two — no sums or differences, and no trigonometric, exponential or logarithmic functions. Dimensional analysis cannot decide whether a formula needs sin θ or tan θ, or whether a term should be added or subtracted, because such functions take dimensionless arguments and carry no dimensional signal. " +
          "Limitation three — it cannot distinguish quantities of the same dimension. Work and torque both have [M L² T⁻²]; frequency, angular velocity and decay rate all have [T⁻¹]. A formula confusing them passes every check. " +
          "Limitation four — it can refute but never confirm. A dimensionally inconsistent equation is certainly wrong, but a consistent one may still be wrong by a factor, a sign or a missing term, as V = 5r³ demonstrates. " +
          "The correct use of the method is as a filter and a guide: it eliminates impossible formulas and suggests plausible structures, and then physics — experiment or derivation — supplies the constants.",
          "1.5 marks per limitation with a valid illustration; award 6 only if all four are present with distinct examples.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Describe how you would determine the density of a small, irregular, water-insoluble metal sample, stating every measurement, its instrument, and the uncertainty you assign. " +
          "(b) Derive the expression for the percentage uncertainty in the density in terms of your measurements. " +
          "(c) Estimate the numerical percentage uncertainty for a 20 mm³ sample of density 8.0 g cm⁻³, using plausible instrument uncertainties, and comment on whether the result is useful. " +
          "(d) Suggest one improvement.",
          "(a) Measure mass on a balance of resolution 0.001 g, giving m with Δm = 0.001 g. " +
          "Measure volume by displacement in a 10 cm³ measuring cylinder graduated in 0.1 cm³, or better a burette, giving V with ΔV from the meniscus reading, conservatively 0.1 cm³ for two readings (initial and final), so ΔV = 0.14 cm³ if independent. " +
          "Take the temperature to ensure the water density is known, and ensure the sample is dry before weighing and free of air bubbles when immersed. " +
          "(b) ρ = m/V, so Δρ/ρ = Δm/m + ΔV/V, and Δρ = ρ(Δm/m + ΔV/V). " +
          "(c) For V = 20 mm³ = 0.020 cm³ and ρ = 8.0 g cm⁻³, m = ρV = 0.16 g. " +
          "Δm/m = 0.001/0.16 = 0.00625. ΔV/V = 0.14/0.020 = 7.0. " +
          "Δρ/ρ = 0.00625 + 7.0 ≈ 7.0, i.e. 700%. " +
          "The result is useless: the density is indeterminate because the volume uncertainty is seven times the volume itself. The displacement method fails for samples this small. " +
          "(d) Use a method whose resolution matches the sample: measure the volume by the rise in a narrow-bore burette, or use several identical samples and divide, or determine the density by weighing in air and in water (Archimedes) with a balance of 0.001 g resolution, which removes the volumetric step entirely. " +
          "The general lesson: choose the instrument whose least count is small compared with the quantity, not merely small in absolute terms.",
          "(a) 4 marks: 2 for the mass and volume method with instruments, 2 for the uncertainties and precautions. (b) 2 marks. (c) 4 marks: 2 for the numbers, 2 for the interpretation. (d) 2 marks.")
        ,
        q(12, "(a) State the seven SI base quantities, their units and symbols. " +
          "(b) Express the following in base SI units, showing the working: (i) 1 kWh, (ii) 1 atmosphere, (iii) 1 poise (0.1 Pa s), (iv) 1 ångström. " +
          "(c) Explain why the number of base quantities is a choice rather than a fact of nature.",
          "(a) Length — metre, m; mass — kilogram, kg; time — second, s; electric current — ampere, A; thermodynamic temperature — kelvin, K; amount of substance — mole, mol; luminous intensity — candela, cd. " +
          "(b)(i) 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J = 3.6 × 10⁶ kg m² s⁻². " +
          "(ii) 1 atm = 1.013 × 10⁵ Pa = 1.013 × 10⁵ kg m⁻¹ s⁻². " +
          "(iii) 1 poise = 0.1 Pa s = 0.1 kg m⁻¹ s⁻¹ = 1 × 10⁻¹ kg m⁻¹ s⁻¹. " +
          "(iv) 1 Å = 1 × 10⁻¹⁰ m. " +
          "(c) The base set is a human convention chosen for convenience, not a discovery about the universe. " +
          "Any complete set of independent quantities can serve: a system could take charge instead of current as base, and the ampere would become a derived unit (C s⁻¹). " +
          "What is fixed by nature is the number of independent dimensions needed to describe a given domain — mechanics needs three (M, L, T), electromagnetism adds one more, thermodynamics and chemistry add temperature and amount. " +
          "The choice is made so that the resulting units are practical in size and the defining relations are simple. " +
          "That is why the radian, though useful, is not a base unit: it is dimensionless, so it adds no independent direction to the space of dimensions.",
          "(a) 4 marks, half a mark per correct triple. (b) 4 marks, 1 each. (c) 4 marks: 2 for the conventional nature, 2 for the point about independent dimensions.")
      ])
    ]
  }
];
