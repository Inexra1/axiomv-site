export const chapter = {
  id: "physics-01",
  subject: "physics",
  title: "Units and Measurements",
  intro:
    "Physics begins with a question that sounds simple and is not: how do you say how big something is? " +
    "Every number in physics is a promise — a promise that someone else, anywhere, measuring the same thing, " +
    "would get a compatible answer. This chapter builds the system that makes that promise keepable: agreed units, " +
    "honest significant figures, a way to state how unsure a measurement is, and dimensional analysis, which lets you " +
    "check and even derive equations without solving them.",
  why:
    "Almost every mark lost in Class 11 physics is lost in the last line: a dropped unit, a wrongly rounded answer, " +
    "an equation used in the wrong units. The habits here — carry units, round once at the end, state uncertainty, " +
    "check dimensions — transfer to every later chapter. Dimensional analysis also answers questions you cannot yet " +
    "solve: it tells you that the time period of a pendulum cannot depend on its mass, before you know any dynamics.",
  prereq: [
    "Class 9–10 ideas of physical quantities, and simple unit conversions (km to m, g to kg).",
    "Powers of ten and scientific notation: 3.2 × 10⁴ means 32 000.",
    "Basic algebra: rearranging equations and substituting values.",
    "Area and volume of simple shapes (rectangle, circle, cylinder, sphere)."
  ],
  objectives: [
    "Explain why a measurement requires both a number and a unit, and why standards must be reproducible.",
    "Write any physical quantity in SI base units and express derived units in terms of them.",
    "Use prefixes and scientific notation correctly, including in unit conversions.",
    "Apply the significant-figure rules to a measured value and to the result of a calculation.",
    "Combine uncertainties for sums, differences, products, quotients and powers.",
    "Write the dimensional formula of a derived quantity, including quantities involving current, temperature and amount of substance.",
    "Use dimensional analysis to check an equation, to derive a relation up to a constant, and to convert between unit systems.",
    "State clearly what dimensional analysis cannot do."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for Chapter 1 lists: need for measurement; units and systems of units; SI units, fundamental and derived units; significant figures; determining the uncertainty in a result; dimensions of physical quantities; dimensional analysis and its applications. " +
    "The current NCERT textbook edition has removed the detailed treatment of accuracy and precision of measuring instruments, and the treatment of errors and their propagation as a separate section. " +
    "Because CBSE still asks you to determine the uncertainty in a result, this lesson teaches uncertainty combination fully (Sections 4 and 8) and treats vernier calipers, screw gauge and least count as clearly-labelled supplementary background (Section 3), which you may still need for practical work. Check the current syllabus wording with your teacher before an examination.",
  readMinutes: 34,

  sections: [
    {
      id: "need",
      topic: "Need for measurement and systems of units",
      title: "Need for measurement and systems of units",
      body: `
{{figure:unit-idea}}
A **physical quantity** is anything that can be measured and given a numerical value with a unit: length, mass, time, current, temperature, luminous intensity, amount of substance, and everything built from them.

## The two parts of every measurement
A measurement has a numerical value and a unit, and neither alone means anything.

= measurement = numerical value × unit

Saying "the rod is 2.4" is not a measurement. Saying "the rod is 2.4 metres" is. Saying "metres" alone is also not one. This is why every answer you write in an examination should carry its unit; a number without a unit is a guess about a scale you never named.

## Why a standard is unavoidable
Two people can each measure a length only if they share a rule for what "one unit" means. Historically the rule was a physical object — a metal bar in Paris for the metre, a platinum cylinder for the kilogram. Objects fail: they corrode, they change with temperature, and they can be lost. Modern standards are instead **defined by fixed numerical values of constants of nature**, so that anyone with the right apparatus anywhere can realise the unit.

>> A unit is not an object but an agreement. The agreement must be reproducible by anyone, anywhere, at any time — that is the whole requirement.

## Systems of units
A **system of units** chooses a set of base quantities and a base unit for each, then defines all other units from them.

| System | Length | Mass | Time | Where it is used today |
| CGS | centimetre | gram | second | Some older texts, astronomy |
| FPS | foot | pound | second | Older engineering texts |
| MKS | metre | kilogram | second | Superseded by SI |
| SI | metre | kilogram | second | Everywhere: science, industry, trade |

**SI** — the *Système International d'Unités* — is the modern form of the metric system. It is maintained by the BIPM and used worldwide, which is exactly the point: one set of units means one set of formulas, and no conversion errors between laboratories.

## Fundamental and derived quantities
- **Fundamental (base) quantities** are the independent ones the system chooses. SI chooses seven.
- **Derived quantities** are defined from the base quantities by multiplication or division: speed is length divided by time, density is mass divided by volume.

> Keep this distinction sharp: a derived quantity is not less important, it is simply *not independent*. If you know the base quantities in a formula, you know everything dimensional about the result.

## Why measurement always involves a comparison
Nothing is measured "in itself". A measurement is a comparison: this rod against the metre, this mass against the kilogram. Every measurement therefore inherits the imperfection of the comparison — the finite precision of the scale, the steadiness of the hand, the constancy of the temperature. That is why the second half of this chapter is about honest numbers rather than just correct ones.
`
    },
    {
      id: "si-units",
      topic: "SI base units and derived units",
      title: "SI units: base units, derived units and prefixes",
      body: `
{{figure:si-system}}
The SI rests on seven base units. Learn them as a block, including the symbols — case matters, and examiners notice.

## The seven SI base quantities

| Base quantity | Base unit | Symbol |
| Length | metre | m |
| Mass | kilogram | kg |
| Time | second | s |
| Electric current | ampere | A |
| Thermodynamic temperature | kelvin | K |
| Amount of substance | mole | mol |
| Luminous intensity | candela | cd |

## How the units are defined now
Since 2019 the SI is built on seven **defining constants** whose values are fixed exactly by definition. The unit is then realised experimentally from the constant.

| Constant | Symbol | Fixed value | It defines |
| Speed of light in vacuum | c | 299 792 458 m s⁻¹ exactly | the metre |
| Caesium hyperfine frequency | Δν(Cs) | 9 192 631 770 Hz exactly | the second |
| Planck constant | h | 6.626 070 15 × 10⁻³⁴ J s exactly | the kilogram |
| Elementary charge | e | 1.602 176 634 × 10⁻¹⁹ C exactly | the ampere |
| Boltzmann constant | k | 1.380 649 × 10⁻²³ J K⁻¹ exactly | the kelvin |
| Avogadro constant | N_A | 6.022 140 76 × 10²³ mol⁻¹ exactly | the mole |
| Luminous efficacy | K_cd | 683 lm W⁻¹ exactly | the candela |

>>> You are not expected to memorise this table for an examination. You are expected to understand the *idea*: units are now defined by constants, not by metal objects, so they no longer drift and do not depend on where you are.

## Derived units
Derived units are formed by multiplying and dividing base units.

| Quantity | Relation | SI unit | Unit symbol |
| Speed, velocity | length ÷ time | metre per second | m s⁻¹ |
| Acceleration | velocity ÷ time | metre per second squared | m s⁻² |
| Force | mass × acceleration | newton | N = kg m s⁻² |
| Work, energy | force × distance | joule | J = N m = kg m² s⁻² |
| Power | energy ÷ time | watt | W = J s⁻¹ = kg m² s⁻³ |
| Pressure, stress | force ÷ area | pascal | Pa = N m⁻² = kg m⁻¹ s⁻² |
| Frequency | 1 ÷ time | hertz | Hz = s⁻¹ |
| Electric charge | current × time | coulomb | C = A s |
| Electric potential difference | energy ÷ charge | volt | V = J C⁻¹ = kg m² s⁻³ A⁻¹ |
| Electrical resistance | potential difference ÷ current | ohm | Ω = V A⁻¹ |
| Capacitance | charge ÷ potential difference | farad | F = C V⁻¹ |

Some SI units are given special names: newton, pascal, joule, watt, coulomb, volt, ohm, farad, henry, tesla, weber, siemens, becquerel, gray, sievert, katal, lumen, lux. The **radian** and **steradian** are special: they are dimensionless ratios, so their units carry no dimension at all.

## Prefixes
Prefixes are powers of ten attached to a unit. They change the size of the unit, never the quantity.

| Prefix | Symbol | Factor | Prefix | Symbol | Factor |
| tera | T | 10¹² | milli | m | 10⁻³ |
| giga | G | 10⁹ | micro | µ | 10⁻⁶ |
| mega | M | 10⁶ | nano | n | 10⁻⁹ |
| kilo | k | 10³ | pico | p | 10⁻¹² |
| centi | c | 10⁻² | femto | f | 10⁻¹⁵ |

## Rules that prevent silent errors
- A prefix is attached to a unit, not to a quantity: write "5 mm", never "5 m(m)".
- Never use two prefixes together: "5 µkm" is meaningless; write 5 mm.
- Prefixes are not used on the mass unit kilogram for multiples: you write "1 g" and "1 mg", not "1 mkg". The kilogram already contains the kilo- prefix.
- In a calculation, convert everything to SI base units **first**, then substitute. This single habit eliminates most unit mistakes.
- Use a space between number and unit, and a thin space or a negative exponent for compound units: 9.8 m s⁻² or 9.8 m/s², never m/s/s.

## Two unit traps worth learning now
**Area and volume scale as squares and cubes.** 1 cm² is not 10⁻² m²; it is 10⁻⁴ m², because both length and width convert. 1 cm³ = 10⁻⁶ m³.

**Degree and radian are different sizes.** 1° = π/180 rad, so 1 rad ≈ 57.3°. Angular quantities in physics formulas — ω = 2π/T, v = ωr, θ = s/r — are always in radians. Using degrees silently changes an answer by a factor of about 57.
`
    },
    {
      id: "supplementary-instruments",
      topic: "Supplementary: measuring instruments and least count",
      title: "Supplementary: measuring instruments and least count",
      body: `
>> This section is **supplementary background**. The current NCERT edition has removed the detailed treatment of accuracy and precision of measuring instruments from Chapter 1, and CBSE 2026–27 does not list least count as a separate theory topic. It remains useful for the practical laboratory and for any school that still examines it. Treat it as background, not as a syllabus requirement.

## Choosing an instrument
An instrument is chosen by the smallest change it can show and by how large the object is. A metre scale reads to about 1 mm. A vernier calipers to about 0.1 mm. A screw gauge to about 0.01 mm.

## Least count
The **least count** of an instrument is the smallest value it can measure directly.

= least count of vernier = 1 main-scale division − 1 vernier-scale division

If 10 vernier divisions coincide with 9 main-scale divisions of 1 mm each, then one vernier division is 0.9 mm, and the least count is 0.1 mm.

= reading = main-scale reading + (coinciding vernier division × least count)

## Screw gauge
= pitch = distance travelled by the screw in one full rotation
= least count = pitch ÷ number of divisions on the circular scale
= reading = pitch-scale reading + (circular-scale reading × least count)

If the pitch is 0.5 mm and there are 50 circular divisions, the least count is 0.01 mm.

## Zero error
Both instruments can have a **zero error**: they show a non-zero reading when the jaws are closed. If the reading is positive when it should be zero, you must subtract that value from every measurement; if negative, add it. Failing to apply the zero correction biases every reading in the same direction — a *systematic* error, which averaging cannot remove.

> The distinction to carry forward: a **systematic** error shifts all readings the same way and is cured by calibration or correction; a **random** error scatters readings and is reduced by repeating and averaging. Section 4 handles random uncertainty quantitatively.

## Why a smaller least count is not automatically better
A finer scale gives finer readings, but if the object, the temperature or the operator is unstable, finer digits are noise rather than information. Precision of the instrument is a ceiling on precision of the measurement, not a guarantee of it.
`
    },
    {
      id: "sig-figs",
      topic: "Significant figures",
      title: "Significant figures",
      body: `
Significant figures are how you state how much of your number you actually know. Writing 4.500 m claims millimetre-level knowledge; writing 4.5 m claims only decimetre-level. The digits are part of the meaning.

## Counting significant figures
- All non-zero digits are significant. **347** has three.
- Zeros **between** non-zero digits are significant. **2005** has four.
- **Leading** zeros are never significant. **0.0042** has two.
- Trailing zeros **after a decimal point** are significant. **2.500** has four.
- Trailing zeros in a whole number with no decimal point are ambiguous. **1500** could be two, three or four. Write **1.5 × 10³** for two, **1.50 × 10³** for three.
- Exact numbers — counted objects, defined constants, 100 in "per cent" — have unlimited significant figures and never limit a result.

## Multiplying and dividing
The result carries the same number of significant figures as the input with the **fewest** significant figures.

> 2.5 × 3.42 = 8.55. The first factor has two significant figures, so the answer is **8.6**, not 8.55.

## Adding and subtracting
The result is rounded to the **least number of decimal places** among the inputs, not to the fewest significant figures.

> 12.11 + 0.3 = 12.41, rounded to one decimal place: **12.4**. Here 12.11 has four significant figures and 0.3 has one, but the rule is about decimal places, because a sum cannot be more certain than its least certain decimal position.

## Rounding
- If the discarded digit is less than 5, leave the last kept digit unchanged: 7.34 ⟶ 7.3.
- If it is greater than 5, increase the last kept digit by one: 7.36 ⟶ 7.4.
- If it is exactly 5 with nothing beyond, round to the nearest **even** last digit: 7.25 ⟶ 7.2, 7.35 ⟶ 7.4.
- **Never round in the middle of a calculation.** Carry the extra digits through and round only the final result, or the rounding errors compound.

## Why this is physics, not pedantry
A calculator gives you 16 digits whether you measured 3 or 13. The trailing digits it invents are not information — they are arithmetic artefacts. A result quoted with more digits than the data supports is a false claim of precision, and an examiner is entitled to mark it wrong.

## Significant figures in uncertainty
When you state an uncertainty, give it one or two significant figures, and match the value to the same decimal place.

> (4.5 ± 0.1) cm is consistent. (4.523 ± 0.1) cm is not: the value claims thousandths while the uncertainty admits tenths. Write (4.5 ± 0.1) cm.

## A conversion that must not add precision
Converting units does not create information. 4.5 km has two significant figures; written in metres it is 4.5 × 10³ m, not 4500 m. The digits 4500 suggest you measured to the nearest metre. This is one of the most commonly penalised conversions in Class 11.
`
    },
    {
      id: "uncertainty",
      topic: "Determining the uncertainty in a result",
      title: "Determining the uncertainty in a result",
      body: `
{{figure:uncertainty}}
A measurement is never exact. Honest physics states the value **and** how far it might be from the truth.

= result = (value ± uncertainty) unit

## Absolute, relative and percentage uncertainty
For a measured value x with uncertainty Δx:

= absolute uncertainty = Δx (same unit as x)
= relative (fractional) uncertainty = Δx / |x| (no unit)
= percentage uncertainty = (Δx / |x|) × 100

> A length (20.0 ± 0.2) cm has absolute uncertainty 0.2 cm, relative uncertainty 0.01, and percentage uncertainty 1%.

Relative uncertainty is what allows comparison. An uncertainty of 1 mm is 10% on a 1 cm object but 0.01% on a 10 m object.

## Repeating a measurement
When you take n readings x₁, x₂, …, xₙ, report the mean:

= mean = (x₁ + x₂ + … + xₙ) / n

Each reading deviates from the mean by |xᵢ − x̄|. The **mean absolute error** is the average of those deviations:

= Δx̄ = (|x₁ − x̄| + |x₂ − x̄| + … + |xₙ − x̄|) / n

and the result is reported as x̄ ± Δx̄. Averaging reduces random scatter; it does not touch a systematic bias.

## Combining uncertainties
The syllabus convention is the **maximum-error rule**: uncertainties are added so as to give the largest plausible error. This is a worst-case bound, not a statistical estimate.

| Operation | Rule |
| z = x + y or z = x − y | Δz = Δx + Δy |
| z = x × y or z = x ÷ y | Δz/|z| = Δx/|x| + Δy/|y| |
| z = xⁿ | Δz/|z| = |n| × Δx/|x| |
| z = xⁿ yᵐ | Δz/|z| = |n| Δx/|x| + |m| Δy/|y| |

**Addition and subtraction: absolute uncertainties add.** **Multiplication, division and powers: fractional uncertainties add.** This is the whole rule, and the two halves are easy to confuse under pressure — remember that addition is about position on the scale, so it is the absolute error that matters.

>> **A caution about the maximum-error rule.** Adding absolute uncertainties always overestimates the error, because independent random errors do not all conspire. Where uncertainties are independent and random, the statistically defensible combination is in quadrature: Δz = √((Δx)² + (Δy)²). CBSE examinations follow the maximum-error rule unless told otherwise, so use it in answers — but know that it is a conservative bound, not the truth about nature.

## Uncertainty in a difference can explode
For z = x − y with x = 50.0 ± 0.1 and y = 49.0 ± 0.1, z = 1.0 ± 0.2. The absolute uncertainty is unchanged, but the relative uncertainty has jumped from 0.2% to 20%. Subtracting two large, nearly equal quantities is a numerically dangerous operation, and this is why measuring a small difference between big readings is a bad experimental design.

## Uncertainty in a power
For z = x³ with x = 2.0 ± 0.1, the fractional uncertainty in z is 3 × 0.05 = 0.15, so z = 8.0 ± 1.2. Cubing triples the relative uncertainty, so a quantity raised to a high power must be measured very precisely.

{{deriv:error-combination}}
`
    },
    {
      id: "dimensions",
      topic: "Dimensions of physical quantities",
      title: "Dimensions of physical quantities",
      body: `
{{figure:dimensions}}
The **dimensions** of a quantity say how it is built from the base quantities. Dimensions are written as powers of the base symbols.

= [quantity] = [Mᵃ Lᵇ Tᶜ Aᵈ Kᵉ molᶠ cdᵍ]

For mechanics you usually need only M, L and T. The **dimensional formula** is the bracket expression; the **dimensional equation** is the statement that a quantity has that formula.

## Building a dimensional formula
1. Write the quantity in terms of base quantities, using its defining relation.
2. Replace each base quantity by its dimensional symbol.
3. Collect the powers.

| Quantity | Defining relation | Dimensional formula |
| Area | length × length | [M⁰ L² T⁰] = [L²] |
| Volume | length³ | [L³] |
| Speed | length ÷ time | [L T⁻¹] |
| Acceleration | velocity ÷ time | [L T⁻²] |
| Force | mass × acceleration | [M L T⁻²] |
| Work, energy, torque | force × distance | [M L² T⁻²] |
| Power | energy ÷ time | [M L² T⁻³] |
| Pressure, stress, modulus | force ÷ area | [M L⁻¹ T⁻²] |
| Momentum, impulse | mass × velocity | [M L T⁻¹] |
| Density | mass ÷ volume | [M L⁻³] |
| Frequency | 1 ÷ time | [T⁻¹] |
| Angular velocity | angle ÷ time | [T⁻¹] |
| Gravitational constant G | F r² / (m₁m₂) | [M⁻¹ L³ T⁻²] |
| Planck constant h | energy ÷ frequency | [M L² T⁻¹] |
| Coefficient of viscosity η | force ÷ (area × velocity gradient) | [M L⁻¹ T⁻¹] |
| Surface tension | force ÷ length | [M T⁻²] |

## Dimensionless quantities
A quantity whose dimensional formula is [M⁰L⁰T⁰] is **dimensionless**: relative density, refractive index, strain, angle in radians, and all trigonometric functions of an angle. Dimensionless does not mean unimportant — it means the units cancel.

## Two different quantities can share a dimension
Work (force × distance) and torque (force × perpendicular distance) both have [M L² T⁻²]. Frequency, angular velocity and radioactive decay rate all have [T⁻¹]. So the dimensional formula identifies a *family*, not a unique quantity. You cannot tell from dimensions alone whether a formula describes work or torque.

## Arguments of functions are dimensionless
In sin θ, cos θ, e^x, ln x and similar, the argument must be dimensionless. A formula containing sin(ωt) therefore requires ωt to be a pure number — which is why ω must have dimension [T⁻¹] when t is a time. This is a strong and often overlooked consistency test.
`
    },
    {
      id: "dimensional-analysis",
      topic: "Dimensional analysis and its applications",
      title: "Dimensional analysis and its applications",
      body: `
**The principle of dimensional homogeneity:** every term in a physically meaningful equation, and every quantity on either side of it, must have the same dimensions. You cannot add a length to a time, and a formula claiming otherwise is wrong before it is tested.

## Application 1 — checking an equation
Check each term separately and compare.

For s = ut + ½at²:
= [ut] = [L T⁻¹][T] = [L]
= [at²] = [L T⁻²][T²] = [L]

Both terms are lengths, and s is a length, so the equation is dimensionally consistent.

>>> Consistency is necessary but never sufficient. Every dimensionally wrong equation is certainly wrong; a dimensionally correct equation may still be wrong by a factor, a sign, or a missing dimensionless term.

## Application 2 — deriving a relation up to a constant
Suppose a quantity depends on others in a product form. Write the dependence with unknown powers, substitute dimensions, and solve for the powers.

**Illustration.** The speed v of a transverse wave on a stretched string may depend on the tension T and the mass per unit length µ. Assume v = k Tᵃ µᵇ.
= [v] = [L T⁻¹], [T] = [M L T⁻²], [µ] = [M L⁻¹]
= [L T⁻¹] = [M L T⁻²]ᵃ [M L⁻¹]ᵇ = [M^(a+b) L^(a−b) T^(−2a)]

Equating powers: a + b = 0, a − b = 1, −2a = −1. So a = ½, b = −½, and
= v = k √(T / µ)

Dimensional analysis gives the structure and the powers; it cannot give k. (The exact result is v = √(T/µ), so k = 1, but that requires dynamics.)

## Application 3 — converting units
Because a physical quantity does not change when you change the unit, its numerical value and its unit move in opposite directions.

= n₁ u₁ = n₂ u₂

**Convert 1 newton into dyne.** 1 N = 1 kg m s⁻². Now 1 kg = 10³ g and 1 m = 10² cm, so
= 1 N = 10³ g × 10² cm s⁻² = 10⁵ g cm s⁻² = 10⁵ dyne

The dimensions of force are the same in both systems; only the sizes of the units differ. That is the entire method.

## Application 4 — checking a suspected term
If a proposed equation is ½mv² = mgh + mv, the last term has dimension [M L T⁻¹], which is not energy. The term is wrong regardless of how it was derived.

## What dimensional analysis cannot do
- It **cannot determine dimensionless constants.** It will never tell you that the constant is ½ or 2π.
- It **cannot handle sums or differences of terms** — it cannot tell you whether a formula needs + or − or whether a term should be present at all when the dimensions happen to match.
- It **cannot derive relations involving trigonometric, exponential or logarithmic functions**, because those functions take dimensionless arguments and dimensional analysis has no purchase on the inside.
- It **cannot distinguish dimensionally identical quantities**, so it cannot police the difference between work and torque, or between frequency and angular velocity.
- It **cannot confirm a formula is correct.** It can only show that a formula is wrong.

## A final warning about "deriving" by dimensions
Dimensional analysis assumes the quantity depends on the listed variables only, in a product of powers with no additional dimensionless factor depending on them. If the dependence is not of that form — if the quantity depends on a dimensionless combination such as an angle or a ratio — the derived powers can be misleading. Treat a dimensional derivation as a strong hint and a check, never as proof.

{{deriv:pendulum-dimensions}}
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
Every solution below follows the same discipline: identify what is given, what is asked, which relation connects them, substitute in SI units, compute, then state the answer with the correct unit and significant figures.

\`\`\`ex
Example 1 · Unit conversion with significant figures
Q: Convert 4.5 km into metres, keeping the significant figures honest.
S: 1 km = 1000 m, so 4.5 km = 4.5 × 1000 m = 4500 m by pure arithmetic.
S: But 4.5 has two significant figures. Writing 4500 m claims four.
S: Express the result in scientific notation with two significant figures: 4.5 × 10³ m.
A: 4.5 km = 4.5 × 10³ m (two significant figures).
C: 4.5 × 10³ = 4500, so the value is unchanged; only the claimed precision is now correct.
\`\`\`

\`\`\`ex
Example 2 · Density with correct significant figures
Q: A solid has mass 240 g and volume 80 cm³. Find its density.
S: Use ρ = m / V.
S: Substitute ρ = 240 g ÷ 80 cm³ = 3 g cm⁻³.
S: Both 240 and 80 are ambiguous in significant figures; if both are intended as two-figure values, the answer is 3.0 g cm⁻³.
A: ρ = 3.0 g cm⁻³, i.e. 3.0 × 10³ kg m⁻³.
C: Water is 1.0 g cm⁻³, so a value around 3 is plausible for a dense rock or an alloy.
\`\`\`

\`\`\`ex
Example 3 · Percentage uncertainty
Q: A length is measured as (20.0 ± 0.2) cm. Find the percentage uncertainty, and the percentage uncertainty if the same absolute error occurred on a 2.0 cm length.
S: Relative uncertainty = Δx / x = 0.2 ÷ 20.0 = 0.010.
S: Percentage uncertainty = 0.010 × 100 = 1%.
S: For x = 2.0 cm: 0.2 ÷ 2.0 = 0.10, i.e. 10%.
A: 1% on 20.0 cm; 10% on 2.0 cm for the same absolute error.
C: The same instrument error matters far more on a small object — the reason small dimensions are measured with finer instruments.
\`\`\`

\`\`\`ex
Example 4 · Combining uncertainties in a product
Q: A rectangle measures (5.2 ± 0.1) cm by (3.1 ± 0.1) cm. Find its area with uncertainty.
S: Area A = l × b = 5.2 × 3.1 = 16.12 cm².
S: Fractional uncertainties: Δl/l = 0.1/5.2 = 0.0192 and Δb/b = 0.1/3.1 = 0.0323.
S: ΔA/A = 0.0192 + 0.0323 = 0.0515.
S: ΔA = 0.0515 × 16.12 = 0.83 cm².
S: Both inputs have two significant figures, so round the area to 16 cm² and the uncertainty to 1 cm².
A: A = (16 ± 1) cm².
C: The uncertainty is about 5%, which is larger than either input's — expected, since two independent errors add in a product.
\`\`\`

\`\`\`ex
Example 5 · Uncertainty in a power
Q: The radius of a sphere is (2.0 ± 0.1) cm. Find its volume with uncertainty.
S: V = (4/3)πr³ = (4/3) × π × 8.0 = 33.5 cm³.
S: Δr/r = 0.1/2.0 = 0.05. For a cube, ΔV/V = 3 × 0.05 = 0.15.
S: ΔV = 0.15 × 33.5 = 5.0 cm³.
S: r has two significant figures, so V ≈ 34 cm³ and ΔV ≈ 5 cm³.
A: V = (34 ± 5) cm³.
C: A 15% uncertainty on the volume from a 5% uncertainty on the radius — the cube magnifies error threefold.
\`\`\`

\`\`\`ex
Example 6 · Dimensional formula of a derived quantity
Q: Find the dimensional formula of pressure and of the universal gravitational constant G.
S: Pressure = force ÷ area, so [P] = [M L T⁻²] ÷ [L²] = [M L⁻¹ T⁻²].
S: From F = G m₁m₂ / r², G = F r² / (m₁m₂).
S: [G] = [M L T⁻²][L²] ÷ [M²] = [M⁻¹ L³ T⁻²].
A: [P] = [M L⁻¹ T⁻²]; [G] = [M⁻¹ L³ T⁻²].
C: Check the G result by substitution: [G][M²]/[L²] should be a force — [M⁻¹L³T⁻²][M²]/[L²] = [M L T⁻²]. Correct.
\`\`\`

\`\`\`ex
Example 7 · Checking an equation dimensionally
Q: Check whether v² = u² + 2as is dimensionally consistent.
S: [v²] = [L T⁻¹]² = [L² T⁻²].
S: [u²] = [L² T⁻²].
S: [as] = [L T⁻²][L] = [L² T⁻²]. The numerical factor 2 is dimensionless.
A: All three terms have dimension [L² T⁻²], so the equation is dimensionally consistent.
C: Consistency does not prove correctness — but this equation is also correct, as Chapter 2 derives.
\`\`\`

\`\`\`ex
Example 8 · Converting a derived unit
Q: Convert 1 N into dyne.
S: 1 N = 1 kg m s⁻².
S: 1 kg = 10³ g and 1 m = 10² cm, so 1 N = 10³ g × 10² cm s⁻².
S: 10³ × 10² = 10⁵, and g cm s⁻² is the dyne.
A: 1 N = 10⁵ dyne.
C: The dyne is far smaller than the newton, so the number must be larger — the check is that sense and magnitude agree.
\`\`\`
`
    }
  ],

  formulas: [
    ["measurement = numerical value × unit", "A measurement is incomplete without its unit."],
    ["least count (vernier) = 1 MSD − 1 VSD", "Supplementary: finest direct reading of a vernier calipers."],
    ["least count (screw gauge) = pitch ÷ number of circular divisions", "Supplementary: finest direct reading of a screw gauge."],
    ["relative uncertainty = Δx / |x|", "Δx is the absolute uncertainty, in the same unit as x."],
    ["percentage uncertainty = (Δx / |x|) × 100", "Relative uncertainty expressed per hundred."],
    ["mean = (Σxᵢ) / n", "Best estimate from n repeated readings."],
    ["mean absolute error = (Σ|xᵢ − x̄|) / n", "Average scatter of repeated readings about the mean."],
    ["z = x ± y ⟹ Δz = Δx + Δy", "Absolute uncertainties add for sums and differences."],
    ["z = xy or x/y ⟹ Δz/|z| = Δx/|x| + Δy/|y|", "Fractional uncertainties add for products and quotients."],
    ["z = xⁿ ⟹ Δz/|z| = |n| Δx/|x|", "The power multiplies the fractional uncertainty."],
    ["[quantity] = [Mᵃ Lᵇ Tᶜ Aᵈ Kᵉ molᶠ cdᵍ]", "General dimensional formula; mechanics uses M, L, T."],
    ["n₁u₁ = n₂u₂", "Unit-conversion identity: value × unit is invariant."],
    ["1 N = 10⁵ dyne", "Standard conversion between SI and CGS force units."],
    ["1 J = 10⁷ erg", "Standard conversion between SI and CGS energy units."]
  ],

  mistakes: [
    "Writing a numerical answer without its unit — the commonest single mark lost in this chapter.",
    "Rounding in the middle of a calculation instead of only at the end.",
    "Writing 4500 m for 4.5 km when only two significant figures were measured.",
    "Adding absolute uncertainties in a product, or fractional uncertainties in a sum. Addition takes absolute errors; multiplication takes fractional errors.",
    "Counting leading zeros as significant: 0.00630 has three, not five.",
    "Using degrees in a formula that requires radians (ω = 2π/T, v = ωr, s = rθ).",
    "Forgetting that 1 cm² = 10⁻⁴ m² and 1 cm³ = 10⁻⁶ m³, not 10⁻² and 10⁻³.",
    "Assuming dimensional correctness proves a formula. It can only disprove one.",
    "Trying to extract a dimensionless constant (½, 2π) from dimensional analysis.",
    "Claiming a difference is precise when it comes from subtracting two large, nearly equal readings."
  ],

  summary: [
    "A measurement is a numerical value plus a unit; a unit is an agreed, reproducible standard.",
    "SI has seven base units: metre, kilogram, second, ampere, kelvin, mole, candela. All others are derived.",
    "Since 2019 the base units are defined by fixed values of constants of nature, not by physical artefacts.",
    "Convert to SI base units before substituting into any formula.",
    "Significant figures state the precision you actually have; multiplication takes the fewest significant figures, addition takes the fewest decimal places.",
    "Uncertainty is stated as (value ± uncertainty), with the uncertainty at the same decimal place as the value.",
    "Absolute uncertainties add for sums and differences; fractional uncertainties add for products, quotients and powers.",
    "The maximum-error rule used by CBSE is a conservative bound, not a statistical estimate.",
    "Dimensions express a quantity as powers of the base quantities; every term in a valid equation is dimensionally homogeneous.",
    "Dimensional analysis checks equations, derives relations up to a dimensionless constant, and converts units.",
    "It cannot give dimensionless constants, cannot handle sums, trigonometric or exponential functions, and cannot confirm correctness — only refute it."
  ],

  quiz: [
    {
      q: "How many significant figures are in 0.00630?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      why: "Leading zeros are not significant (0.00…), but the trailing zero after the 3 is, because it follows a decimal point. The significant digits are 6, 3 and 0 — three in total."
    },
    {
      q: "For z = x − y where x = 50.0 ± 0.1 and y = 49.0 ± 0.1, what is the percentage uncertainty in z?",
      options: ["0.4%", "2%", "20%", "40%"],
      correct: 2,
      why: "Δz = 0.1 + 0.1 = 0.2 and z = 1.0, so Δz/z = 0.2 and the percentage uncertainty is 20%. Subtracting nearly equal large quantities destroys relative precision even though the absolute uncertainty is unchanged."
    },
    {
      q: "The dimensional formula of the universal gravitational constant G is:",
      options: ["[M⁻¹ L³ T⁻²]", "[M L³ T⁻²]", "[M⁻¹ L² T⁻²]", "[M L² T⁻³]"],
      correct: 0,
      why: "From F = Gm₁m₂/r², G = Fr²/(m₁m₂), so [G] = [MLT⁻²][L²]/[M²] = [M⁻¹L³T⁻²]. Substituting it back gives [G][M²]/[L²] = [MLT⁻²], a force, as required."
    },
    {
      q: "Which of these can dimensional analysis NOT do?",
      options: [
        "Check whether an equation is dimensionally consistent",
        "Determine the numerical constant ½ in a formula",
        "Derive a relation up to an unknown constant",
        "Convert a quantity between unit systems"
      ],
      correct: 1,
      why: "Dimensional analysis works with powers of M, L and T, which are all dimensionless-blind to pure numbers. It can never produce ½, 2 or 2π. It can check consistency, derive structure up to a constant, and convert units."
    },
    {
      q: "A sphere's radius is measured with 1% uncertainty. The percentage uncertainty in its volume is about:",
      options: ["1%", "3%", "9%", "33%"],
      correct: 1,
      why: "V ∝ r³, so ΔV/V = 3 × Δr/r = 3 × 1% = 3%. The power multiplies the fractional uncertainty, which is why volumes are much less precise than the lengths they come from."
    }
  ]
};
