export const chapter = {
  id: "physics-09",
  subject: "physics",
  title: "Mechanical Properties of Fluids",
  intro:
    "Fluids — liquids and gases — flow, and that single difference from solids opens up a whole new set of behaviours. Pressure in a fluid acts in every direction at once and grows with depth. A floating body is buoyed up by the weight of the fluid it displaces. A river speeds up where it narrows and slows where it widens. A drop beads up because its surface acts like a stretched skin. This chapter is about all of it: pressure, buoyancy, viscosity, flow, and surface tension, with Bernoulli's theorem as the unifying idea behind much of it.",
  why:
    "Fluids is one of the most application-heavy chapters in Class XI physics: hydraulic lifts, aircraft wings, atomisers, capillary action in plants, blood flow, weather maps. The Board paper mixes definition questions, derivations (pressure with depth, Bernoulli's equation, capillary rise, Stokes' law/terminal velocity) and numericals. The trickiest part is keeping the assumptions straight — streamline, incompressible, non-viscous flow for Bernoulli; small sphere at low speed for Stokes — because applying a formula outside its range is a common source of lost marks.",
  prereq: [
    "Pressure P = F/A and density ρ = m/V from earlier chapters.",
    "Work, energy and conservation of energy from Chapter 5 — Bernoulli's theorem is energy conservation for a fluid element.",
    "Circular motion and streamlines are not needed, but comfort with rates (volume per unit time) helps for the equation of continuity.",
    "Basic trigonometry for the angle of contact and cosθ in capillary rise."
  ],
  objectives: [
    "Explain how pressure in a fluid varies with depth, p = p₀ + ρgh, and why it acts equally in all directions at the same depth.",
    "State Pascal's law and apply it to hydraulic lifts and brakes.",
    "State Archimedes' principle and compute buoyant force and apparent weight.",
    "Define viscosity and coefficient of viscosity, and use Stokes' law F = 6πηrv.",
    "Derive terminal velocity v = 2r²(ρ − σ)g/(9η) for a sphere falling in a viscous fluid.",
    "Distinguish streamline and turbulent flow, and use the equation of continuity A₁v₁ = A₂v₂.",
    "State Bernoulli's theorem p + ½ρv² + ρgh = constant and apply it to simple cases.",
    "Use Torricelli's law v = √(2gh) and explain dynamic lift qualitatively.",
    "Define surface tension and surface energy, and explain excess pressure across a curved surface.",
    "Derive capillary rise h = 2T cosθ/(rρg) and explain wetting via the angle of contact."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for Mechanical Properties of Fluids lists: pressure due to a fluid column and Pascal's law with applications (hydraulic lift and brakes); effect of gravity on fluid pressure; viscosity, Stokes' law, terminal velocity; streamline and turbulent flow, critical velocity; Bernoulli's theorem and its applications; surface energy and surface tension, angle of contact; excess pressure across a curved surface; application of surface tension ideas to drops, bubbles and capillary rise. All topics are covered below; derivations are marked where expected, and the viscous-flow formulas are presented with their range of validity.",
  readMinutes: 38,

  sections: [
    {
      id: "pressure-pascal",
      topic: "Pressure in a fluid and Pascal's law",
      title: "Pressure in a fluid at rest",
      body: `
## Pressure acts in every direction

Unlike a solid, a fluid has no fixed shape, so it cannot sustain a shear stress at rest. The force it exerts on any surface is always perpendicular to that surface, and at a given point the pressure is the same in every direction. This is why a submerged balloon is squeezed equally from all sides and why a dam feels the same horizontal push at a given depth regardless of which way its wall faces.

Pressure is force per unit area:

= p = F / A

with unit the pascal (Pa) = N m⁻². Below the free surface of a liquid, pressure comes from both the atmosphere pressing on the surface and the weight of the liquid above.

## Pressure increases with depth

{{deriv:pressure-depth}}

= p = p₀ + ρgh

where p₀ is the pressure at the free surface (usually atmospheric pressure), ρ the fluid density, g the acceleration due to gravity and h the depth below the surface. Gauge pressure is p − p₀ = ρgh; absolute pressure includes p₀.

Three consequences that carry marks:

1. Pressure depends only on depth, not on the container's shape — the hydrostatic paradox.
2. At the same depth in a connected fluid at rest, pressure is the same everywhere.
3. Pressure increases by about 10⁵ Pa (one atmosphere) for every 10 m of depth in water.

## Pascal's law

A change in pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and to the walls of the container. For a hydraulic lift with two pistons of areas A₁ and A₂:

= F₁ / A₁ = F₂ / A₂

so a small force on a narrow piston produces a large force on a wide piston — force is multiplied by the area ratio, just as a lever multiplies force by the arm ratio. Hydraulic brakes work the same way: the driver's foot force on the master cylinder becomes a large braking force at each wheel.

>> **Pascal's law applies to enclosed fluids at rest.** In a flowing fluid or an open surface the pressure distribution must be found from p = p₀ + ρgh and the flow equations instead.
`
    },
    {
      id: "buoyancy",
      topic: "Buoyancy and Archimedes' principle",
      title: "Buoyancy",
      body: `
## Why bodies float or sink

A body immersed in a fluid experiences pressure on all its surfaces. The pressure is greater on the lower surface than on the upper one (because p = p₀ + ρgh increases with depth), so there is a net upward force — the **buoyant force**:

= F_b = weight of fluid displaced = ρV_displaced g

This is **Archimedes' principle**, and it applies to fully or partially immersed bodies, in liquids or gases.

## Floating

A floating body displaces its own weight of fluid:

= Weight of body = Weight of displaced fluid

A ship floats because its hollow shape lets it displace a large volume of water with relatively little material; its average density (including the air inside) is less than water's. Ice floats on water because ice is less dense than liquid water — an unusual and ecologically important anomaly.

## Apparent weight

A body immersed in a fluid weighs less by the buoyant force:

= W_apparent = W_true − F_b

A 1 kg iron block (weight 9.8 N) fully immersed in water displaces about 1.27 × 10⁻⁴ m³ of water, weighing about 1.25 N, so its apparent weight is about 8.55 N. It feels lighter, but it does not become weightless unless F_b equals its full weight.

>> **The buoyant force comes from the pressure difference between top and bottom, not from "water pushing up" as a separate force.** The same pressure law p = p₀ + ρgh that creates depth-dependent pressure creates buoyancy.
`
    },
    {
      id: "viscosity",
      topic: "Viscosity and Stokes' law",
      title: "Viscosity",
      body: `
## Internal friction in fluids

Real fluids have internal friction — adjacent layers of fluid drag on each other. This is **viscosity**. Pour honey and water side by side and honey flows far more slowly because its viscosity is much larger.

Consider two parallel layers of fluid, area A, moving with speeds v and v + dv, separated by distance dx. The frictional force between them is

= F = ηA (dv/dx)

where η is the **coefficient of viscosity**. This is Newton's law of viscosity. The SI unit of η is Pa·s (or N s m⁻²); the poise (0.1 Pa·s) is still seen in older texts. Typical values: air ~1.8 × 10⁻⁵ Pa·s, water ~10⁻³ Pa·s, honey ~10 Pa·s.

## Stokes' law

For a small sphere of radius r moving slowly through a viscous fluid, Stokes found the viscous drag:

= F = 6πηrv

This applies only when the flow around the sphere is streamline (low Reynolds number — see below), the sphere is rigid and smooth, and the fluid is infinite and at rest far away. It is why dust settles slowly in air and why small droplets in a mist linger.

{{figure:pressure-columns}}

>> **Viscosity falls with temperature for liquids** (weaker intermolecular grip when hotter) but rises for gases (more molecular collisions). That is why engine oil is thinner when hot.
`
    },
    {
      id: "terminal-velocity",
      topic: "Terminal velocity",
      title: "Terminal velocity",
      body: `
## A sphere falling in a viscous fluid

A small sphere released in a viscous fluid experiences three forces: its weight mg downward, the buoyant force ρVg upward, and the viscous drag 6πηrv upward (opposing motion). Initially at rest, drag is zero and it accelerates downward. As speed rises, drag grows until the three forces balance:

= mg = ρVg + 6πηrv

After that there is no net force, so acceleration is zero and the sphere falls at a constant **terminal velocity**.

{{deriv:terminal-velocity-derivation}}

= v_t = 2r²(ρ − σ)g / (9η)

where ρ is the sphere's density and σ the fluid's density. The terminal velocity grows with r² — large drops fall much faster than small mist droplets — and is inversely proportional to viscosity. If σ > ρ (a bubble in liquid, a balloon in air), the terminal velocity is negative: the object rises at constant speed instead.

>> **Raindrops.** A cloud droplet of radius 10⁻⁵ m has terminal velocity about 1 cm s⁻¹ — it can stay suspended for hours. A 2 mm raindrop falls at several metres per second. Without terminal velocity, every falling object would keep accelerating and rain would be dangerous.
`
    },
    {
      id: "flow-bernoulli",
      topic: "Flow and Bernoulli's theorem",
      title: "Streamline flow, continuity and Bernoulli's theorem",
      body: `
## Streamline and turbulent flow

In **streamline (laminar) flow**, every particle passing a given point follows the same path with the same velocity; streamlines never cross and the flow is orderly. Above a **critical velocity**, the flow becomes **turbulent**: eddies and vortices form, mixing layers and dissipating energy. The transition is governed by the Reynolds number (dimensionless):

= Re = ρvd/η

where d is a characteristic size (e.g. pipe diameter). Small Re means streamline flow; large Re means turbulent flow. Smoke rising from a cigarette starts streamline, then turns turbulent — a visible transition.

## Equation of continuity

For an incompressible fluid in streamline flow through a pipe of varying cross-section, the volume flowing per second is the same at every section:

= A₁v₁ = A₂v₂

Narrow the pipe and the speed rises; widen it and the speed falls. That is why a stream of water from a tap narrows as it falls — the speed increases under gravity, so by continuity the area must decrease.

## Bernoulli's theorem

{{deriv:bernoulli}}

= p + ½ρv² + ρgh = constant

along a streamline, for streamline flow of an incompressible, non-viscous fluid. Pressure energy, kinetic energy per unit volume and potential energy per unit volume sum to a constant. Where the fluid moves faster, the pressure is lower.

{{figure:bernoulli}}

## Dynamic lift

A wing is shaped so air moves faster over the top surface than the bottom; by Bernoulli, the pressure on top is lower, producing an upward lift force. Spin a moving ball (Magnus effect) and the same idea makes it curve. Bernoulli is an energy statement, so it applies between any two points on the same streamline — never across turbulent eddies, and not when viscosity drains energy over long distances.

>> **Bernoulli's limits.** It assumes incompressible, non-viscous, streamline flow. Air at ordinary speeds is approximately incompressible; water in a long pipe loses energy to viscosity, so Bernoulli gives only the ideal picture there.
`
    },
    {
      id: "torricelli",
      topic: "Torricelli's law and dynamic lift",
      title: "Torricelli's law",
      body: `
## Efflux from a tank

A tank of liquid open to the atmosphere has a small hole at depth h below the free surface. Applying Bernoulli between the surface (point 1) and the hole (point 2): both are at atmospheric pressure, the surface speed is approximately zero (large tank), and the height difference is h:

= p₀ + 0 + ρgh = p₀ + ½ρv² + 0

so

= v = √(2gh)

This is **Torricelli's law**: the efflux speed equals the speed a body would acquire falling freely through height h. It does not depend on the density of the liquid or the size of the hole (as long as the hole is small compared with the tank).

## Dynamic lift — a closer look

The upward force on a wing or a spinning ball is often called dynamic lift. Bernoulli's pressure difference explains part of it; the deflection of air downward by the wing (Newton's third law) explains the rest. For numerical work at this level, use Bernoulli: faster flow over the top means lower pressure on top, hence lift.

> A wing has air speed 60 m s⁻¹ over the top and 50 m s⁻¹ below. With ρ_air = 1.3 kg m⁻³, the pressure difference is Δp = ½ρ(v_bottom² − v_top²)? Careful: faster on top means lower pressure on top, so p_bottom − p_top = ½ρ(v_top² − v_bottom²) = ½ × 1.3 × (3600 − 2500) = 715 Pa. Over a wing area of 20 m² that is a lift of about 1.4 × 10⁴ N.
`
    },
    {
      id: "surface-tension",
      topic: "Surface tension and surface energy",
      title: "Surface tension",
      body: `
## A stretched skin at the surface

Molecules inside a liquid are pulled equally in all directions by their neighbours, but a molecule at the surface has neighbours only below and to the sides — it is pulled inward. The surface therefore behaves like a stretched elastic membrane, contracting to the smallest possible area. That contraction is **surface tension**:

= T = F / l

force per unit length along the surface, unit N m⁻¹. Surface tension is also **surface energy per unit area**: creating new surface of area A requires work T A, because molecules must be dragged from the interior to the surface against the inward pull.

{{figure:surface-tension}}

## Angle of contact

When a liquid meets a solid, the angle between the tangent to the liquid surface and the solid surface, measured inside the liquid, is the **angle of contact** θ. Water on clean glass has θ ≈ 0° (wets and spreads); mercury on glass has θ ≈ 140° (does not wet, beads up). Wetting means θ < 90°; non-wetting means θ > 90°.

## Temperature and impurities

Surface tension decreases with temperature and vanishes at the critical temperature. Dissolved substances change it: soap lowers water's surface tension, which is why soap solution spreads into thin films and cleans greasy surfaces — low surface tension lets the solution penetrate small crevices.

>> **Surface tension is a property of the pair of substances**, liquid and solid (or liquid and air), not of the liquid alone. Water's surface tension against air is about 72 × 10⁻³ N m⁻¹; against other media it differs.
`
    },
    {
      id: "excess-pressure",
      topic: "Excess pressure, drops, bubbles and capillary rise",
      title: "Excess pressure and capillarity",
      body: `
## Excess pressure across a curved surface

A curved liquid surface has excess pressure on the concave side. For a spherical drop of radius r with one surface:

= p_inside − p_outside = 2T/r

A soap bubble has **two** surfaces (inside and outside), so its excess pressure is 4T/r. The smaller the drop or bubble, the larger the excess pressure — tiny droplets are at very high internal pressure, which is why they evaporate or coalesce readily.

## Drops and bubbles

Surface tension pulls a free drop into a sphere — the shape of minimum surface area for a given volume. Raindrops are therefore approximately spherical (though large ones flatten from air resistance). A soap bubble is spherical for the same reason, with the added twist that the pressure inside exceeds outside by 4T/r.

## Capillary rise

When a narrow tube is dipped in a wetting liquid, surface tension pulls the liquid up. Balancing the upward surface-tension force 2πrT cosθ against the weight of the raised column πr²hρg:

{{deriv:capillary-rise}}

= h = 2T cosθ / (rρg)

The rise is larger for narrower tubes, larger surface tension, smaller density, and better wetting (cosθ closer to 1). For mercury in glass, θ ≈ 140° so cosθ < 0 and the level is depressed instead — mercury is pushed down in a capillary.

> Water (T ≈ 72 × 10⁻³ N m⁻¹, θ ≈ 0) in a glass capillary of radius 0.5 mm rises to h = 2 × 72 × 10⁻³ / (0.5 × 10⁻³ × 1000 × 9.8) ≈ 0.029 m ≈ 2.9 cm. A 0.1 mm capillary would give about 15 cm.

>> **Capillary action is how water climbs in soil and plant xylem**, and how ink reaches a fountain-pen tip — small pores act as capillaries.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Pressure at depth
Q: Find the absolute pressure at 30 m depth in a lake. Take ρ = 1000 kg m⁻³, p₀ = 1.0 × 10⁵ Pa, g = 9.8 m s⁻².
S: Gauge pressure = ρgh = 1000 × 9.8 × 30 = 2.94 × 10⁵ Pa.
S: Absolute pressure = p₀ + ρgh = 1.0 × 10⁵ + 2.94 × 10⁵.
A: 3.94 × 10⁵ Pa, about 3.9 atmospheres.
C: Always add atmospheric pressure for absolute pressure; gauge pressure omits it.
\`\`\`

\`\`\`ex
Example 2 · Hydraulic lift
Q: A hydraulic lift has a narrow piston of area 0.01 m² and a wide piston of area 0.5 m². What load can be lifted by a 200 N force on the narrow piston?
S: Pascal's law: F₂/A₂ = F₁/A₁, so F₂ = F₁ × A₂/A₁.
S: F₂ = 200 × 0.5/0.01 = 10 000 N.
A: A load of 10 000 N (about 1000 kgf) can be lifted.
C: The force is multiplied by the area ratio, 50 here — the same idea as a lever.
\`\`\`

\`\`\`ex
Example 3 · Buoyancy and apparent weight
Q: A solid of volume 2 × 10⁻⁴ m³ and density 8000 kg m⁻³ is immersed in water. Find its apparent weight. Take g = 9.8 m s⁻².
S: True weight = ρ_solid Vg = 8000 × 2 × 10⁻⁴ × 9.8 = 15.68 N.
S: Buoyant force = ρ_water Vg = 1000 × 2 × 10⁻⁴ × 9.8 = 1.96 N.
S: Apparent weight = 15.68 − 1.96 = 13.72 N.
A: 13.72 N — the solid feels about 12.5% lighter.
C: The buoyant force equals the weight of displaced water, not of the solid.
\`\`\`

\`\`\`ex
Example 4 · Stokes' law and terminal velocity
Q: A steel ball of radius 1.0 mm and density 7800 kg m⁻³ falls through oil of density 900 kg m⁻³ and viscosity 1.0 Pa·s. Find its terminal velocity. Take g = 9.8 m s⁻².
S: v_t = 2r²(ρ − σ)g/(9η) = 2 × (10⁻³)² × (6900) × 9.8/(9 × 1.0).
S: Numerator ≈ 1.35 × 10⁻¹, denominator 9, so v_t ≈ 1.5 × 10⁻² m s⁻¹.
A: About 1.5 cm s⁻¹ — the ball falls slowly in the thick oil.
C: The small radius squared makes v_t tiny; high η slows it further.
\`\`\`

\`\`\`ex
Example 5 · Equation of continuity
Q: Water flows through a pipe of area 4.0 cm² at 2.0 m s⁻¹. The pipe narrows to 1.0 cm². Find the new speed.
S: A₁v₁ = A₂v₂, so v₂ = A₁v₁/A₂ = 4.0 × 2.0/1.0.
A: 8.0 m s⁻¹ — the speed quadruples as the area quarters.
C: Narrower means faster, for an incompressible fluid in streamline flow.
\`\`\`

\`\`\`ex
Example 6 · Bernoulli and dynamic lift
Q: Air flows over a wing at 70 m s⁻¹ on top and 60 m s⁻¹ below. Take ρ_air = 1.3 kg m⁻³. Find the pressure difference and the lift on a 25 m² wing.
S: p_bottom − p_top = ½ρ(v_top² − v_bottom²) = ½ × 1.3 × (4900 − 3600) = 845 Pa.
S: Lift = Δp × A = 845 × 25 = 2.1 × 10⁴ N.
A: Pressure is 845 Pa lower on top; lift ≈ 2.1 × 10⁴ N.
C: Faster flow on top → lower pressure on top → upward lift.
\`\`\`

\`\`\`ex
Example 7 · Torricelli's law
Q: A tank has a small hole 5.0 m below the free surface. Find the efflux speed. Take g = 9.8 m s⁻².
S: v = √(2gh) = √(2 × 9.8 × 5.0) = √98.
A: v ≈ 9.9 m s⁻¹, independent of the liquid's density.
C: The same speed as a body falling freely through 5 m.
\`\`\`

\`\`\`ex
Example 8 · Capillary rise
Q: Water rises in a glass capillary of radius 0.2 mm. Take T = 72 × 10⁻³ N m⁻¹, θ = 0°, ρ = 1000 kg m⁻³, g = 9.8 m s⁻². Find h.
S: h = 2T cosθ/(rρg) = 2 × 72 × 10⁻³ × 1/(0.2 × 10⁻³ × 1000 × 9.8).
S: Numerator 0.144, denominator 1.96, so h ≈ 0.0735 m.
A: About 7.4 cm.
C: Halving the radius doubles the rise; mercury in the same tube would be depressed.
\`\`\`
`
    }
  ],

  formulas: [
    ["p = p₀ + ρgh", "Pressure at depth h in a fluid at rest."],
    ["F₁/A₁ = F₂/A₂", "Pascal's law for a hydraulic press."],
    ["F_b = ρV_displaced g", "Archimedes' principle — buoyant force."],
    ["W_app = W_true − F_b", "Apparent weight in a fluid."],
    ["F = ηA(dv/dx)", "Newton's law of viscosity."],
    ["F = 6πηrv", "Stokes' law — drag on a small sphere."],
    ["v_t = 2r²(ρ − σ)g/(9η)", "Terminal velocity of a sphere in a viscous fluid."],
    ["A₁v₁ = A₂v₂", "Equation of continuity for incompressible flow."],
    ["p + ½ρv² + ρgh = constant", "Bernoulli's equation along a streamline."],
    ["v = √(2gh)", "Torricelli's law — efflux speed from a depth h."],
    ["T = F/l", "Surface tension — force per unit length."],
    ["p_in − p_out = 2T/r", "Excess pressure inside a drop (one surface)."],
    ["p_in − p_out = 4T/r", "Excess pressure inside a soap bubble (two surfaces)."],
    ["h = 2T cosθ/(rρg)", "Capillary rise in a tube of radius r."]
  ],

  mistakes: [
    "Forgetting atmospheric pressure p₀ when computing absolute pressure at depth.",
    "Thinking fluid pressure acts only downward — it acts equally in all directions at a point.",
    "Applying Bernoulli's equation across streamlines or in turbulent flow, where it is not valid.",
    "Using Stokes' law for large, fast objects where the flow is turbulent — it is only for slow, streamline flow around a small sphere.",
    "Confusing a drop (one surface, excess pressure 2T/r) with a soap bubble (two surfaces, 4T/r).",
    "Using diameter instead of radius in excess-pressure or capillary-rise formulas.",
    "Getting the sign of cosθ wrong — mercury (θ > 90°) is depressed in a capillary, not raised.",
    "Believing Bernoulli's 'faster flow means lower pressure' applies to any two points, even across a turbulent region.",
    "Forgetting that Archimedes' buoyant force equals the weight of displaced fluid, not of the immersed body.",
    "Mixing up dynamic lift's Bernoulli explanation with the complete picture — both pressure deflection and airflow deflection contribute."
  ],

  summary: [
    "Pressure in a fluid at rest is p = p₀ + ρgh and acts equally in all directions at the same depth.",
    "Pascal's law: an applied pressure is transmitted undiminished through an enclosed fluid — the basis of hydraulic lifts and brakes.",
    "Archimedes' principle: the buoyant force equals the weight of the displaced fluid; a floating body displaces its own weight of fluid.",
    "Viscosity is internal fluid friction, F = ηA(dv/dx); Stokes' drag on a small sphere is F = 6πηrv.",
    "A sphere falling in a viscous fluid reaches terminal velocity v_t = 2r²(ρ − σ)g/(9η), when weight, buoyancy and drag balance.",
    "Streamline flow is orderly; above a critical velocity (set by Reynolds number) flow becomes turbulent.",
    "Continuity: A₁v₁ = A₂v₂ for incompressible flow — narrower means faster.",
    "Bernoulli's theorem: p + ½ρv² + ρgh is constant along a streamline for streamline, incompressible, non-viscous flow.",
    "Torricelli's law: efflux speed from depth h is v = √(2gh), independent of liquid density.",
    "Surface tension T = F/l makes the surface contract; excess pressure is 2T/r (drop) or 4T/r (bubble); capillary rise is h = 2T cosθ/(rρg)."
  ],

  quiz: [
    {
      q: "Pressure at a depth h in a liquid of density ρ, with atmospheric pressure p₀ at the surface, is",
      options: ["ρgh", "p₀ + ρgh", "p₀ − ρgh", "ρg/h"],
      correct: 1,
      why: "Absolute pressure includes the atmosphere pushing on the surface: p = p₀ + ρgh. ρgh alone is the gauge pressure."
    },
    {
      q: "A hydraulic lift works on",
      options: ["Archimedes' principle", "Pascal's law", "Bernoulli's theorem", "Torricelli's law"],
      correct: 1,
      why: "Pascal's law transmits applied pressure undiminished through an enclosed fluid, multiplying force by the piston-area ratio."
    },
    {
      q: "The buoyant force on a fully immersed body equals",
      options: ["the body's weight", "the weight of displaced fluid", "the body's mass times g", "zero"],
      correct: 1,
      why: "Archimedes' principle: buoyant force = weight of fluid displaced by the body."
    },
    {
      q: "In streamline flow through a pipe that narrows, the fluid speed",
      options: ["increases", "decreases", "stays the same", "becomes turbulent"],
      correct: 0,
      why: "Continuity A₁v₁ = A₂v₂: smaller area means larger speed for an incompressible fluid."
    },
    {
      q: "For a soap bubble of radius r and surface tension T, the excess pressure inside is",
      options: ["2T/r", "4T/r", "T/r", "2T/r²"],
      correct: 1,
      why: "A soap bubble has two liquid surfaces (inside and outside), so excess pressure is 4T/r; a drop with one surface has 2T/r."
    }
  ]
};
