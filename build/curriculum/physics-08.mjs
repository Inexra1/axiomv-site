export const chapter = {
  id: "physics-08",
  subject: "physics",
  title: "Mechanical Properties of Solids",
  intro:
    "No material is perfectly rigid. Push on a wall and it flexes; hang a weight from a wire and it lengthens; squeeze a rubber ball and it shrinks. This chapter quantifies how solids deform under force and how they spring back — elasticity, stress, strain, and the elastic moduli that tell one material from another. It is the bridge between the idealised rigid bodies of earlier chapters and the real, squishy, stretchable world of engineering materials.",
  why:
    "Elasticity is one of the most application-rich chapters in Class XI physics. Young's modulus, bulk modulus, shear modulus and Poisson's ratio are material constants that engineers use daily, and the Board paper mixes definition questions, short derivations (energy density, relations between moduli) and numerical problems (extension of a wire, compression of a volume). The stress–strain curve is a favourite diagram-based question, so knowing what each region means — proportional limit, elastic limit, yield point, breaking point — carries real marks.",
  prereq: [
    "Force and Newton's laws from Chapters 4 and 5, including pressure P = F/A.",
    "Work and energy from Chapter 5, especially ½kx² for a spring — the analogue of elastic energy here.",
    "Basic vectors enough to understand tensile, compressive and shear forces as different directions.",
    "Comfort with ratios, percentages and scientific notation, since strains are usually small (10⁻⁴ to 10⁻²)."
  ],
  objectives: [
    "Define stress and strain, and distinguish tensile, compressive and shear stress.",
    "State Hooke's law and explain the proportional limit, elastic limit, yield point and breaking point on a stress–strain curve.",
    "Define Young's modulus and compute the extension of a loaded wire.",
    "Define bulk modulus and compressibility, and compare solids, liquids and gases.",
    "Define shear modulus and Poisson's ratio, and state their typical ranges.",
    "Derive the elastic energy density ½ × stress × strain and compute the energy stored in a stretched wire.",
    "Give qualitative examples of elastic behaviour in bridges, cranes, ropes and bones."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for Mechanical Properties of Solids lists: elastic behaviour, stress–strain relationship, Hooke's law, Young's modulus, bulk modulus, shear modulus of rigidity (qualitative treatment), Poisson's ratio, and elastic energy. Applications of elastic behaviour are listed qualitatively. All nine topics below follow the syllabus order; Hooke's law and the moduli are treated quantitatively, while shear modulus and applications are treated qualitatively as the syllabus requires.",
  readMinutes: 36,

  sections: [
    {
      id: "elasticity",
      topic: "Elasticity and elastic behaviour",
      title: "Elasticity: deformation and recovery",
      body: `
## Why solids deform

A solid holds its shape because its atoms or molecules are held in fixed positions by interatomic forces. Apply an external force and those positions shift slightly; remove the force and the interatomic forces pull the atoms back — that recovery is **elasticity**. A body is perfectly elastic if it returns exactly to its original shape and size after the deforming force is removed; no real body is perfectly elastic, but steel and quartz come close within small deformations.

## Elastic and plastic behaviour

- **Elastic deformation:** the body returns to its original shape when the force is removed. A steel spring within its limit, a diving board, a piano string.
- **Plastic deformation:** the body does not return. A paper clip bent too far, chewing gum, soft gold. The point where this begins is the **elastic limit**.

## The restoring force

When a wire is stretched, each layer of atoms pulls on its neighbours, creating an internal restoring force per unit area. That restoring force per unit area is stress, and it is what brings the wire back when the load is removed — up to the elastic limit.

>> **Rigid body is an idealisation.** Earlier chapters treated bodies as undeformable. That is fine when the deformation is negligible compared with the motion, but a crane cable under load, a bridge under traffic or a bone under weight all deform measurably — elasticity is the chapter that quantifies it.
`
    },
    {
      id: "stress-strain",
      topic: "Stress and strain",
      title: "Stress and strain",
      body: `
## Stress

Stress is the restoring force per unit area inside a deformed body:

= stress = F / A

where F is the deforming force and A the cross-sectional area over which it acts. The SI unit is N m⁻², the pascal (Pa). Stress is a tensor in general, but here we meet three simple kinds:

- **Tensile stress:** forces pull the body apart, lengthening it — a wire holding a load.
- **Compressive stress:** forces push the body together, shortening it — a pillar supporting a roof.
- **Shear stress:** forces act parallel to a surface, sliding one layer over another — scissors cutting paper, a book pushed sideways on a desk.

## Strain

Strain is the fractional change in configuration — it has no units:

- **Tensile or longitudinal strain:** ΔL/L, the change in length over the original length.
- **Volumetric strain:** ΔV/V, the change in volume over the original volume.
- **Shear strain:** Δx/L, the angle (in radians) through which a face turns, for small deformations.

Since strain is a ratio of like quantities, it is dimensionless — a 1% strain is written 0.01.

{{figure:stress-strain}}

## Reading the stress–strain curve

The graph of stress against strain for a ductile metal has five regions:

1. **Proportional limit:** stress is proportional to strain — a straight line through the origin. Hooke's law holds here.
2. **Elastic limit:** the greatest stress for which the body still returns fully to its original shape when unloaded.
3. **Yield point:** beyond this, the material undergoes permanent (plastic) deformation even if the load is removed.
4. **Strain hardening:** stress rises again with strain after yielding, as the material's internal structure rearranges.
5. **Breaking point (fracture stress):** the material snaps.

>> **Elastic limit ≠ proportional limit.** A body can be elastic beyond the proportional limit (it still returns when unloaded) but no longer obeys Hooke's law. Board questions often test this distinction.
`
    },
    {
      id: "hooke",
      topic: "Hooke's law",
      title: "Hooke's law",
      body: `
## The law

Within the proportional limit, stress is directly proportional to strain:

= stress ∝ strain,  or stress / strain = constant

The constant is an **elastic modulus**, different for each kind of deformation and each material. Hooke's law is not a fundamental law like Newton's — it is an empirical observation that holds for many materials over small deformations, and fails for rubber, for large strains, and beyond the proportional limit.

## The spring analogue

A helical spring obeys F = kx. Divide by area and relate x to length: F/A = (kL/A)(ΔL/L), so stress = Y × strain with Y = kL/A. That is why a thicker wire (larger A) is stiffer and a longer wire (larger L) stretches more for the same load — exactly as with springs.

## A worked case

> A steel wire of length 2.0 m and cross-section 1.0 mm² is loaded with a 5.0 kg mass. Take Y_steel = 2.0 × 10¹¹ Pa, g = 9.8 m s⁻².
>
> Stress = F/A = (5.0 × 9.8)/(1.0 × 10⁻⁶) = 4.9 × 10⁷ Pa.
> Strain = stress/Y = 4.9 × 10⁷ / (2.0 × 10¹¹) = 2.45 × 10⁻⁴.
> Extension ΔL = strain × L = 2.45 × 10⁻⁴ × 2.0 = 4.9 × 10⁻⁴ m = 0.49 mm.

A millimetre or less — steel is stiff, which is why it is used in structures where sag must be small.

>> **Small strains.** Typical engineering strains are 10⁻⁴ to 10⁻², so the fractional changes are tiny. That is why lengths in metres are paired with extensions in millimetres in numerical problems.
`
    },
    {
      id: "youngs-modulus",
      topic: "Young's modulus",
      title: "Young's modulus",
      body: `
## Definition

Young's modulus Y is the ratio of tensile (or compressive) stress to longitudinal strain, within the proportional limit:

= Y = (F/A) / (ΔL/L) = FL / (A ΔL)

Y measures a material's stiffness in extension or compression. Units: pascal (Pa), since strain is dimensionless.

## Typical values

| Material | Young's modulus Y (Pa) |
| Steel | ~2 × 10¹¹ |
| Copper | ~1.1 × 10¹¹ |
| Aluminium | ~7 × 10¹⁰ |
| Bone | ~1–2 × 10¹⁰ |
| Rubber | ~10⁶–10⁷ |

Steel is about a hundred thousand times stiffer than rubber.

{{deriv:youngs-modulus}}

## Using it

The extension of a wire under load is ΔL = FL/(AY), so:

- double the load F → double the extension;
- double the length L → double the extension;
- double the area A → half the extension;
- double Y → half the extension.

> A 3.0 m nylon fishing line of diameter 0.50 mm carries a 2.0 kg fish. Take Y_nylon = 5 × 10⁹ Pa. Find the extension.
>
> Area A = πr² = π(0.25 × 10⁻³)² ≈ 2.0 × 10⁻⁷ m².
> ΔL = (2.0 × 9.8 × 3.0)/(2.0 × 10⁻⁷ × 5 × 10⁹) ≈ 5.9 × 10⁻² m = 5.9 cm.

A noticeable stretch — which is why anglers allow for line stretch.
`
    },
    {
      id: "bulk-modulus",
      topic: "Bulk modulus",
      title: "Bulk modulus and compressibility",
      body: `
## Volume strain under pressure

When a body is squeezed uniformly from all sides by a pressure p, its volume changes. The **bulk modulus** B measures resistance to volume change:

= B = −p / (ΔV/V)

The minus sign makes B positive: positive pressure gives negative ΔV (volume decreases). Units: pascal.

## Compressibility

The reciprocal of bulk modulus is **compressibility**:

= k = 1/B = −(1/V)(ΔV / p)

It measures how easily a substance's volume changes under pressure.

## Solids, liquids and gases

| Substance | Bulk modulus B (Pa) | Compressible? |
| Steel | ~1.6 × 10¹¹ | very slightly |
| Water | ~2.2 × 10⁹ | almost not |
| Air (at 1 atm) | ~1 × 10⁵ | easily |

Gases are easily compressed because their molecules are far apart; liquids and solids resist volume change because their molecules are already close. That is why hydraulic systems use liquids — they transmit pressure without changing volume much.

{{deriv:bulk-modulus}}

> At a depth of 1 km in the ocean, the pressure is about 100 atm ≈ 10⁷ Pa. Water's volume decreases by ΔV/V = p/B ≈ 10⁷/(2.2 × 10⁹) ≈ 0.0045, less than half a percent — the oceans are nearly incompressible, which is why sea level rises mainly from melting ice and thermal expansion, not from squeezing the water.
`
    },
    {
      id: "shear-poisson",
      topic: "Shear modulus and Poisson's ratio",
      title: "Shear modulus and Poisson's ratio",
      body: `
## Shear modulus

When opposite faces of a block are pushed in opposite directions parallel to the faces, the block shears. The **shear modulus** (modulus of rigidity) G is:

= G = shear stress / shear strain = (F/A) / (Δx/L)

where Δx/L is the shear angle in radians. G measures resistance to shape change without volume change.

The syllabus treats shear modulus **qualitatively**: you should know what it means and that solids have it while fluids do not (a fluid cannot sustain a static shear — it flows). Numerical shear-modulus problems are not expected.

{{figure:elastic-moduli}}

## Poisson's ratio

When a wire is stretched, it not only lengthens — it also gets thinner sideways. **Poisson's ratio** σ is the ratio of lateral strain to longitudinal strain:

= σ = −(lateral strain) / (longitudinal strain) = −(Δd/d) / (ΔL/L)

The minus sign makes σ positive: length increases while diameter decreases. Typical values lie between 0 and 0.5 for most materials (cork ≈ 0, rubber ≈ 0.5, steel ≈ 0.3).

## The three moduli are related

For an isotropic material the moduli are not independent:

= Y = 9BG / (3B + G)

so knowing any two of Y, B, G determines the third. This is a useful check but the Board paper rarely asks for it.

>> **Fluids have no shear modulus** because they cannot remain at rest under a tangential force — they flow instead. That is the fundamental difference between a solid and a fluid under shear.
`
    },
    {
      id: "elastic-energy",
      topic: "Elastic energy",
      title: "Elastic potential energy",
      body: `
## Energy stored in deformation

Stretching a wire requires work: the force grows from 0 to F as the extension grows from 0 to ΔL, so the average force is F/2 and the work done is:

= W = ½ F ΔL

This work is stored as elastic potential energy, recoverable when the load is removed — provided the elastic limit is not exceeded.

## Energy density

Dividing by the wire's volume AL gives the energy stored per unit volume:

= energy density = ½ (F/A)(ΔL/L) = ½ × stress × strain

Using stress = Y × strain, this is equally:

= energy density = ½ Y (strain)² = stress² / 2Y

The same ½ × stress × strain form applies to shear and compression too — it is the general expression for elastic energy density.

{{figure:elastic-energy}}
{{deriv:elastic-energy-density}}

## A numerical example

> A steel wire of length 4.0 m and area 2.0 mm² is stretched by 1.0 mm under a load. Find the stored energy. Take Y = 2.0 × 10¹¹ Pa.
>
> Strain = 10⁻³/4.0 = 2.5 × 10⁻⁴. Stress = Y × strain = 5.0 × 10⁷ Pa.
> Energy density = ½ × 5.0 × 10⁷ × 2.5 × 10⁻⁴ = 6.25 × 10³ J m⁻³.
> Volume = 2.0 × 10⁻⁶ × 4.0 = 8.0 × 10⁻⁶ m³.
> Total energy = 6.25 × 10³ × 8.0 × 10⁻⁶ = 0.050 J.

Small in absolute terms, but real — a snapped taut wire releases that energy as sound and motion.

>> **Recovery has limits.** Beyond the elastic limit, part of the work goes into permanent atomic rearrangement and heat, so unloading does not recover all the energy — the unloading curve does not retrace the loading curve.
`
    },
    {
      id: "applications",
      topic: "Applications of elastic behaviour",
      title: "Applications of elastic behaviour",
      body: `
## Designing with elastic moduli

The choice of material in a structure is governed by which deformation matters:

- **Cranes and bridges:** steel cables are used because Y is large — sag and stretch under load stay small.
- **Rope for a mountain climber:** a rope with moderate stretch absorbs the energy of a fall (elastic energy reduces the peak force on the climber), but too much stretch is dangerous.
- **Springs in vehicles:** chosen so that ½kx² stores enough energy to absorb bumps without exceeding the elastic limit.
- **Bones:** Y of bone (~10¹⁰ Pa) is far below steel, so bones are designed with shapes (hollow, curved) that resist bending rather than pure stretch.
- **Pressure vessels and submarines:** bulk modulus matters — water's large B means pressure transmits undiminished, so hulls must resist crushing stress directly.

## A qualitative hierarchy

For most solids: Y and B are of order 10¹⁰–10¹¹ Pa, G is somewhat smaller (about 0.4Y for steel), and materials like rubber have Y as low as 10⁶–10⁷ Pa. The syllabus treats these comparisons qualitatively — the point is the ordering, not precision.

## What breaks a material

A structure fails when stress exceeds the **breaking stress** (ultimate tensile stress) — the top of the stress–strain curve. Before that, past the yield point, it deforms permanently. Good design keeps working stress well below both the elastic limit and the breaking stress, with a safety factor.

>> **Elasticity is local.** A material's moduli are properties of the substance, but whether a bridge sags or a wire snaps also depends on shape — thickness, length and how the load is applied. Moduli tell you the material; geometry tells you the structure.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Extension of a steel wire
Q: A steel wire of length 3.0 m and diameter 2.0 mm carries a 10 kg load. Find the extension. Take Y = 2.0 × 10¹¹ Pa, g = 9.8 m s⁻².
S: Area A = π(1.0 × 10⁻³)² = 3.14 × 10⁻⁶ m².
S: ΔL = FL/(AY) = (10 × 9.8 × 3.0)/(3.14 × 10⁻⁶ × 2.0 × 10¹¹).
S: Numerator 294, denominator 6.28 × 10⁵, so ΔL ≈ 4.7 × 10⁻⁴ m = 0.47 mm.
A: About 0.47 mm.
C: Steel stretches very little — consistent with its large Y.
\`\`\`

\`\`\`ex
Example 2 · Bulk modulus of water
Q: Find the volume decrease of 2 m³ of water at 1 km depth where pressure is 10⁷ Pa. Take B_water = 2.2 × 10⁹ Pa.
S: ΔV/V = −p/B = −10⁷/(2.2 × 10⁹) = −4.5 × 10⁻³.
S: ΔV = −4.5 × 10⁻³ × 2 = −9.1 × 10⁻³ m³ ≈ −9.1 litres.
A: The volume decreases by about 9 litres, less than 0.5%.
C: Water is nearly incompressible — ocean volume barely changes with depth.
\`\`\`

\`\`\`ex
Example 3 · Elastic energy in a wire
Q: A copper wire of length 2.0 m and area 1.0 mm² is stretched by 0.50 mm. Take Y = 1.1 × 10¹¹ Pa. Find the stored energy.
S: Strain = 0.50 × 10⁻³/2.0 = 2.5 × 10⁻⁴.
S: Stress = Y × strain = 2.75 × 10⁷ Pa.
S: Energy density = ½ × stress × strain = ½ × 2.75 × 10⁷ × 2.5 × 10⁻⁴ = 3.44 × 10³ J m⁻³.
S: Volume = 1.0 × 10⁻⁶ × 2.0 = 2.0 × 10⁻⁶ m³; energy = 3.44 × 10³ × 2.0 × 10⁻⁶ = 6.9 × 10⁻³ J.
A: About 6.9 × 10⁻³ J.
C: The energy scales with volume — twice the wire at the same strain stores twice the energy.
\`\`\`

\`\`\`ex
Example 4 · Comparing materials
Q: Two wires, one steel and one copper, have the same length and area and carry the same load. Which stretches more?
S: ΔL = FL/(AY); same F, L, A, so ΔL ∝ 1/Y.
S: Y_steel = 2.0 × 10¹¹ Pa, Y_copper = 1.1 × 10¹¹ Pa, so copper stretches more by factor 2.0/1.1 ≈ 1.8.
A: The copper wire stretches about 1.8 times as much.
C: The lower Young's modulus means copper is less stiff than steel.
\`\`\`

\`\`\`ex
Example 5 · Poisson's ratio
Q: A steel wire of diameter 1.0 mm is stretched longitudinally by strain 2.0 × 10⁻⁴. Take σ = 0.30. Find the fractional decrease in diameter.
S: lateral strain = −σ × longitudinal strain = −0.30 × 2.0 × 10⁻⁴ = −6.0 × 10⁻⁵.
S: Fractional decrease = 6.0 × 10⁻⁵ = 0.006%.
A: The diameter decreases by 0.006%.
C: The sideways effect is small — usually negligible in civil-engineering calculations.
\`\`\`

\`\`\`ex
Example 6 · Breaking stress check
Q: A crane cable of area 5.0 × 10⁻⁴ m² must lift a load of 4000 kg. The breaking stress of steel is 5.0 × 10⁸ Pa. Is the cable safe?
S: Stress = F/A = (4000 × 9.8)/(5.0 × 10⁻⁴) = 7.84 × 10⁷ Pa.
S: This is below 5.0 × 10⁸ Pa, by a factor of about 6.
A: Safe against breaking, though a design would use an even larger safety factor for dynamic loads.
C: Compare working stress against breaking stress, not against Young's modulus.
\`\`\`

\`\`\`ex
Example 7 · Energy density from stress
Q: A material is stressed at 3.0 × 10⁷ Pa with Young's modulus 1.5 × 10¹¹ Pa. Find the elastic energy density.
S: Strain = stress/Y = 3.0 × 10⁷/1.5 × 10¹¹ = 2.0 × 10⁻⁴.
S: Energy density = ½ × stress × strain = ½ × 3.0 × 10⁷ × 2.0 × 10⁻⁴ = 3.0 × 10³ J m⁻³.
A: 3.0 × 10³ J per cubic metre.
C: Energy density can be found from stress and Y alone, without needing the actual dimensions.
\`\`\`

\`\`\`ex
Example 8 · Compressibility comparison
Q: Which is more compressible — water or air — and by roughly what factor, using B_water = 2.2 × 10⁹ Pa and B_air = 1.0 × 10⁵ Pa?
S: Compressibility k = 1/B, so k_air/k_water = B_water/B_air = 2.2 × 10⁹/1.0 × 10⁵ ≈ 2.2 × 10⁴.
A: Air is about 22 000 times more compressible than water.
C: The huge factor explains why gases are stored in small tanks while water needs large volumes.
\`\`\`
`
    }
  ],

  formulas: [
    ["stress = F/A", "Restoring force per unit area; unit pascal (Pa)."],
    ["tensile strain = ΔL/L", "Fractional change in length; dimensionless."],
    ["volumetric strain = ΔV/V", "Fractional change in volume."],
    ["shear strain = Δx/L", "Shear angle in radians."],
    ["stress = Y × strain", "Hooke's law within the proportional limit."],
    ["Y = FL/(A ΔL)", "Young's modulus; tensile/compressive stiffness."],
    ["B = −p/(ΔV/V)", "Bulk modulus; resistance to volume change."],
    ["k = 1/B", "Compressibility; reciprocal of bulk modulus."],
    ["G = (F/A)/(Δx/L)", "Shear modulus; resistance to shape change."],
    ["σ = −(Δd/d)/(ΔL/L)", "Poisson's ratio; lateral vs longitudinal strain."],
    ["Y = 9BG/(3B + G)", "Relation among the three moduli, isotropic solid."],
    ["U = ½FΔL", "Elastic energy stored in a stretched wire."],
    ["energy density = ½ × stress × strain", "Elastic energy per unit volume."],
    ["energy density = ½Y(strain)² = stress²/2Y", "Equivalent forms of energy density."]
  ],

  mistakes: [
    "Confusing stress with force — stress is force per unit area.",
    "Using the change in length ΔL instead of the fractional change ΔL/L for strain.",
    "Forgetting that shear strain is an angle in radians, not a length ratio like the others.",
    "Assuming Hooke's law holds beyond the proportional limit or for rubber at large strain.",
    "Treating the elastic limit and proportional limit as the same thing.",
    "Using the wrong modulus: Young's for stretch, bulk for volume, shear for shape.",
    "Forgetting the minus sign in B = −p/(ΔV/V), making B negative.",
    "Thinking fluids have a shear modulus — they flow instead.",
    "Mixing up energy (joules) with energy density (joules per cubic metre).",
    "Comparing working stress against Young's modulus instead of breaking stress."
  ],

  summary: [
    "Solids deform under force and recover when the force is removed — that recovery is elasticity, limited by the elastic limit.",
    "Stress is the restoring force per unit area (Pa); strain is the fractional deformation (dimensionless).",
    "Hooke's law: stress is proportional to strain within the proportional limit; the constant is an elastic modulus.",
    "Young's modulus Y = FL/(A ΔL) measures stiffness in extension or compression.",
    "Bulk modulus B = −p/(ΔV/V) measures resistance to volume change; compressibility k = 1/B.",
    "Shear modulus G measures resistance to shape change; fluids have none since they flow.",
    "Poisson's ratio σ is the ratio of lateral to longitudinal strain, typically 0–0.5.",
    "For isotropic solids the three moduli are related by Y = 9BG/(3B + G).",
    "Elastic energy stored is ½FΔL, and energy density is ½ × stress × strain = ½Y(strain)².",
    "Design keeps working stress below the elastic limit and the breaking stress, with a safety factor."
  ],

  quiz: [
    {
      q: "Within the proportional limit, stress is",
      options: ["inversely proportional to strain", "proportional to strain", "independent of strain", "equal to strain"],
      correct: 1,
      why: "Hooke's law states stress ∝ strain within the proportional limit, with Young's modulus as the constant."
    },
    {
      q: "Strain is",
      options: ["force per unit area", "fractional change in configuration", "energy per unit volume", "metres per second"],
      correct: 1,
      why: "Strain is a ratio of like quantities (ΔL/L, ΔV/V or an angle), so it is dimensionless."
    },
    {
      q: "Young's modulus has the same units as",
      options: ["energy", "pressure", "force", "strain"],
      correct: 1,
      why: "Y = stress/strain and strain is dimensionless, so Y has the units of stress: N m⁻² = pascal."
    },
    {
      q: "Which material is least compressible?",
      options: ["air", "water", "steel", "rubber"],
      correct: 2,
      why: "Steel has the largest bulk modulus (~1.6 × 10¹¹ Pa), so it is the least compressible."
    },
    {
      q: "When a wire is stretched, its diameter",
      options: ["increases", "decreases", "stays the same", "depends on the load"],
      correct: 1,
      why: "Poisson's ratio describes the sideways contraction: lateral strain is negative while longitudinal strain is positive."
    }
  ]
};
