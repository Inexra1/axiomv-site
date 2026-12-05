export const chapter = {
  id: "physics-04",
  subject: "physics",
  title: "Laws of Motion",
  intro:
    "Newton's three laws look almost trivially simple when you first meet them, and then every mechanics problem for the next four years turns out to be an application of them. The difficulty was never the laws; it was learning to draw the right force diagram, to decide which body you are analysing, and to remember that a force is always exerted by something on something. This chapter is where that skill is built. It is also where the everyday intuitions that physics has to correct — that motion needs a push, that heavy things fall faster, that action and reaction cancel out — are dismantled one at a time.",
  why:
    "Almost every later chapter in Class XI is a special case of this one. Work and energy come from integrating force; rotational motion adds torque to force; gravitation is a single force law; fluids and oscillations are governed by the same Newton's second law applied to different systems. The Board paper tests this chapter numerically and conceptually in roughly equal measure, and the conceptual questions are the ones that separate students: why a rocket moves in a vacuum, why a cricketer moves his hands back, why the tension in a lift changes your apparent weight.",
  prereq: [
    "Kinematics from the previous two chapters: equations of motion with constant acceleration, and resolution of vectors.",
    "Free-body reasoning: being able to name what is touching what.",
    "Basic trigonometry for resolving forces, and the ability to solve two simultaneous linear equations.",
    "The idea of a limit is not needed, but the calculus form of the second law (F = dp/dt) should be recognised as the general statement."
  ],
  objectives: [
    "State and apply Newton's three laws, and explain what an inertial frame is.",
    "Draw free-body diagrams and resolve forces along convenient axes.",
    "Use the impulse–momentum theorem and conservation of linear momentum.",
    "Analyse connected bodies: strings, pulleys, blocks in contact and lifts.",
    "Distinguish static from kinetic friction, and apply the laws of friction including angle of repose.",
    "Analyse circular motion with friction on flat and banked roads.",
    "Explain the origin of pseudo forces in non-inertial frames and solve problems using them.",
    "Solve problems on equilibrium, including bodies on inclined planes."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for Laws of Motion lists: intuitive concept of force, inertia, Newton's first law of motion, momentum and Newton's second law of motion, impulse of force, Newton's third law of motion; conservation of linear momentum and its applications; equilibrium of concurrent forces; static and kinetic friction, laws of friction, rolling friction, lubrication; dynamics of uniform circular motion, centripetal force and its applications. " +
    "Two notes. The syllabus names applications of circular motion without listing particular cases, so banking of roads and the conical pendulum are included here as the standard applications rather than as named topics. Separately, the syllabus does not list solving problems in non-inertial frames, so the pseudo-force section is background that makes lift and turning-vehicle problems intelligible; reckon on being examined through inertial-frame reasoning.",
  readMinutes: 33,

  sections: [
    {
      id: "newton1",
      topic: "Inertia and Newton's first law",
      title: "Inertia, and the law that abolished 'natural motion'",
      body: `
## What the first law says

A body continues in its state of rest or of uniform motion in a straight line unless acted upon by a net external force.

This sounds like a statement about motion, but it is really a statement about **frames of reference**. It tells you which observers are allowed to use Newton's laws without correction: those for whom a force-free body moves in a straight line at constant speed.

## The break with Aristotle

Before Galileo, the accepted view was that motion required a cause and that a rolling stone stopped because it "ran out of impetus". Galileo noticed that the smoother the surface, the further a body travelled, and inferred that the stopping was caused by friction, not by any need for continued pushing. In the limit of zero friction the body would never stop.

That inference is the first law, and it is worth noticing that it can never be directly confirmed: you cannot remove all forces. It is a statement about a limit, and it earns its place because everything built on it works.

## Inertia and mass

**Inertia** is the tendency of a body to resist a change in its state of motion. **Mass** is the quantitative measure of inertia: the more mass, the less a given force changes the velocity.

There are two distinct ideas here that turn out to be numerically equal, and the equality is not obvious.

- **Inertial mass** measures resistance to acceleration: F = ma fixes it.
- **Gravitational mass** measures the strength of gravitational attraction: w = mg fixes it.

That a body's resistance to being pushed equals its response to gravity is the **equivalence principle**, and it is the observational basis of general relativity. At school level you may say the two masses are equal without comment, but you should know the two concepts are separately defined.

## Why the first law is not a special case of the second

You might object that setting F = 0 in F = ma gives a = 0, which is the first law. It does, and the second law therefore contains the first as a special case — but only once you know what "F = 0" means and in which frame the equation holds. The first law is what defines that frame. Without it, the second law is a rule with no arena.

>> **A common misconception.** "A body at rest has no forces on it." False — a book on a table has weight and a normal reaction, and they cancel. Rest is a statement about the net force being zero, not about the absence of forces.
`
    },
    {
      id: "newton2",
      topic: "Momentum, Newton's second law and impulse",
      title: "Momentum, the second law and impulse",
      body: `
## Momentum

The momentum of a body is the product of its mass and velocity:

= p = mv

It is a vector, in the direction of the velocity, with SI unit kg m s⁻¹ (equivalently N s). Momentum, not velocity, is the quantity that makes Newton's laws work for systems of many bodies, because momentum is conserved in collisions in a way that velocity is not.

## The second law in its general form

The rate of change of momentum of a body is proportional to the net external force and takes place in the direction of that force.

= F = dp/dt

For a body of constant mass this becomes the familiar form:

= F = m dv/dt = ma

but the momentum form is more general, because it also covers systems whose mass changes — a rocket burning fuel, a raindrop growing, a conveyor belt being loaded. In the syllabus, use F = ma for constant mass and F = dp/dt whenever mass changes or momentum is the natural variable.

>> **The second law is a definition of force as much as a law.** It fixes what a force is by saying what it does: it changes momentum. This is why the unit of force, the newton, is defined as the force that gives a 1 kg mass an acceleration of 1 m s⁻².

## Impulse

Rearranging F = dp/dt gives F dt = dp. Integrating over a time interval,

= J = ∫F dt = Δp

The quantity J is the **impulse**, with units N s, equal to the change in momentum. When the force is constant, J = F Δt.

This is the form to use whenever a large force acts for a very short time, because the force itself is not measurable but the change in momentum is.

> A 0.15 kg ball arrives at 20 m s⁻¹ and leaves at 20 m s⁻¹ in the opposite direction. The change of momentum is
> Δp = 0.15(+20) − 0.15(−20) = 6.0 kg m s⁻¹
> If contact lasts 5.0 ms, the average force is 6.0/0.005 = 1.2 × 10³ N — about 800 times the ball's weight.

That factor of 800 is why bats are held with give, why cars have crumple zones and why jumping onto a hard floor hurts more than onto sand. Extending the time reduces the force for the same change of momentum.

## Equilibrium of concurrent forces

If a body remains at rest or moves with constant velocity, its acceleration is zero, so

= ΣF = 0

For forces acting at a common point, this vector sum being zero means the forces can be drawn as a closed polygon. For three forces that means a closed triangle, and the triangle's angles give a direct graphical solution.

The standard method is to resolve along two perpendicular axes and set each sum to zero:

= ΣFₓ = 0 and ΣF_y = 0

With more than two unknowns you will not have enough equations, which is a sign that the problem needs a moment equation from the next chapter, or that you have missed a constraint.
`
    },
    {
      id: "newton3",
      topic: "Newton's third law and conservation of momentum",
      title: "Action, reaction and the impossibility of self-propulsion",
      body: `
## The third law

To every action there is an equal and opposite reaction. More precisely: if body A exerts a force on body B, then B exerts on A a force equal in magnitude and opposite in direction, at the same instant.

Two details carry all the marks.

- **The forces act on different bodies.** They never cancel, because they are never on the same body. A book presses on the table; the table presses on the book. These are two forces on two different objects.
- **They are simultaneous.** Neither is the "cause" of the other in time; they are aspects of one interaction.

>> **The classic error.** "The horse pulls the cart forward and the cart pulls the horse back equally, so neither moves." The two forces are on different bodies. The cart accelerates because the horse's pull on it is unopposed horizontally except by friction; the horse accelerates because the ground pushes forward on its hooves. Adding forces on different bodies is meaningless.

## Conservation of linear momentum

{{deriv:conservation-of-momentum}}

The result is worth stating separately. When the net external force on a system is zero, the total momentum of the system remains constant.

= Σp before = Σp after

This is one of the most useful principles in physics, because it lets you analyse a collision without knowing anything about the short, complicated forces inside it.

## Applications

**Recoil of a gun.** Before firing, momentum is zero. After, the bullet has momentum forward and the gun backward, equal in magnitude. For a 10 g bullet at 400 m s⁻¹ from a 4 kg rifle, the recoil speed is (0.010 × 400)/4 = 1.0 m s⁻¹ — the heavy gun moves slowly, and the shoulder absorbs it over a longer time.

**Rocket propulsion.** A rocket does not push against air. It throws gas backwards, giving the gas momentum rearward and itself momentum forward. In a vacuum it works better, not worse, which is exactly what Newton's third law predicts and what no theory of "pushing against the air" can explain.

**Explosion of a body at rest.** A firecracker splitting into two unequal fragments sends the lighter one further, because their momenta are equal and opposite.

**Collisions.** In any collision where external forces are negligible during the impact, the total momentum just before equals the total just after, whether the collision is elastic or not. Kinetic energy is conserved only in the elastic case, which is the point at which momentum conservation stops being enough.

## Connected bodies: one equation per body

Two masses joined by a string over a pulley, blocks pushing each other, and a trolley towed by a car are all the same problem type: several bodies, one constraint linking their accelerations, and forces transmitted by the connection. Always write one equation per body and then use the constraint, rather than trying to guess a single equation for the whole system.

{{deriv:atwood-machine}}

## Variable mass: the general form matters

For a cart being loaded with sand, or a rocket burning fuel, F = ma is wrong because m is not constant. Use F = dp/dt directly. For a rocket of mass m ejecting gas at speed u relative to itself, the thrust is

= thrust = u (dm/dt)

and the equation of motion becomes m dv/dt = u dm/dt − mg, which integrates to the rocket equation. You are not required to derive it, but the F = dp/dt starting point is examinable and the physics is the same third-law argument as above.
`
    },
    {
      id: "friction",
      topic: "Static and kinetic friction, laws of friction",
      title: "Friction: the force that makes motion possible",
      body: `
{{figure:friction-graph}}
Friction is usually introduced as an obstacle, which hides its more important role: without friction you could not walk, a car could not start, and a knot would not hold. It is a contact force between surfaces, directed along the surface, opposing relative motion or the tendency of it.

## Static friction

When no relative motion occurs, the friction force adjusts itself to whatever is needed to prevent motion, up to a maximum.

= f_s ≤ μs N

The inequality is the important part. Static friction is not equal to μsN except at the point of slipping; before then it exactly balances the applied force. This is why a heavy box can be pushed gently and not move: friction equals the push, not the maximum.

## Kinetic friction

Once sliding begins, friction takes a nearly constant value:

= f_k = μk N

and it acts opposite to the direction of sliding. Empirically μk < μs, which is why the initial push is the hard part and why an object, once moving, is easier to keep moving.

## The laws of friction

1. Friction acts tangentially to the surfaces in contact, opposing relative motion.
2. The magnitude of kinetic friction is proportional to the normal reaction: f_k = μk N.
3. The coefficient of friction depends on the nature of the surfaces, not on the area of contact.
4. Static friction is self-adjusting up to a limiting maximum f_max = μs N.
5. Friction is independent of the apparent area of contact — a brick on its face and on its edge has the same friction.

>> **The third and fifth laws surprise people.** Friction does not depend on contact area because real surfaces touch only at microscopic high points, and the true contact area is set by the normal force, not the apparent area. Polishing a surface increases contact area but also changes the nature of the surfaces, which is why the simple rule breaks down in practice.

## Angle of repose

Place a block on an incline and increase the angle. The component of weight along the plane is mg sin θ, and the maximum static friction is μs mg cos θ. Sliding begins when

= mg sin θ = μs mg cos θ, so tan θ = μs

The angle at which this happens is the **angle of repose**, and it gives a direct way to measure μs experimentally.

{{figure:free-body}}

## Rolling friction and lubrication

A rolling body experiences **rolling friction**, typically much smaller than sliding friction for the same materials — which is the entire reason the wheel exists. It arises mainly from deformation of the surfaces at the contact patch, not from sliding.

**Lubrication** inserts a fluid layer so that the surfaces no longer touch directly; the resistance then comes from the viscosity of the fluid rather than from solid contact, and μ falls by one or two orders of magnitude. Graphite and oil work this way, and so does the synovial fluid in your joints.

## Two friction traps

- **Friction is not always opposite to motion.** A car's driving wheels experience friction *forward* — that is what propels the car. Friction opposes *relative slipping* of the surfaces, not the motion of the vehicle.
- **Normal reaction is not always equal to weight.** On an incline N = mg cos θ, and in a lift N = m(g ± a). Using N = mg in those cases gives a wrong friction force.
`
    },
    {
      id: "circular",
      topic: "Uniform circular motion, centripetal force and banking",
      title: "Circular motion and the forces that cause it",
      body: `
A body moving in a circle at constant speed is still accelerating, because its velocity is changing direction. The acceleration points towards the centre, has magnitude

= a = v²/r = ω²r

and is called the centripetal acceleration. Newton's second law then requires a net force of magnitude

= F = mv²/r = mω²r

directed towards the centre. Nothing about this force is special: it is not a new kind of force but whatever real force happens to point inward.

## What supplies the centripetal force

| Situation | Force acting as centripetal |
| Car turning on a flat road | Friction between tyres and road |
| Car on a banked road | Component of the normal reaction |
| Stone whirled on a string | Tension in the string |
| Satellite in orbit | Gravitational attraction |
| Electron in an atom | Electrostatic attraction |
| Cyclist leaning into a turn | Component of the normal from the tilted bicycle |

>> **"Centrifugal force" is not a real force in an inertial frame.** In the rotating frame of the car, you feel pushed outward, and that sensation is real, but it arises because the frame itself is accelerating. In the inertial frame there is only the inward centripetal force. Use the inertial description unless the problem explicitly asks about pseudo forces.

## Flat road, with friction

For a car of mass m taking a circular turn of radius r on level ground, friction provides the centripetal force: f = mv²/r. Slipping begins when f exceeds μmg, so

= v_max = √(μrg)

Notice that the mass cancels — a heavier car does not corner faster. This is why the safe speed depends on the tyres and the road surface but not on how loaded the vehicle is (within the model).

{{figure:banking}}

## Banked road

{{deriv:banked-road}}

The frictionless result tan θ = v²/(rg) is the design equation: a road is banked for a chosen speed. A railway track banked for 60 km/h derailed nothing at 30 km/h but needed flange contact instead of pure normal reaction.

## Conical pendulum

A small mass on a string of length L, whirled in a horizontal circle with the string making an angle θ with the vertical, is in equilibrium vertically and accelerating horizontally:

- vertically: T cos θ = mg
- horizontally: T sin θ = mv²/r, with r = L sin θ

Eliminating gives tan θ = v²/(rg) and the period

= T_period = 2π√(L cos θ / g)

which is the standard result and the reason a conical pendulum's period depends on the length and angle, unlike a simple pendulum's small-angle period.

## Vertical circle

A body on a string in a vertical circle has a speed that varies, and at the top the tension and weight both point inward:

= T_top + mg = mv²/r, so T_top = mv²/r − mg

The minimum speed to complete the loop is found by setting T_top = 0, which gives v_top = √(gr). Any slower and the string goes slack before the top is reached.
`
    },
    {
      id: "frames",
      topic: "Inertial and non-inertial frames; pseudo forces",
      title: "Frames of reference and pseudo forces",
      body: `
An inertial frame is one in which Newton's first law holds: a force-free body moves with constant velocity. Any frame moving at constant velocity relative to an inertial frame is also inertial. An accelerating frame is not.

## Why frames matter

In the ground frame, a passenger in a braking bus continues forward because no force acts on them horizontally — the floor's friction is too small. In the bus's frame, the passenger lurches forward without any horizontal force, which would violate the second law.

To keep Newton's laws usable in the accelerated frame, you add a fictitious force that points opposite to the acceleration of the frame:

= F_pseudo = −m a_frame

This is not a force exerted by anything. It is a correction term that makes the bookkeeping work. In the bus frame, the pseudo force −ma explains the lurch, and the correct description in the inertial frame is that the passenger's inertia kept them moving while the bus slowed.

## Lift problems

A person of mass m standing on a scale in a lift reads the normal reaction N.

- At rest or constant velocity: N = mg.
- Accelerating upward: N − mg = ma, so N = m(g + a), a reading greater than the weight. **Apparent weight increases.**
- Accelerating downward: mg − N = ma, so N = m(g − a). **Apparent weight decreases.**
- Free fall, a = g: N = 0, and the person feels weightless.

> A 70 kg person in a lift accelerating upward at 2.0 m s⁻² reads 70 × 11.8 = 826 N, that is 84 kg on a scale calibrated in kilograms. The mass has not changed; the reaction force has.

>> **Weightlessness in orbit is not the absence of gravity.** A satellite is in free fall, and so is everything inside it. The astronauts float because N = 0, not because gravity is absent — at the ISS altitude g is still about 8.7 m s⁻².

## Turning vehicles

In the frame of a car turning left, a pseudo force mv²/r points right, apparently pushing occupants outward. In the inertial frame, they simply continue straight while the car turns, and the door or seat presses inward to supply their centripetal force. Either description predicts the same pressure on the door; only the inertial one does not require inventing a force.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Newton's second law with a net force
Q: A 5.0 kg block on a frictionless floor is pulled by a rope at 30° above the horizontal with tension 40 N. Find its acceleration.
S: The horizontal component is the only one that accelerates the block: T cos 30° = 40 × 0.866 = 34.6 N.
S: a = F/m = 34.6/5.0.
A: 6.9 m s⁻² horizontally. The vertical component reduces the normal reaction to mg − T sin 30° = 49 − 20 = 29 N but does not accelerate the block.
C: The normal reaction is positive, so the block has not left the floor — worth checking before submitting.
\`\`\`

\`\`\`ex
Example 2 · Impulse from a changing velocity
Q: A 0.20 kg ball hits a wall at 15 m s⁻¹ and rebounds at 10 m s⁻¹. If contact lasts 20 ms, find the average force.
S: Taking the incoming direction as positive, Δp = m(v_f − v_i) = 0.20(−10 − 15) = −5.0 kg m s⁻¹.
S: The magnitude is 5.0 N s, so F = 5.0/0.020 = 250 N, directed away from the wall.
A: 2.5 × 10² N away from the wall, about 130 times the ball's weight.
C: Sign errors are the main risk; write the positive direction down first.
\`\`\`

\`\`\`ex
Example 3 · Atwood machine
Q: Masses 6.0 kg and 4.0 kg hang over a frictionless pulley. Find the acceleration and the tension.
S: a = (m₁ − m₂)g/(m₁ + m₂) = (2.0)(9.8)/10.0.
S: T = 2m₁m₂g/(m₁ + m₂) = 2(24)(9.8)/10.0.
A: a = 1.96 m s⁻², T = 47 N.
C: Check the limits: equal masses would give a = 0 and T = mg = 49 N, and 47 N is consistent with a small excess.
\`\`\`

\`\`\`ex
Example 4 · Angle of repose
Q: A block just begins to slide when the incline reaches 35°. Find μs.
S: At the angle of repose, tan θ = μs.
S: tan 35° = 0.700.
A: μs = 0.70, and the value does not depend on the block's mass.
C: The check is dimensional: μ is a pure ratio, as it must be.
\`\`\`

\`\`\`ex
Example 5 · Maximum speed on a flat turn
Q: A car takes a turn of radius 50 m on asphalt. If μ = 0.60, find the maximum speed.
S: v_max = √(μrg) = √(0.60 × 50 × 9.8).
S: The product is 294, so v = 17.1 m s⁻¹.
A: About 17 m s⁻¹, that is 62 km/h.
C: The mass does not appear, as expected from the derivation.
\`\`\`

\`\`\`ex
Example 6 · Banked road
Q: A circular highway curve of radius 200 m is to be safe at 90 km/h with no friction. Find the banking angle.
S: 90 km/h = 25 m s⁻¹. tan θ = v²/(rg) = 625/(200 × 9.8) = 0.319.
S: θ = tan⁻¹ 0.319 = 17.7°.
A: About 17.7° of banking.
C: At the design speed no friction is needed, so the result is independent of μ — that is the point of the design.
\`\`\`

\`\`\`ex
Example 7 · Apparent weight in a lift
Q: A 60 kg woman stands on a scale in a lift accelerating downward at 3.0 m s⁻². What does the scale read?
S: N = m(g − a) = 60(9.8 − 3.0) = 60 × 6.8.
A: 408 N, equivalent to 41.6 kg. Her actual mass is still 60 kg.
C: The reading is less than her weight, as it must be for downward acceleration.
\`\`\`

\`\`\`ex
Example 8 · Momentum conservation in a collision
Q: A 3.0 kg trolley at 4.0 m s⁻¹ collides with a stationary 1.0 kg trolley and they stick together. Find their common speed.
S: Before: p = 3.0 × 4.0 = 12 kg m s⁻¹. After: p = (3.0 + 1.0)v.
S: 4.0v = 12, so v = 3.0 m s⁻¹.
A: 3.0 m s⁻¹ in the original direction.
C: Kinetic energy falls from 24 J to 18 J, as it must in a perfectly inelastic collision — momentum is conserved, energy is not.
\`\`\`
`
    }
  ],

  formulas: [
    ["p = mv", "Momentum; SI unit kg m s⁻¹."],
    ["F = dp/dt", "Newton's second law in general form."],
    ["F = ma", "Second law for constant mass."],
    ["J = F Δt = Δp", "Impulse–momentum theorem; N s."],
    ["ΣF = 0", "Equilibrium of concurrent forces."],
    ["Σp before = Σp after", "Conservation of momentum when net external force is zero."],
    ["f_s ≤ μs N", "Static friction is self-adjusting up to a limit."],
    ["f_k = μk N", "Kinetic friction."],
    ["tan θ = μs", "Angle of repose."],
    ["a = v²/r = ω²r", "Centripetal acceleration."],
    ["F = mv²/r", "Centripetal force."],
    ["v_max = √(μrg)", "Maximum speed on a flat turn."],
    ["tan θ = v²/(rg)", "Banking angle for a frictionless turn."],
    ["v_max = √(rg(μ + tan θ)/(1 − μ tan θ))", "Banked turn with friction."],
    ["N = m(g ± a)", "Apparent weight in a lift."],
    ["T_period = 2π√(L cos θ/g)", "Conical pendulum."],
    ["v_top = √(gr)", "Minimum speed at the top of a vertical circle."]
  ],

  mistakes: [
    "Adding forces that act on different bodies and concluding they cancel.",
    "Thinking a body at rest has no forces acting on it.",
    "Using f = μN for static friction before slipping — static friction equals the applied force, up to the limit.",
    "Assuming N = mg on an incline; the correct value is mg cos θ.",
    "Believing friction always opposes the motion of the body; it opposes relative slipping, and propels cars.",
    "Treating centrifugal force as a real force in the inertial frame.",
    "Forgetting to reverse the sign of the velocity in an impulse calculation involving a rebound.",
    "Assuming a heavier car has a higher maximum cornering speed — the mass cancels.",
    "Using energy conservation in an inelastic collision, where only momentum is conserved.",
    "Applying F = ma with a constant mass to a rocket or a belt being loaded, where F = dp/dt is required."
  ],

  summary: [
    "Newton's first law defines inertial frames and introduces inertia; mass measures inertia.",
    "The second law in general form is F = dp/dt, reducing to F = ma for constant mass.",
    "Impulse equals the change in momentum, and extending the contact time reduces the average force.",
    "The third law's force pair acts on two different bodies, never on one.",
    "Conservation of momentum follows from the third law and holds whenever the net external force is zero.",
    "Static friction is self-adjusting up to μsN; kinetic friction is μkN and smaller.",
    "Friction is independent of apparent contact area and depends on the nature of the surfaces.",
    "Uniform circular motion requires a net inward force mv²/r, supplied by friction, tension, gravitation or a normal component.",
    "On a flat road v_max = √(μrg); on a banked road tan θ = v²/(rg) for the frictionless design speed.",
    "In an accelerating frame, pseudo forces restore the form of Newton's laws but arise from the frame, not from any interaction."
  ],

  quiz: [
    {
      q: "A book rests on a table. Which statement is correct?",
      options: ["No forces act on the book", "The weight and the normal reaction are a third-law pair", "The weight and the normal reaction are equal and opposite but act on the same body, so the book is in equilibrium", "The normal reaction is greater than the weight"],
      correct: 2,
      why: "Weight (Earth on book) and normal (table on book) both act on the book, so they can balance. A third-law pair would be weight and the book's pull on the Earth — forces on two different bodies."
    },
    {
      q: "The maximum speed of a car on a flat circular turn does not depend on",
      options: ["the radius of the turn", "the coefficient of friction", "the mass of the car", "the acceleration due to gravity"],
      correct: 2,
      why: "v_max = √(μrg) contains the radius, μ and g but not m, because the friction limit μmg and the requirement mv²/r both scale with mass, so it cancels."
    },
    {
      q: "A rocket accelerates in empty space. The force that accelerates it is",
      options: ["the push of the exhaust on the surrounding space", "the force of the ejected gas on the rocket", "the gravitational attraction of the rocket on the gas", "the air resistance behind the rocket"],
      correct: 1,
      why: "The rocket expels gas backwards; by the third law the gas exerts an equal and opposite force on the rocket. No medium is required, which is why a rocket works better in vacuum."
    },
    {
      q: "A 2 kg block on a rough floor with μs = 0.4 is pushed with 6 N. What is the friction force?",
      options: ["7.8 N", "6 N", "0 N", "3 N"],
      correct: 1,
      why: "The maximum static friction is μsN = 0.4 × 19.6 = 7.8 N. A 6 N push is below that, so friction adjusts to exactly 6 N and the block stays at rest. Answering 7.8 N is the standard error of applying the limit too early."
    },
    {
      q: "A person in a lift that is accelerating upward feels",
      options: ["lighter than usual", "heavier than usual", "the same as usual", "weightless"],
      correct: 1,
      why: "The floor must supply N − mg = ma, so N = m(g + a) > mg. The extra reaction is what the body senses as increased weight."
    }
  ]
};
