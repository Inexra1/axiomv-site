export const chapter = {
  id: "physics-05",
  subject: "physics",
  title: "Work, Energy and Power",
  intro:
    "Force and acceleration tell you how a motion unfolds moment by moment. Energy tells you something different and often more useful: what a body is capable of, regardless of the route it took to get there. A roller coaster at the top of a hill has the same energy whatever path brought it up, and that fact lets you find its speed at the bottom without knowing anything about the track's shape. This chapter builds that shortcut, starting from a single scalar product and ending with collisions, where momentum and energy together pin down what happens.",
  why:
    "Energy is the quantity that survives when mechanics gets complicated. In the next chapters it handles rotational motion, springs, fluids and oscillations; in Class XII it underpins thermodynamics and electromagnetism. The Board paper tests three separate skills: computing work for a force at an angle, using conservation of energy for a body on a track or in a spring, and analysing collisions with momentum and the coefficient of restitution. Power questions are usually numerical and appear in the one-mark section.",
  prereq: [
    "Vectors from Chapter 3, in particular the dot product and resolving into components.",
    "Newton's second law and the equations of uniformly accelerated motion, including v² = u² + 2as.",
    "The idea of a variable force, since work is defined by an integral even though this chapter mostly uses constant forces.",
    "Basic integration of polynomials, if you want to follow the general derivation of the work–energy theorem."
  ],
  objectives: [
    "Compute the work done by a constant force using W = Fd cos θ, and state its sign in each case.",
    "Use the work–energy theorem for a body under several forces.",
    "Define kinetic and potential energy, and use conservation of mechanical energy.",
    "State the conditions under which mechanical energy is conserved and identify dissipative forces.",
    "Analyse the motion of a body on a smooth curved track and in a spring-mass system.",
    "Define power and compute average and instantaneous power.",
    "Analyse elastic and inelastic collisions in one dimension using momentum and energy.",
    "Use the coefficient of restitution and explain its limits."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for Work, Energy and Power lists: work done by a constant force and a variable force; kinetic energy; work–energy theorem; power; notion of potential energy; potential energy as a function of position; conservative and non-conservative forces; conservation of mechanical energy (kinetic and potential energies); non-conservative forces, motion in a vertical circle; elastic and inelastic collisions in one and two dimensions. " +
    "One note on emphasis. The syllabus asks for collisions in two dimensions as well as one, so oblique collisions are included here, but with the algebra restricted to the case of equal masses and one body initially at rest — the treatment you are expected to reproduce. Work done by a variable force is named explicitly, so the integral definition and the area-under-the-graph reading are examinable even though most numerical work uses constant forces.",
  readMinutes: 32,

  sections: [
    {
      id: "work",
      topic: "Work done by a constant and a variable force",
      title: "Work: the transfer of energy by a force",
      body: `
## The definition for a constant force

Work is the product of the force and the displacement, counted only to the extent that the force points along the displacement:

= W = F d cos θ

where θ is the angle between the force and the displacement. Work is a **scalar**, even though both factors are vectors — it is the dot product F · d.

The SI unit is the joule: 1 J = 1 N m, the work done by a 1 N force moving a body 1 m along its own direction.

{{figure:work-sign}}
## The sign matters

- **Positive work** when θ < 90°: the force has a component along the motion, and it adds energy. A rope pulling a sledge at 30° does positive work.
- **Zero work** when θ = 90°: the force is perpendicular to the motion. The centripetal force in uniform circular motion does no work, which is why the speed does not change.
- **Negative work** when θ > 90°: the force opposes the motion and removes energy. Friction does negative work.

Three cases that students routinely mark zero and should not. A porter carrying a load on his head and walking horizontally does **no** work against gravity, because the force (upward) is perpendicular to the displacement (horizontal). A coolie lifting a load does positive work against gravity. A body pushed along a rough floor by a horizontal force has both positive work from the push and negative work from friction.

>> **"Work done by a force" needs the body named.** The same force can do positive work on one body and negative work on another — the force of gravity does positive work on a falling stone and negative work on a rising one. Always specify which force, on which body.

## Work by a variable force

For a force that changes with position, split the displacement into small pieces over which the force is nearly constant, add the contributions, and take the limit:

= W = ∫F dx  (one dimension), W = ∫F · dr (general)

Graphically, the work is the **area under the force–displacement graph**. For a spring obeying F = kx from 0 to x, the area is a triangle of base x and height kx, giving W = ½kx² — the same result as the integral, which is why springs store energy in that form.

## Work by a force at an angle: a worked case

> A block is pulled across a floor by a 50 N force at 37° above the horizontal for 4.0 m.
>
> W = Fd cos θ = 50 × 4.0 × cos 37° = 50 × 4.0 × 0.799 = 160 J.
>
> Only the horizontal component 50 cos 37° = 39.9 N does work. The vertical component changes the normal reaction and therefore the friction, but does no work itself.

## Work done by friction

Friction always acts along the surface, opposite to the relative sliding, so θ = 180° and cos θ = −1:

= W_friction = −f_k d

This work is negative and irreversible — it does not reappear as mechanical energy, it becomes internal energy in the surfaces. That is the distinguishing feature of a non-conservative force.
`
    },
    {
      id: "kinetic",
      topic: "Kinetic energy and the work–energy theorem",
      title: "Kinetic energy and the work–energy theorem",
      body: `
## Kinetic energy

The kinetic energy of a body of mass m moving with speed v is

= K = ½mv²

Like work, it is a scalar with units of joules. It is always non-negative — v² cannot be negative — which is why kinetic energy can never be "removed" below zero.

Two forms are useful. In terms of momentum, K = p²/2m, which is why a bullet has far more kinetic energy than a ball of the same momentum but greater mass. In components, K = ½m(vₓ² + v_y²), so kinetic energy is additive across directions.

>> **Kinetic energy is not conserved; it is transformed.** If a body's speed changes, its kinetic energy changes, and something must have done work on it. Being clear about this prevents the common error of writing ½mv² before and after an inelastic collision and expecting them to match.

## The work–energy theorem

{{deriv:work-energy-theorem}}

The statement to remember:

= W_net = ΔK = K_final − K_initial

The work in this equation is the work done by the **net** force. Equivalently, it is the sum of the works done by each force individually — commonly the applied force (positive), friction (negative) and gravity (either sign).

## Using it well

The theorem is most valuable when you know the force and want the speed, or know the speed and want the stopping distance, without caring about the time.

> A 1000 kg car travelling at 20 m s⁻¹ brakes to rest over 40 m. What is the braking force?
>
> ΔK = 0 − ½(1000)(400) = −2.0 × 10⁵ J.
>
> W = −F × 40 = −2.0 × 10⁵ J, so F = 5.0 × 10³ N.

Notice that the answer does not need the time, and that the force is independent of the braking profile — a harder brake at the start and a softer one at the end gives the same average force over the same distance. One iteration of this calculation shows why stopping distance rises with the square of the speed: doubling v quadruples the distance for the same force.

## A block on an incline

A 2 kg block slides 5 m down a 30° frictionless incline from rest. The component of weight along the plane is mg sin 30° = 9.8 N, so W = 9.8 × 5 = 49 J. Then ½mv² = 49 gives v = 7.0 m s⁻¹ — the same answer as using v² = 2as with a = g sin 30°.

The energy route is shorter, and it also works if the incline is curved, which the kinematics route cannot handle.
`
    },
    {
      id: "potential",
      topic: "Potential energy, conservative forces and conservation of energy",
      title: "Potential energy and the conservation of mechanical energy",
      body: `
{{figure:energy-exchange}}
## Potential energy

Potential energy is energy stored in the configuration of a system because of the forces between its parts. It is defined only for **conservative** forces, and only differences of potential energy have physical meaning.

= U_gravity = mgh, with h measured from a chosen reference level

The reference level is arbitrary. Taking h = 0 at the floor and at the tabletop gives different values of U for the same book, but the same change in U as it falls.

## Conservative forces

{{deriv:conservative-force}}

| Force | Conservative? | Potential energy |
| Gravity near the surface | Yes | mgh |
| Spring force | Yes | ½kx² |
| Gravitational, general | Yes | −GMm/r |
| Electrostatic | Yes | kq₁q₂/r |
| Friction | No | none defined |
| Air resistance | No | none defined |

The test is whether the work done moving between two points depends on the path. Gravity passes: lifting a book to a shelf does mgh whatever route you take. Friction fails: sliding a box from A to B across a rough floor costs more energy the longer the path.

## Conservation of mechanical energy

If only conservative forces do work, then

= K + U = constant, or K₁ + U₁ = K₂ + U₂

This is the single most useful equation in the chapter. The recipe is always the same: choose a reference level, write the total energy at two points, equate, and solve.

> A 0.5 kg ball is released from rest at a height of 5 m and falls onto a spring of stiffness 200 N m⁻¹. How far is the spring compressed at the moment the ball stops?
>
> Taking the lowest point as the zero of gravitational potential energy and letting x be the compression:
>
> m g (5 + x) = ½ k x², so 0.5 × 9.8 × (5 + x) = 100 x².
>
> That is 100x² − 4.9x − 24.5 = 0, giving x = 0.52 m. Notice that the height the ball falls through includes x — a step students often omit.

## When mechanical energy is not conserved

If friction or air resistance acts, the total mechanical energy decreases and the loss appears as internal energy:

= K₁ + U₁ = K₂ + U₂ + f d

where f d is the work against friction. This is still a conservation statement — energy is conserved — but mechanical energy alone is not.

## Motion in a vertical circle

A body of mass m on a string of length r moving in a vertical circle has a speed that varies with height. Using energy between the top and an arbitrary point at angle θ from the lowest position:

= v² = v_bottom² − 2gr(1 − cos θ)

At the top, the requirement that the string stay taut gives the minimum speed there: v_top ≥ √(gr). Energy conservation then fixes the minimum speed at the bottom:

> ½m v_bottom² = ½m v_top² + mg(2r), with v_top² = gr, so v_bottom² = 5gr.

That is the standard result v_bottom = √(5gr), and the tension at the bottom in this limiting case is 6mg.
`
    },
    {
      id: "power",
      topic: "Power and efficiency",
      title: "Power",
      body: `
Power is the rate at which work is done or energy is transferred.

= P = W/t (average), P = dW/dt (instantaneous)

The SI unit is the watt: 1 W = 1 J s⁻¹. The practical units are the kilowatt (10³ W) and the horsepower (1 hp ≈ 746 W), which survives from the era of steam engines.

## Power and velocity

For a force acting on a body moving with velocity v, the instantaneous power is

= P = F · v = Fv cos θ

If the force is along the motion, P = Fv. That relation explains a great deal: at constant power a car accelerates less and less as its speed rises, because the force available falls as F = P/v.

> A car engine delivers 40 kW. At 10 m s⁻¹ the driving force is 4000 N; at 20 m s⁻¹ it is only 2000 N. This is why overtaking takes longer at high speed and why top speed occurs when the driving force just balances the total drag.

## Average versus instantaneous

Average power uses the total work over the total time; instantaneous power uses the value at one moment. For a constant force and constant velocity they coincide, and the distinction only matters when either varies — accelerating cars, wind turbines, a weightlifter.

## Efficiency

= efficiency η = useful output energy / total input energy

It is a dimensionless number between 0 and 1, often quoted as a percentage. No real device reaches 100%, because friction, heat loss and electrical resistance always divert some energy. An incandescent lamp is about 5% efficient, a petrol engine about 25–30%, an electric motor about 85–90%, and a human being on a bicycle about 20–25%.

## A numerical example of both forms

A 60 kg person climbs a flight of 20 steps, each 0.20 m high, in 12 s. The work against gravity is mgh = 60 × 9.8 × 4.0 = 2352 J, so the average power is 2352/12 = 196 W. If the same person ran up in 4 s the power would be 588 W — and that, not the work, is why running upstairs is harder.
`
    },
    {
      id: "collisions",
      topic: "Elastic and inelastic collisions",
      title: "Collisions in one and two dimensions",
      body: `
{{figure:collisions}}
A collision is an interaction in which two bodies exchange momentum over a short time. Whatever the details, the total momentum is conserved because the internal forces are equal and opposite and the external forces during the short impact are negligible.

What is not always conserved is kinetic energy. That distinction splits collisions into three categories.

- **Elastic**: momentum and kinetic energy are both conserved. Ideal gas molecules, billiard balls and steel spheres approximate this.
- **Inelastic**: momentum is conserved, kinetic energy is not; some becomes heat, sound or deformation.
- **Perfectly inelastic**: the bodies stick together, and the kinetic energy loss is the maximum the conservation of momentum allows.

## Elastic collision in one dimension

{{deriv:elastic-collision}}

## Perfectly inelastic collision

If the bodies stick, the common velocity follows from momentum alone:

= v = (m₁u₁ + m₂u₂)/(m₁ + m₂)

The fraction of kinetic energy lost is a standard result worth knowing:

= fraction lost = m₂/(m₁ + m₂)  (when m₂ is initially at rest)

So a bullet of 10 g fired into a 10 kg block loses about 99.9% of its kinetic energy — which is why ballistic pendulums are hard to calibrate and why the bullet heats the block rather than bouncing.

## Coefficient of restitution

The coefficient of restitution summarises how elastic a collision is:

= e = (v₂ − v₁)/(u₁ − u₂) = relative speed of separation / relative speed of approach

with e = 1 for elastic, e = 0 for perfectly inelastic, and 0 < e < 1 in between. For a ball dropped from height h that rebounds to h′, energy conservation on each leg of the motion gives e = √(h′/h) — the standard experimental method of measuring e.

## Two-dimensional collisions

When one body strikes another obliquely, momentum is conserved in both directions independently:

= m₁u₁ = m₁v₁ cos θ₁ + m₂v₂ cos θ₂  (along the incident direction)
= 0 = m₁v₁ sin θ₁ − m₂v₂ sin θ₂  (perpendicular to it)

For an elastic collision the kinetic energy equation is a third constraint. The clean case is **equal masses with one initially at rest**: the two outgoing velocities are perpendicular. That result — the signature of billiard-ball collisions — follows from combining the three equations, and is worth remembering as a qualitative fact even when the algebra is not required.

>> **Momentum is a vector; energy is a scalar.** In two dimensions, momentum conservation gives two equations and kinetic energy one. Counting equations against unknowns is the quickest way to see whether a problem is solvable.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Work by a force at an angle
Q: A 200 N force at 30° to the horizontal pulls a crate 6 m along the floor. Find the work done.
S: W = Fd cos θ = 200 × 6 × cos 30°.
S: cos 30° = 0.866, so W = 200 × 6 × 0.866.
A: 1.04 × 10³ J.
C: Only the horizontal component does work; the vertical component merely reduces the normal reaction.
\`\`\`

\`\`\`ex
Example 2 · Stopping distance from the work–energy theorem
Q: A 1200 kg car at 15 m s⁻¹ is brought to rest by a constant braking force of 6000 N. Find the stopping distance.
S: ΔK = 0 − ½(1200)(225) = −1.35 × 10⁵ J.
S: W = −Fd = −6000d, so 6000d = 1.35 × 10⁵.
A: d = 22.5 m.
C: Doubling the speed would quadruple the distance, not double it.
\`\`\`

\`\`\`ex
Example 3 · Energy on a slide
Q: A child of mass 30 kg slides from rest down a 4.0 m high slide and reaches the bottom at 7.0 m s⁻¹. Find the energy lost to friction.
S: Initial energy = mgh = 30 × 9.8 × 4.0 = 1176 J.
S: Final kinetic energy = ½(30)(49) = 735 J.
A: 441 J is lost, about 38% of the initial energy.
C: The loss is positive, as it must be for a dissipative force.
\`\`\`

\`\`\`ex
Example 4 · Spring compression
Q: A 2 kg block slides on a frictionless surface at 3 m s⁻¹ and hits a spring of k = 400 N m⁻¹. Find the maximum compression.
S: All kinetic energy becomes spring potential energy: ½mv² = ½kx².
S: ½(2)(9) = 9 J = ½(400)x² = 200x².
S: x² = 9/200 = 0.045.
A: x = 0.21 m.
C: The heavier the block at the same speed, the larger the compression, since the energy is proportional to mass.
\`\`\`

\`\`\`ex
Example 5 · Minimum speed around a vertical loop
Q: A marble of mass 0.05 kg is to complete a vertical circular loop of radius 0.5 m. Find the minimum speed at the bottom.
S: The minimum speed at the top is √(gr) = √(0.5 × 9.8) = 2.21 m s⁻¹.
S: Energy from the bottom to the top: ½v² = ½(2.21)² + 2(9.8)(0.5).
S: v² = 4.90 + 19.6 = 24.5.
A: v = 4.95 m s⁻¹, which is √(5gr) as expected.
C: The mass cancels entirely — a heavier marble needs the same speed.
\`\`\`

\`\`\`ex
Example 6 · Power of a pump
Q: A pump lifts 500 kg of water per minute through 12 m. Find its useful power output. Take g = 9.8 m s⁻².
S: Work per minute = mgh = 500 × 9.8 × 12 = 58 800 J.
S: Power = 58 800/60.
A: 980 W.
C: If the pump is 70% efficient, the electrical input must be 980/0.70 = 1.4 kW.
\`\`\`

\`\`\`ex
Example 7 · Perfectly inelastic collision
Q: A 0.02 kg bullet at 400 m s⁻¹ embeds in a 2 kg block at rest on a frictionless surface. Find the final speed and the kinetic energy lost.
S: Momentum: 0.02 × 400 = 8.0 kg m s⁻¹, and the combined mass is 2.02 kg, so v = 3.96 m s⁻¹.
S: Initial K = ½(0.02)(400²) = 1600 J; final K = ½(2.02)(15.7) = 15.9 J.
A: 3.96 m s⁻¹ and about 1584 J lost, that is 99% of the initial energy.
C: The fraction lost, m₂/(m₁ + m₂), is 2/2.02 = 99%, matching.
\`\`\`

\`\`\`ex
Example 8 · Elastic collision with equal masses
Q: A 0.2 kg ball at 5 m s⁻¹ strikes an identical ball at rest elastically. Find the velocities afterwards.
S: For equal masses, the formulas give v₁ = 0 and v₂ = u₁.
S: Check with momentum: before 1.0 kg m s⁻¹, after 0.2 × 0 + 0.2 × 5 = 1.0 kg m s⁻¹.
S: Check with energy: before 2.5 J, after 2.5 J.
A: The first ball stops and the second moves off at 5 m s⁻¹.
C: This is Newton's cradle, and the check is that both conservation laws hold.
\`\`\`
`
    }
  ],

  formulas: [
    ["W = Fd cos θ = F · d", "Work by a constant force; scalar, in joules."],
    ["W = ∫F dx", "Work by a variable force; area under the F–x graph."],
    ["K = ½mv² = p²/2m", "Kinetic energy."],
    ["W_net = ΔK", "Work–energy theorem."],
    ["U = mgh", "Gravitational potential energy near the surface."],
    ["U = ½kx²", "Elastic potential energy of a spring."],
    ["K₁ + U₁ = K₂ + U₂", "Conservation of mechanical energy, conservative forces only."],
    ["K₁ + U₁ = K₂ + U₂ + fd", "With friction, energy lost to heat."],
    ["v_bottom = √(5gr)", "Minimum speed at the bottom of a vertical loop."],
    ["v_top = √(gr)", "Minimum speed at the top of a vertical loop."],
    ["P = W/t", "Average power."],
    ["P = Fv cos θ", "Instantaneous power."],
    ["η = useful output / total input", "Efficiency, dimensionless."],
    ["m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂", "Momentum conservation in a collision."],
    ["v = (m₁u₁ + m₂u₂)/(m₁ + m₂)", "Common velocity after a perfectly inelastic collision."],
    ["e = (v₂ − v₁)/(u₁ − u₂)", "Coefficient of restitution."],
    ["e = √(h′/h)", "Restitution from rebound height."],
    ["v₁ = ((m₁ − m₂)u₁ + 2m₂u₂)/(m₁ + m₂)", "Elastic collision, first body's final velocity."]
  ],

  mistakes: [
    "Forgetting the cos θ and using Fd for a force at an angle to the displacement.",
    "Claiming the normal reaction or centripetal force does work — both are perpendicular to the motion.",
    "Writing work as positive for friction.",
    "Equating ½mv² before and after an inelastic collision.",
    "Omitting the compression of the spring when computing the height a body falls through.",
    "Using conservation of mechanical energy when friction acts without accounting for the loss.",
    "Confusing power with energy: a more powerful engine does not do more work, it does the same work faster.",
    "Assuming all collisions conserve kinetic energy.",
    "Forgetting that momentum is a vector, so a rebound reverses the sign.",
    "Using v_bottom = √(2gr) instead of √(5gr) for a vertical loop — that is the speed needed to just reach the top, not to stay in contact."
  ],

  summary: [
    "Work is W = Fd cos θ, a scalar; it is positive below 90°, zero at 90° and negative above 90°.",
    "For a variable force, work is the area under the force–displacement graph.",
    "Kinetic energy is ½mv², and the work–energy theorem states W_net = ΔK.",
    "Potential energy is defined only for conservative forces, where work is path-independent.",
    "Mechanical energy is conserved when only conservative forces act; friction converts it to internal energy.",
    "A body in a vertical loop needs √(5gr) at the bottom and √(gr) at the top.",
    "Power is the rate of doing work, P = Fv for a force along the motion.",
    "Momentum is conserved in every collision; kinetic energy only in elastic ones.",
    "In a perfectly inelastic collision the fraction of kinetic energy lost is m₂/(m₁ + m₂) when the target is at rest.",
    "The coefficient of restitution measures elasticity and equals √(h′/h) for a bouncing ball."
  ],

  quiz: [
    {
      q: "A porter carries a 20 kg load on his head and walks 50 m horizontally. The work he does against gravity is",
      options: ["9800 J", "980 J", "0 J", "490 J"],
      correct: 2,
      why: "The force he exerts on the load is upward, the displacement is horizontal, so θ = 90° and cos θ = 0. The work against gravity is zero; his muscles do work only because holding a load is not the same as mechanical work."
    },
    {
      q: "A body's momentum is doubled. Its kinetic energy becomes",
      options: ["twice", "four times", "half", "unchanged"],
      correct: 1,
      why: "K = p²/2m, so doubling p multiplies K by 4. This is why a heavy fast vehicle needs far more braking distance than intuition suggests."
    },
    {
      q: "Two identical balls collide elastically, one moving and one at rest. After the collision",
      options: ["both move at half the original speed", "the moving ball stops and the other takes its speed", "both bounce back", "they stick together"],
      correct: 1,
      why: "For equal masses the elastic formulas give v₁ = 0 and v₂ = u₁. Momentum and kinetic energy both check out, and it is what Newton's cradle demonstrates."
    },
    {
      q: "The minimum speed at the bottom for a body to complete a vertical circle of radius r is",
      options: ["√(2gr)", "√(3gr)", "√(5gr)", "√(gr)"],
      correct: 2,
      why: "At the top the string must stay taut, so v_top² = gr; energy conservation over a height of 2r then gives v_bottom² = gr + 4gr = 5gr. Answering √(2gr) is the speed just to reach the top, where the body would still lose contact."
    },
    {
      q: "In a perfectly inelastic collision between a 1 kg body moving at 6 m s⁻¹ and a stationary 2 kg body, the kinetic energy lost is",
      options: ["12 J", "6 J", "18 J", "0 J"],
      correct: 0,
      why: "The common speed is 6/3 = 2 m s⁻¹. Initial K = 18 J, final K = ½(3)(4) = 6 J, so 12 J is lost. The fraction is m₂/(m₁ + m₂) = 2/3, and 2/3 of 18 J is 12 J."
    }
  ]
};
