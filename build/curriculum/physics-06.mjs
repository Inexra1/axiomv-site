export const chapter = {
  id: "physics-06",
  subject: "physics",
  title: "System of Particles and Rotational Motion",
  intro:
    "Everything so far has treated bodies as points. That works while they are small compared with the distances they travel, and it fails the moment something turns: a door pushed near its hinge, a wheel rolling up a slope, a diver twisting in the air. A rigid body is a collection of particles held at fixed distances from one another, and this chapter works out the consequences. The reward is that the whole apparatus of Newtonian mechanics is duplicated in a rotational form, term by term, so that what you already know transfers almost unchanged.",
  why:
    "Rotational mechanics is where most of the marks in the mechanics section of the Board paper are lost, because it has more symbols than any other chapter and because the moment of inertia is not intrinsic to a body. Getting the translation-to-rotation dictionary fluent — force to torque, mass to moment of inertia, momentum to angular momentum — makes the chapter much smaller than it looks. It also prepares torque and angular momentum for the treatment of the rigid body in Class XII, and Statics in Mathematics.",
  prereq: [
    "Newton's laws and the equilibrium of concurrent forces from Chapter 4.",
    "Work, energy and power from Chapter 5, including conservation of mechanical energy.",
    "Uniform circular motion: v = ωr, a = v²/r.",
    "Vector addition and the cross product, at least in the form of the right-hand rule."
  ],
  objectives: [
    "Find the centre of mass of a two-particle system and of simple rigid bodies.",
    "Use the relation between the motion of the centre of mass and the total external force.",
    "Define torque and angular momentum, and compute them for simple situations.",
    "State and apply the conservation of angular momentum.",
    "Analyse the equilibrium of a rigid body under concurrent and non-concurrent forces.",
    "Use the rotational equations of motion with constant angular acceleration.",
    "Compute moments of inertia about standard axes and apply the parallel-axis and perpendicular-axis theorems.",
    "Analyse rolling motion with and without slipping, and the distribution of energy between translation and rotation."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for System of Particles and Rotational Motion lists: centre of mass of a two-particle system, momentum conservation and centre-of-mass motion; centre of mass of a rigid body; centre of mass of a uniform rod; moment of a force, torque; angular momentum, law of conservation of angular momentum and its applications; equilibrium of rigid bodies, rigid body rotation and equations of rotational motion; comparison of linear and rotational motion; moment of inertia, radius of gyration, values of moments of inertia for simple geometrical objects (no derivation). " +
    "The syllabus explicitly excludes derivations of the standard moments of inertia, so the table of results is quoted and the derivations given here are marked as supporting work rather than as examinable derivations. The perpendicular-axis theorem is not named in the CBSE list but is used in textbook problems; it is included and labelled accordingly.",
  readMinutes: 35,

  sections: [
    {
      id: "centreofmass",
      topic: "Centre of mass and centre-of-mass motion",
      title: "Centre of mass",
      body: `
## Why a new concept is needed

A body is a collection of particles, and each particle may have its own velocity. Describing all of them separately is hopeless. What saves mechanics is that one special point moves as though all the mass and all the external forces were concentrated there.

The **centre of mass** of a system of particles is the mass-weighted average of their positions:

= X = (m₁x₁ + m₂x₂ + …)/(m₁ + m₂ + …) = Σmᵢxᵢ/Σmᵢ

{{deriv:centre-of-mass}}
Two consequences follow directly, and they are the reason the concept earns its place.

1. The centre of mass moves with velocity V = P/M, so the total momentum of any system can be written P = MV, exactly as for a single particle.
2. The centre of mass accelerates as M A = F_ext, so internal forces — however violent — cannot change how the centre of mass moves.

## Two particles

For two masses m₁ and m₂ separated by a distance d, the centre of mass lies on the line joining them at distances in inverse proportion to the masses:

= distance from m₁ = m₂d/(m₁ + m₂)

If m₁ = m₂ the centre of mass is at the midpoint; if m₁ is much larger it sits close to m₁. For the Earth and the Moon, the centre of mass is about 4,700 km from the Earth's centre — inside the Earth, which is why we say the Moon orbits the Earth rather than that they orbit a point between them.

## Where the centre of mass need not be inside the body

The centre of mass of a ring is at its centre, where there is no material. So is the centre of mass of a hollow sphere, and of a boomerang's curve. This is not a paradox: the centre of mass is a calculated point, not a particular piece of matter.

## Standard results

| Body | Centre of mass |
| Uniform rod of length L | Middle, L/2 from either end |
| Uniform semicircular ring of radius R | 2R/π from the centre along the axis of symmetry |
| Uniform semicircular disc of radius R | 4R/3π from the centre |
| Uniform solid hemisphere of radius R | 3R/8 from the centre |
| Triangular lamina | Centroid, where the medians meet |
| Uniform hollow cone | On the axis, h/3 from the base |

## The uniform rod, worked

> A uniform rod of length 1.0 m and mass 2 kg has a 3 kg mass attached at one end. Where is the centre of mass?
>
> Take the rod's free end as x = 0, so the rod's own centre of mass is at 0.5 m. Then
>
> X = (2 × 0.5 + 3 × 1.0)/(2 + 3) = (1.0 + 3.0)/5 = 0.80 m.
>
> The extra mass pulls the centre of mass towards the heavy end, as it must.

>> **The centre of mass is not the centre of gravity in general**, but near the Earth's surface the gravitational field is uniform and the two coincide. The distinction only matters when the field varies appreciably across the body, as for a very tall structure or a satellite.

## Motion of the centre of mass

An exploding firework throws fragments in all directions, yet the centre of mass of the fragments continues along the parabola it would have followed as a single body, until air resistance intervenes. A diver who twists has a centre of mass that follows a clean parabola while the body rotates about it. This is why the centre of mass is the right point to track in almost every mechanics problem involving an extended body.
`
    },
    {
      id: "torque",
      topic: "Torque and angular momentum",
      title: "Torque, angular momentum and their conservation",
      body: `
{{figure:torque-lever}}
## Torque

The turning effect of a force depends not only on its size but on where it is applied. **Torque** about an axis is

= τ = r F sin θ = r⊥ F

where r is the distance from the axis to the point of application, θ is the angle between r and F, and r⊥ = r sin θ is the perpendicular distance from the axis to the line of action — the **moment arm**.

The unit is the newton metre, N m. Torque is a vector along the axis of rotation, with its direction given by the right-hand rule: curl the fingers from r towards F and the thumb points along τ.

Three points that carry marks.

- A force through the axis produces no torque, because r⊥ = 0.
- Doubling the distance doubles the torque for the same force — that is the entire principle of the lever.
- A force of 100 N applied at 1 m at 30° gives τ = 100 × 1 × sin 30° = 50 N m, not 100 N m.

## Angular momentum

For a particle moving with momentum p at position r from a point, the angular momentum about that point is

= L = r × p = r p sin θ = m v r sin θ

For a rigid body rotating about a fixed axis, summing over the particles gives the far more useful form:

= L = I ω

with the direction along the axis, again by the right-hand rule. The unit is kg m² s⁻¹, equivalently J s.

## The rotational analogue

| Linear | Rotational |
| Force F | Torque τ |
| Mass m | Moment of inertia I |
| Velocity v | Angular velocity ω |
| Acceleration a | Angular acceleration α |
| Momentum p = mv | Angular momentum L = Iω |
| F = ma | τ = Iα |
| F = dp/dt | τ = dL/dt |
| K = ½mv² | K = ½Iω² |
| W = Fd | W = τθ |
| P = Fv | P = τω |

The dictionary is exact, and reproducing it from memory is the single most efficient revision for this chapter.

## Conservation of angular momentum

If the net external torque on a system is zero, then

= L = I ω = constant

{{figure:angular-momentum}}
The standard demonstrations all work the same way: reduce I and ω rises to compensate.

- A skater pulling in her arms spins faster.
- A diver tucking into a ball completes more somersaults.
- A figure skater's spin slows when the arms are extended.
- A collapsing star, shrinking from a thousand kilometres to ten, spins up enormously — the origin of pulsars.

> A disc of I = 2.0 kg m² rotating at 6.0 rad s⁻¹ has a second disc of I = 1.0 kg m² dropped onto it and the two rotate together.
>
> L before = 2.0 × 6.0 = 12 kg m² s⁻¹, so ω after = 12/3.0 = 4.0 rad s⁻¹.
>
> Kinetic energy falls from 36 J to 24 J. Angular momentum is conserved but energy is not — the loss is the friction between the surfaces as they come to a common speed, exactly the rotational analogue of a perfectly inelastic collision.

>> **Angular momentum needs an origin.** τ and L are always defined with respect to a point or an axis, and changing that choice changes them. "The angular momentum of the body" is shorthand for "about this axis".
`
    },
    {
      id: "equilibrium",
      topic: "Equilibrium of rigid bodies",
      title: "Equilibrium of a rigid body",
      body: `
A rigid body is in **translational equilibrium** if the net force is zero, and in **rotational equilibrium** if the net torque about any point is zero. Both are needed:

= ΣF = 0 and Στ = 0

The two conditions are independent. A pair of equal, opposite forces applied at different points — a **couple** — has zero net force but a non-zero torque, so it produces pure rotation. A single force through the centre of mass produces pure translation.

## Concurrent and non-concurrent forces

If all forces act through one point, torque about that point is automatically zero and only ΣF = 0 needs checking. If they do not, you must use both conditions.

A useful trick: the torque condition can be taken about **any** point, so choose the point that eliminates the most unknowns. Taking torques about the unknown reaction at a hinge removes it from the equation.

## Worked example: a ladder against a wall

> A uniform ladder of length L and mass 20 kg leans against a smooth vertical wall at 60° to the ground. The floor is rough. Find the friction needed and the minimum coefficient of friction.
>
> Forces: weight 196 N at the middle, normal from the wall N_w at the top, normal from the floor N_f at the bottom, friction f at the bottom.
>
> Vertical: N_f = 196 N. Horizontal: f = N_w.
>
> Take torques about the base. The weight acts at horizontal distance (L/2) cos 60° = 0.25L, and N_w at vertical height L sin 60° = 0.866L.
>
> 196 × 0.25L = N_w × 0.866L, so N_w = 56.6 N and f = 56.6 N.
>
> Then μ ≥ f/N_f = 56.6/196 = 0.29.

Two features generalise. First, the smooth wall means no friction there, which fixes the direction of the wall's reaction. Second, taking torques about the base eliminates both N_f and f, leaving one unknown.

## Worked example: a metre rule balanced on a pivot

> A uniform metre rule of mass 100 g is pivoted at the 40 cm mark. What mass hung at the 10 cm mark balances it?
>
> The rule's own centre of mass is at 50 cm, 10 cm from the pivot, giving a torque of 0.1 × 9.8 × 0.10 clockwise.
>
> A mass m at 10 cm is 30 cm from the pivot, giving m × 9.8 × 0.30 anticlockwise.
>
> So m × 0.30 = 0.1 × 0.10, giving m = 0.033 kg = 33 g.

## Centre of gravity

For a uniform gravitational field, the total weight acts at the centre of mass, which is then also the centre of gravity. Three cases follow:

- **Stable equilibrium**: a small displacement raises the centre of gravity, and the body returns. A cone resting on its base.
- **Unstable equilibrium**: a small displacement lowers the centre of gravity, and it topples. A cone balanced on its point.
- **Neutral equilibrium**: the centre of gravity neither rises nor falls. A sphere on a horizontal plane.

>> **Toppling is a torque problem, not a force problem.** A block topples when the vertical through its centre of gravity falls outside the base, because the weight then provides a torque about the edge that no normal reaction can counter.
`
    },
    {
      id: "rotation",
      topic: "Rotational kinematics and dynamics",
      title: "Rigid-body rotation",
      body: `
A rigid body rotating about a fixed axis has every particle moving in a circle about that axis with the same angular velocity. That single fact is why rotation is described by angles rather than by distances travelled.

## Rotational kinematics

For constant angular acceleration α, the equations are exactly the linear ones with the symbols swapped:

= ω = ω₀ + αt
= θ = ω₀t + ½αt²
= ω² = ω₀² + 2αθ

The connection to linear quantities at a distance r from the axis:

= v = ωr, a_tangential = αr, a_radial = ω²r

## Rotational dynamics

= τ = Iα, and τ = dL/dt

These are the rotational forms of Newton's second law, derived in the moment-of-inertia section by equating the rate of work done by a torque to the rate of change of rotational kinetic energy.

## Rotational kinetic energy and work

= K_rot = ½Iω², W = τθ, P = τω

A body that is both translating and rotating has both kinds of kinetic energy, which is the key to rolling problems in the last section.

## The moment of inertia

= I = Σmᵢrᵢ², and I = Mk² defines the radius of gyration k

The **radius of gyration** is the distance from the axis at which the whole mass could be concentrated to give the same moment of inertia. It is a compact way to compare shapes: a hoop has k = R, a disc k = R/√2, a solid sphere k = 0.632R.

## Standard values

| Body | Axis | Moment of inertia |
| Thin ring or hoop | Through centre, perpendicular to plane | MR² |
| Disc | Through centre, perpendicular to plane | ½MR² |
| Solid cylinder | Along its own axis | ½MR² |
| Hollow cylinder | Along its own axis | MR² |
| Solid sphere | Diameter | (2/5)MR² |
| Hollow sphere | Diameter | (2/3)MR² |
| Thin rod | Through centre, perpendicular to length | ML²/12 |
| Thin rod | Through one end, perpendicular to length | ML²/3 |
| Rectangular lamina | Through centre, perpendicular to plane | M(a² + b²)/12 |

## Two theorems

**Parallel-axis theorem.** For an axis parallel to one through the centre of mass, at distance d:

= I = I_cm + Md²

So a rod has ML²/12 about its centre and ML²/12 + M(L/2)² = ML²/3 about its end — a good check on the table.

**Perpendicular-axis theorem.** For a thin planar lamina, about an axis perpendicular to the plane:

= I_z = I_x + I_y

So a disc has I_z = ½MR² about the perpendicular axis and, by symmetry, I_x = I_y = ¼MR² about any diameter.

>> **The parallel-axis theorem only works from the centre of mass.** Using it from any other point gives the wrong answer. The perpendicular-axis theorem applies only to planar bodies, and only when the axis is perpendicular to the plane.
`
    },
    {
      id: "rolling",
      topic: "Rolling motion",
      title: "Rolling without slipping",
      body: `
{{figure:rolling-objects}}
A wheel rolling without slipping has two motions at once: its centre translates at speed v and the body rotates at ω, with the two locked together by

= v = ωR

If the wheel slips, this relation fails and you must treat translation and rotation separately, using friction as an independent force.

## Velocity of the contact point

At the instant of contact with the ground, the rotational velocity (backwards at the bottom) cancels the translational velocity (forwards), so the contact point is instantaneously at rest. This is why **static friction does no work** in rolling without slipping: the force acts at a point with zero velocity.

At the top of the wheel, the two velocities add, so the top moves at 2v. This is why the top of a rolling wheel is blurred in a photograph and the bottom is sharp.

## Energy

Total kinetic energy is the sum of translational and rotational parts:

= K = ½Mv² + ½Iω²

With I = kMR² and ω = v/R, this becomes ½Mv²(1 + k).

{{deriv:rolling-without-slipping}}
## The race down an incline

Because the shape alone fixes k, the arrival order down a slope is fixed regardless of mass and radius:

| Body | k | v (relative) | Order |
| Solid sphere | 0.4 | √(10gh/7) = 1.20√(gh) | 1st |
| Solid cylinder or disc | 0.5 | √(4gh/3) = 1.15√(gh) | 2nd |
| Hollow sphere | 0.67 | √(6gh/5) = 1.10√(gh) | 3rd |
| Ring or hoop | 1.0 | √(gh) = 1.00√(gh) | 4th |

This is a classic demonstration and a classic exam question. The reasoning is always the same: the shape with the least mass far from its axis puts the largest fraction of its energy into translation, so it travels fastest.

## Rolling with friction doing work

When a body rolls and slips, kinetic friction acts opposite to the slip and does negative work on the body's motion. The energy relation then includes a friction term, and the problem becomes a combination of the previous two chapters.

> A 2 kg ball of radius 0.10 m rolls down a 1.5 m high incline. Treating it as a solid sphere (k = 2/5), the speed at the bottom is √(10 × 9.8 × 1.5/7) = 4.58 m s⁻¹, and its angular speed is 45.8 rad s⁻¹.

## Radius of gyration in practice

A bicycle wheel is deliberately light at the rim: mass near the axis has small rᵢ², so it contributes little to I, and less energy is needed to spin it up. The same reasoning explains flywheels, which are built with heavy rims precisely to maximise I and store energy.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Centre of mass of two particles
Q: Particles of masses 2 kg and 4 kg are at x = 0 and x = 6 m. Find the centre of mass.
S: X = (2 × 0 + 4 × 6)/(2 + 4) = 24/6.
A: 4.0 m from the 2 kg particle, twice as far from the light mass as from the heavy one.
C: The centre of mass always lies closer to the heavier mass.
\`\`\`

\`\`\`ex
Example 2 · Torque with an angle
Q: A force of 200 N is applied at 0.4 m from a hinge at 60° to the lever. Find the torque.
S: τ = rF sin θ = 0.4 × 200 × sin 60°.
S: sin 60° = 0.866, so τ = 0.4 × 200 × 0.866.
A: 69.3 N m.
C: Perpendicular application would give 80 N m — the angle reduces the turning effect.
\`\`\`

\`\`\`ex
Example 3 · Moment of inertia by the parallel-axis theorem
Q: Find the moment of inertia of a 2 kg rod of length 1.0 m about an axis through one end, perpendicular to the rod.
S: About the centre, I = ML²/12 = 2 × 1/12 = 0.167 kg m².
S: The centre is 0.5 m from the end, so I = 0.167 + 2(0.25) = 0.167 + 0.500.
A: 0.667 kg m², which is ML²/3 as the table predicts.
C: The theorem converts a known centre-of-mass value into any parallel axis.
\`\`\`

\`\`\`ex
Example 4 · Conservation of angular momentum
Q: A disc of I = 0.5 kg m² spins at 12 rad s⁻¹. A second disc of I = 1.5 kg m² is dropped onto it. Find the final angular speed.
S: L = 0.5 × 12 = 6.0 kg m² s⁻¹.
S: After, I = 2.0 kg m², so ω = 6.0/2.0.
A: 3.0 rad s⁻¹.
C: The kinetic energy falls from 36 J to 9 J; the loss is friction between the discs.
\`\`\`

\`\`\`ex
Example 5 · Rolling down an incline
Q: A solid sphere and a hoop of the same mass and radius are released from rest at the top of the same incline. Which arrives first and by what speed difference if h = 1 m?
S: Sphere: v = √(10 × 9.8 × 1/7) = 3.74 m s⁻¹.
S: Hoop: v = √(9.8 × 1) = 3.13 m s⁻¹.
A: The sphere arrives first, at 3.74 m s⁻¹ against 3.13 m s⁻¹.
C: Mass and radius cancel, so only the shape can matter.
\`\`\`

\`\`\`ex
Example 6 · Rotational kinematics
Q: A wheel accelerates uniformly from rest to 20 rad s⁻¹ in 4.0 s. Find its angular acceleration and the number of revolutions.
S: α = 20/4.0 = 5.0 rad s⁻².
S: θ = ½αt² = ½(5.0)(16) = 40 rad.
S: 40 rad = 40/2π = 6.4 revolutions.
A: 5.0 rad s⁻² and 6.4 revolutions.
C: Check with ω² = 2αθ: 400 = 2 × 5 × 40, which holds.
\`\`\`

\`\`\`ex
Example 7 · Equilibrium of a metre rule
Q: A uniform metre rule of mass 200 g is pivoted at its centre. A 300 g mass hangs at the 20 cm mark. Where must a 100 g mass be hung to balance it?
S: The rule's own weight acts at the pivot and contributes no torque.
S: The 300 g mass is 30 cm from the pivot: torque 0.3 × 9.8 × 0.30 = 0.882 N m.
S: The 100 g mass at distance x gives 0.1 × 9.8 × x. Equating gives x = 0.90 m.
A: At the 95 cm mark — that is, 45 cm on the other side of the pivot.
C: The heavier mass sits closer, as the balance requires.
\`\`\`

\`\`\`ex
Example 8 · Angular momentum of a particle
Q: A 0.5 kg particle moves at 4 m s⁻¹ along the line y = 2 m. Find its angular momentum about the origin.
S: L = mvr⊥, with r⊥ the perpendicular distance from the origin to the line of motion, which is 2 m.
S: L = 0.5 × 4 × 2.
A: 4.0 kg m² s⁻¹.
C: Along its own line the particle has zero angular momentum about that line — only the perpendicular offset matters.
\`\`\`
`
    }
  ],

  formulas: [
    ["X = Σmᵢxᵢ/Σmᵢ", "Centre of mass, one dimension."],
    ["V = P/M", "Velocity of the centre of mass."],
    ["M A = F_ext", "Centre of mass moves as a single particle."],
    ["τ = r F sin θ", "Torque; units N m."],
    ["L = r p sin θ", "Angular momentum of a particle about a point."],
    ["L = I ω", "Angular momentum of a rigid body about a fixed axis."],
    ["τ = I α", "Newton's second law for rotation."],
    ["τ = dL/dt", "Torque as the rate of change of angular momentum."],
    ["I ω = constant when τ_ext = 0", "Conservation of angular momentum."],
    ["ΣF = 0 and Στ = 0", "Equilibrium of a rigid body."],
    ["ω = ω₀ + αt", "Rotational kinematics, constant α."],
    ["θ = ω₀t + ½αt²", "Angular displacement."],
    ["ω² = ω₀² + 2αθ", "Angular velocity and displacement."],
    ["v = ωr", "Linear and angular speed at radius r."],
    ["K_rot = ½Iω²", "Rotational kinetic energy."],
    ["I = Σmᵢrᵢ²", "Moment of inertia, discrete."],
    ["I = Mk²", "Radius of gyration."],
    ["I = I_cm + Md²", "Parallel-axis theorem."],
    ["I_z = I_x + I_y", "Perpendicular-axis theorem, planar lamina only."],
    ["v = √(2gh/(1 + k))", "Speed at the bottom of a rolling body."]
  ],

  mistakes: [
    "Using the full distance r in τ = rF instead of the perpendicular component r sin θ.",
    "Assuming the centre of mass is always inside the body — it is not, for a ring or a hollow sphere.",
    "Forgetting that angular momentum must be quoted about a specified axis.",
    "Applying the parallel-axis theorem from a point other than the centre of mass.",
    "Using the perpendicular-axis theorem on a non-planar body.",
    "Mixing degrees and radians; every rotational formula requires radians.",
    "Thinking angular momentum is conserved when a net external torque such as friction acts on the system.",
    "Assuming kinetic energy is conserved when angular momentum is — it is not, as the dropping-discs case shows.",
    "Using v = ωR for a body that is slipping as well as rolling.",
    "Believing a heavier body rolls down an incline faster; mass and radius cancel entirely."
  ],

  summary: [
    "The centre of mass is the mass-weighted average position, and it moves as though all mass and all external force were concentrated there.",
    "External forces alone can accelerate the centre of mass; internal forces cancel.",
    "Torque is τ = rF sin θ, and the moment arm is the perpendicular distance to the line of action.",
    "Angular momentum is L = rp sin θ for a particle and L = Iω for a rigid body.",
    "Every linear relation has a rotational twin: F = ma becomes τ = Iα, p = mv becomes L = Iω.",
    "Angular momentum is conserved when the external torque is zero, which explains skaters, divers and pulsars.",
    "Equilibrium requires both zero net force and zero net torque; the torque may be taken about any convenient point.",
    "The moment of inertia depends on the mass, its distribution and the axis, and is not a property of the body alone.",
    "The parallel-axis and perpendicular-axis theorems extend the standard results to other axes.",
    "A rolling body without slipping has v = ωR and shares its energy between translation and rotation, so the fastest down a slope is the shape with the smallest k."
  ],

  quiz: [
    {
      q: "The centre of mass of a uniform ring lies",
      options: ["on the rim", "at the centre of the ring", "halfway between the centre and the rim", "anywhere on the axis"],
      correct: 1,
      why: "By symmetry every mass element has a counterpart on the opposite side, so the weighted average is the geometric centre. That point contains no material, which is perfectly permissible."
    },
    {
      q: "A net torque acts on a body. Which quantity must change?",
      options: ["its mass", "its moment of inertia", "its angular momentum", "its centre of mass"],
      correct: 2,
      why: "τ = dL/dt means a net torque changes angular momentum. Angular velocity may or may not change depending on I, and neither mass nor the centre of mass is affected by a torque."
    },
    {
      q: "A solid sphere and a hollow sphere of the same mass and radius roll down the same incline from rest. Which reaches the bottom first?",
      options: ["the hollow sphere", "the solid sphere", "both together", "it depends on their radii"],
      correct: 1,
      why: "The solid sphere has k = 2/5 against 2/3 for the hollow one, so a larger fraction of its energy goes into translation and it is faster. Radius and mass cancel out of the result entirely."
    },
    {
      q: "The moment of inertia of a rod of mass M and length L about an axis through its end, perpendicular to its length, is",
      options: ["ML²/12", "ML²/3", "ML²/6", "ML²"],
      correct: 1,
      why: "From the centre value ML²/12, the parallel-axis theorem adds M(L/2)² = ML²/4, giving ML²/3. The centre-of-mass value is the standard one that must be shifted."
    },
    {
      q: "A skater pulls her arms in while spinning. Which statement is correct?",
      options: ["L and K both stay constant", "L is constant and K increases", "K is constant and L increases", "both L and K decrease"],
      correct: 1,
      why: "No external torque acts, so L = Iω is constant. With I reduced, ω rises, and since K = L²/2I, a smaller I at fixed L means a larger kinetic energy — supplied by the work her muscles do pulling the arms in."
    }
  ]
};
