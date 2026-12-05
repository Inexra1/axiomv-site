export const chapter = {
  id: "physics-03",
  subject: "physics",
  title: "Motion in a Plane",
  intro:
    "So far motion has been along a line, where a single sign was enough. Throw a ball and the question becomes two-dimensional: it travels forward and rises and falls at the same time. " +
    "The central idea of this chapter is that horizontal and vertical motions are independent — they share only the clock. Once you accept that, projectile motion stops being a set of formulas to memorise and becomes two one-dimensional problems solved side by side.",
  why:
    "Projectile motion is the standard example of resolving a problem into independent components, and that technique reappears in forces on an incline, in electric fields, in circular motion and in every mechanics question that is not one-dimensional. " +
    "Uniform circular motion then introduces the first acceleration that is perpendicular to the velocity, which is the seed of the whole idea of centripetal force in Chapter 4.",
  prereq: [
    "Vectors: components, addition, subtraction, dot and cross products (introduced here).",
    "The three equations of uniformly accelerated motion from Chapter 2.",
    "Trigonometry: sin, cos, tan for the standard angles, and the identities sin 2θ = 2 sin θ cos θ.",
    "The idea that acceleration and velocity are independent — a body can move in one direction while accelerating in another."
  ],
  objectives: [
    "Add and subtract vectors graphically and by components, and state the conditions for equality of vectors.",
    "Resolve a vector into perpendicular components and reconstruct it from them.",
    "Use the dot product to find the angle between vectors and the cross product to find a perpendicular vector.",
    "Treat projectile motion as two independent one-dimensional motions sharing one time.",
    "Derive and use the trajectory equation, and identify the parabola.",
    "Compute time of flight, maximum height and horizontal range, including for unequal launch and landing heights.",
    "Relate angular speed, linear speed and period in circular motion.",
    "Explain why uniform circular motion has an acceleration, and derive a = v²/r."
  ],
  syllabusNote:
    "The CBSE 2026–27 syllabus for this chapter lists: scalar and vector quantities; position and displacement vectors; equality of vectors; multiplication of vectors by a real number; addition and subtraction of vectors; unit vector; resolution of a vector into components in two dimensions; rectangular components; scalar and vector products; motion in a plane; cases of uniform velocity and uniform acceleration; projectile motion; uniform circular motion. " +
    "Relative velocity in two dimensions is not listed as a separate item, so it is treated here only as a consequence of vector subtraction and labelled accordingly.",
  readMinutes: 34,

  sections: [
    {
      id: "vectors",
      topic: "Scalars, vectors and vector algebra",
      title: "Scalars, vectors and the algebra of arrows",
      body: `
A **scalar** is fully described by a number and a unit: mass 5 kg, temperature 300 K, work 40 J. A **vector** needs a direction as well: displacement, velocity, acceleration, force, momentum. The distinction is not cosmetic. Adding 3 kg and 4 kg gives 7 kg whatever you do; adding two displacements of 3 m and 4 m can give anything from 1 m to 7 m depending on their directions.

## Representing a vector
A vector is drawn as an arrow whose length is the magnitude and whose direction is the direction. It is written **A** or A⃗. Its magnitude is a scalar, written |A| or simply A, and is never negative.

Two vectors are **equal** only if they have the same magnitude *and* the same direction. Position in space does not matter: a 5 N force pointing east on this page equals a 5 N force pointing east drawn elsewhere.

= |A| = √(Aₓ² + A_y²)          (two dimensions)

## Multiplying by a scalar
Multiplying by a positive number λ changes the magnitude to λA and keeps the direction. Multiplying by a negative number reverses the direction. So −2A is twice as long as A and points the opposite way.

## Addition: triangle and parallelogram rules
Place the tail of **B** at the head of **A**; the sum **A + B** runs from the tail of A to the head of B (the **triangle rule**). Drawn with common tails, the sum is the diagonal of the parallelogram (the **parallelogram rule**). Vector addition is commutative and associative, which is what lets you add forces in any order.

## Subtraction
**A − B** means **A + (−B)**: add the negative of B. Geometrically it is the other diagonal of the parallelogram, running from the head of B to the head of A. This is exactly the operation behind relative velocity.

{{figure:components}}

## Resolution into components
Any vector in a plane is the sum of a component along x and a component along y:

= Aₓ = A cos θ      A_y = A sin θ      (θ measured from the x-axis)

The bracketed condition matters. If θ is measured from the y-axis the two swap. If you can derive the pair from a right triangle rather than recall it, you cannot get it wrong.

= A = √(Aₓ² + A_y²)      tan θ = A_y / Aₓ

> A vector of magnitude 10 at 30° above the x-axis has Aₓ = 10 cos 30° = 8.66 and A_y = 10 sin 30° = 5.00. Check: √(8.66² + 5.00²) = √(75 + 25) = 10. Always check; it catches the sin/cos swap instantly.

## Unit vectors
A **unit vector** has magnitude exactly 1 and no unit. The standard set is î along x, ĵ along y and k̂ along z, so any vector can be written:

= A = Aₓ î + A_y ĵ + A_z k̂

Adding vectors now means adding components, which is the whole practical advantage of components: a two-dimensional problem becomes two independent one-dimensional additions.

= A + B = (Aₓ + Bₓ) î + (A_y + B_y) ĵ

## Relative velocity
The velocity of A as measured by B is **v_AB = v_A − v_B**. In one dimension this was a subtraction of signs; here it is a vector subtraction, so the result has a direction. A boat crossing a river at 4 m s⁻¹ while the current runs at 3 m s⁻¹ has a ground speed of 5 m s⁻¹ at an angle, not 7 or 1. This item is not separately listed in the current CBSE document, and is included because it follows directly from vector subtraction.
`,
    },
    {
      id: "products",
      topic: "Scalar and vector products",
      title: "Scalar and vector products",
      body: `
There are two useful ways to multiply two vectors, and they answer different questions. The **dot product** asks "how much of one vector lies along the other" and gives a scalar. The **cross product** asks "how much area do they span, and which way does it face" and gives a vector.

## Scalar (dot) product
= A · B = AB cos θ

The result is a scalar with no direction. It is largest when the vectors are parallel (θ = 0, cos θ = 1) and zero when they are perpendicular (θ = 90°). That zero is the single most useful fact about it: **dot product zero means perpendicular**.

In components:

= A · B = AₓBₓ + A_yB_y + A_zB_z

so î · î = ĵ · ĵ = k̂ · k̂ = 1 while î · ĵ = ĵ · k̂ = k̂ · î = 0. The dot product is commutative, and it distributes over addition.

**Where it is used:** work W = F · d (force times displacement along the force), power P = F · v, and finding the angle between two vectors by rearranging cos θ = A · B / (AB).

## Vector (cross) product
= A × B = AB sin θ n̂

The magnitude is AB sin θ, the area of the parallelogram they span. The direction is perpendicular to both, given by the right-hand rule: curl the fingers of the right hand from A towards B, and the thumb points along **A × B**.

In components the cross product is the determinant:

= A × B = (A_yB_z − A_zB_y) î − (AₓB_z − A_zBₓ) ĵ + (AₓB_y − A_yBₓ) k̂

Unlike the dot product, it is **not** commutative: B × A = −(A × B). Swapping the order reverses the direction, which is exactly why the right-hand rule has to be stated rather than assumed.

**Where it is used:** torque τ = r × F, angular momentum L = r × p, and the magnetic force qv × B. All of these are "turning" quantities, and the cross product is what encodes turning.

## Choosing between them
If the answer should be a number — work, power, an angle — use the dot product. If the answer should be an arrow, or if the question involves rotation about an axis, use the cross product. A question that says "the component of A along B" is a dot product in disguise.
`,
    },
    {
      id: "projectile",
      topic: "Projectile motion",
      title: "Projectile motion: two independent stories",
      body: `
{{figure:projectile}}
A projectile is a body thrown into the air and then left to gravity. The assumption that makes the problem solvable is that air resistance is negligible, so the only force after launch is weight.

## The decomposition
- **Horizontal:** no force, so no acceleration, so vₓ = u cos θ stays constant throughout. The horizontal motion is uniform velocity.
- **Vertical:** constant acceleration g downward. The vertical motion is exactly the free fall of Chapter 2, with initial upward speed u sin θ.

The two motions are linked only by time. That single sentence is the solution to most projectile questions: find the time from whichever direction gives it to you, then use it in the other.

= x = (u cos θ) t
= y = (u sin θ) t − ½ g t²
= v_y = u sin θ − g t

{{deriv:projectile-equation}}

## The four standard results
For launch and landing at the same height:

= time of flight  T = 2u sin θ / g
= maximum height  H = u² sin²θ / (2g)
= horizontal range  R = u² sin 2θ / g

{{deriv:range-maximum}}

The maximum height is reached at half the total flight time, and at that instant v_y = 0 while vₓ is still u cos θ — the velocity is horizontal and *not* zero.

## What the exam actually tests
- **Maximum range:** θ = 45°, giving R = u²/g.
- **Equal ranges:** θ and 90° − θ give the same range; the smaller angle gives the shorter flight and the lower peak.
- **Independence:** a bullet fired horizontally and one dropped from the same height hit the ground together. Horizontal speed does not buy time.
- **Unequal heights:** if the landing point is lower than the launch point, the symmetry results do not apply; use the quadratic in t or in x with the correct final y.

> A ball is thrown at 20 m s⁻¹ at 30° above the horizontal. T = 2(20)sin30°/9.8 = 2.04 s; H = (400)(0.25)/(19.6) = 5.10 m; R = 400 sin60°/9.8 = 35.3 m. Check the range with R = vₓT = 17.32 × 2.04 = 35.3 m. Two routes, one answer.

## Common misreadings
A projectile's acceleration is g downward at every point of the path, including the top. It is never zero and never horizontal. Treating the top of the flight as "no acceleration" is the single most common error in this topic.
`,
    },
    {
      id: "circular",
      topic: "Uniform circular motion",
      title: "Uniform circular motion",
      body: `
{{figure:circular}}
A particle moving on a circle at constant speed is in **uniform circular motion**. The word uniform refers to the speed only. The velocity is changing continuously, because its direction changes, and a changing velocity is an acceleration — even at constant speed.

## Angular quantities
= angular displacement  Δθ = Δs / r      (radians)
= angular speed  ω = Δθ / Δt = v / r
= time period  T = 2π / ω = 2πr / v
= frequency  ν = 1 / T      (hertz)

One full revolution is 2π radians, which is why 1 radian ≈ 57.3° and why the 2π appears in every circular-motion formula.

## The acceleration
{{deriv:centripetal}}

The result is

= a꜀ = v² / r = ω²r = 4π²r / T²

directed towards the centre, perpendicular to the velocity. It is called the **centripetal** acceleration ("centre-seeking"). It changes the direction of the velocity without changing its speed — that is exactly what a perpendicular acceleration does.

## Why "centrifugal" is not a force
A passenger in a turning car feels pushed outward. In the ground frame there is no outward force: the car is accelerating inward, and the passenger's inertia carries them in a straight line until the door pushes them. The outward sensation is real, but the explanation is the absence of an inward force on the passenger, not the presence of an outward one. AxiomV phrases it this way deliberately: the term "centrifugal force" is meaningful only in a rotating frame, and this course works in the ground frame.

## What is not uniform circular motion
Non-uniform circular motion has a tangential acceleration as well as a centripetal one, so the speed changes and there are two components of acceleration at right angles. That case appears in Chapter 4 with the concept of centripetal force supplied by friction, tension or gravity.
`,
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Resolving a vector
Q: A force of 50 N acts at 37° above the horizontal. Find its horizontal and vertical components.
S: Take θ = 37° from the x-axis. Fₓ = F cos θ = 50 cos 37°.
S: cos 37° = 0.799, so Fₓ = 39.9 N.
S: F_y = F sin θ = 50 sin 37° = 50 × 0.602 = 30.1 N.
S: Check that √(39.9² + 30.1²) = √(1592 + 906) = √2498 = 50.0 N, recovering the original magnitude.
A: Fₓ = 39.9 N horizontally, F_y = 30.1 N vertically.
C: The components are smaller than the original vector, as they must be, and their squares sum to its square.
\`\`\`

\`\`\`ex
Example 2 · Dot product and the angle between vectors
Q: Find the angle between A = 2î + 3ĵ and B = 4î − ĵ.
S: A · B = (2)(4) + (3)(−1) = 8 − 3 = 5.
S: |A| = √13 = 3.606, |B| = √17 = 4.123.
S: cos θ = 5 / (3.606 × 4.123) = 5 / 14.87 = 0.3363.
S: θ = cos⁻¹(0.3363) = 70.3°.
A: The angle between A and B is 70.3°.
C: A positive dot product means θ < 90°, and 70.3° is less than 90°, so the sign is consistent.
\`\`\`

\`\`\`ex
Example 3 · Projectile: full set of quantities
Q: A ball is projected at 25 m s⁻¹ at 53° above the horizontal from level ground. Find the time of flight, maximum height and range. Take g = 9.8 m s⁻².
S: uₓ = 25 cos 53° = 25 × 0.602 = 15.05 m s⁻¹; u_y = 25 sin 53° = 25 × 0.799 = 19.98 m s⁻¹.
S: Time of flight T = 2u_y/g = 2(19.98)/9.8 = 4.077 s.
S: Maximum height H = u_y²/(2g) = 399.0/19.6 = 20.4 m.
S: Range R = uₓT = 15.05 × 4.077 = 61.4 m.
S: Cross-check with R = u² sin 2θ/g = 625 × sin106°/9.8 = 625 × 0.961/9.8 = 61.3 m, agreeing to rounding.
A: T = 4.08 s, H = 20.4 m, R = 61.3 m.
C: At 53° the range should be somewhat less than the maximum (u²/g = 63.8 m at 45°), and 61.3 m is slightly less — correct direction and size.
\`\`\`

\`\`\`ex
Example 4 · Projectile over a wall
Q: A ball is thrown at 20 m s⁻¹ at 45° from ground level 30 m from a 5 m high wall. Does it clear the wall?
S: uₓ = 20 cos 45° = 14.14 m s⁻¹; u_y = 14.14 m s⁻¹.
S: Time to reach the wall: t = x/uₓ = 30/14.14 = 2.122 s.
S: Height at that time: y = u_y t − ½gt² = 14.14(2.122) − 4.9(2.122)² = 30.00 − 22.07 = 7.93 m.
S: The wall is 5 m high and the ball is at 7.93 m, so the clearance is 2.93 m.
A: Yes, it clears the wall by about 2.9 m.
C: Check that the ball is still rising or falling: time to peak = u_y/g = 1.443 s, so at 2.12 s it is descending, but still well above the wall.
\`\`\`

\`\`\`ex
Example 5 · Circular motion
Q: A body moves on a circle of radius 0.50 m with a period of 0.20 s. Find its speed and centripetal acceleration.
S: Speed v = 2πr/T = 2π(0.50)/0.20 = 3.142/0.20 = 15.7 m s⁻¹.
S: Centripetal acceleration a꜀ = v²/r = 246.5/0.50 = 493 m s⁻².
S: Check with a꜀ = 4π²r/T² = 4π²(0.50)/(0.0400) = 19.74/0.0400 = 493 m s⁻².
A: v = 15.7 m s⁻¹, a꜀ = 4.9 × 10² m s⁻² towards the centre.
C: The acceleration is about 50g, which is why a small object whirled on a short string at high frequency needs a strong string.
\`\`\`

\`\`\`ex
Example 6 · River crossing
Q: A boat can travel at 5 m s⁻¹ in still water. It heads straight across a river 200 m wide flowing at 3 m s⁻¹. Find the time to cross, the drift downstream and the ground speed.
S: The crossing speed is set by the boat's own velocity component perpendicular to the bank, 5 m s⁻¹, and the river's flow does not affect it.
S: Time t = width / crossing speed = 200/5 = 40 s.
S: Drift downstream = current × time = 3 × 40 = 120 m.
S: Ground speed = √(5² + 3²) = √34 = 5.83 m s⁻¹.
A: 40 s to cross, 120 m downstream, ground speed 5.83 m s⁻¹.
C: A river current cannot change the crossing time when the boat aims straight across — it only adds drift. Aiming upstream would shorten the drift but lengthen the crossing.
\`\`\`

\`\`\`ex
Example 7 · Unequal launch and landing heights
Q: A stone is thrown horizontally at 12 m s⁻¹ from a cliff 45 m high. Find the time to reach the ground and the horizontal distance travelled.
S: Vertically the stone starts with u_y = 0 and falls 45 m: 45 = ½(9.8)t².
S: t² = 90/9.8 = 9.184, so t = 3.03 s.
S: Horizontally x = uₓt = 12 × 3.03 = 36.4 m.
S: The vertical speed on landing is v_y = gt = 9.8 × 3.03 = 29.7 m s⁻¹.
A: t = 3.03 s, horizontal distance 36.4 m, landing speed √(12² + 29.7²) = 32.0 m s⁻¹.
C: The horizontal speed never changed, so the landing speed must exceed it — and 32.0 m s⁻¹ does.
\`\`\`

\`\`\`ex
Example 8 · Vector subtraction and relative velocity
Q: A car travels east at 20 m s⁻¹ and a truck travels north at 15 m s⁻¹. Find the velocity of the car relative to the truck.
S: Take east as +x and north as +y: v_car = 20î, v_truck = 15ĵ.
S: v_car − v_truck = 20î − 15ĵ.
S: Magnitude = √(400 + 225) = √625 = 25 m s⁻¹.
S: Direction = tan⁻¹(15/20) = 36.9° south of east.
A: 25 m s⁻¹ at 36.9° south of east, as seen from the truck.
C: The relative speed exceeds either individual speed, which is possible because the velocities are perpendicular — the same 3-4-5 triangle as a river crossing.
\`\`\`
`,
    },
    {
      id: "practice",
      topic: "Practice with solutions",
      title: "Practice exercises with solutions",
      body: `
Attempt each question before reading the solution. The solutions are in the same eight-step order used in the worked examples, so you can see exactly which step you skipped.

### Set A — vectors

**1.** A displacement of 8 m is directed 30° north of east. Find its east and north components.
*Solution:* East = 8 cos 30° = 6.93 m; North = 8 sin 30° = 4.00 m. Check: √(6.93² + 4.00²) = √(48.0 + 16.0) = 8.00 m.

**2.** Find A · B and the angle between them for A = î + 2ĵ and B = 4î − 2ĵ.
*Solution:* A · B = 4 − 4 = 0, so the vectors are perpendicular; the angle is 90°. |A| = √5 and |B| = √20, so cos θ = 0/10 = 0.

**3.** A = 3î + 4ĵ and B = 2î − ĵ. Find A × B.
*Solution:* Only the k̂ term survives in two dimensions: (3)(−1) − (4)(2) = −3 − 8 = −11, so A × B = −11k̂. The magnitude is 11 and the direction is into the page by the right-hand rule.

### Set B — projectiles

**4.** A ball is kicked at 18 m s⁻¹ at 40° above level ground. Find its range and maximum height.
*Solution:* uₓ = 13.79 m s⁻¹, u_y = 11.57 m s⁻¹. R = u² sin 2θ/g = 324 sin 80°/9.8 = 319.1/9.8 = 32.6 m. H = u_y²/2g = 133.9/19.6 = 6.83 m.

**5.** A stone is dropped from a moving car at 15 m s⁻¹ and takes 2.0 s to land. From what height was it dropped, and how far ahead of the drop point does it land?
*Solution:* Vertical: h = ½gt² = 4.9(4.0) = 19.6 m. Horizontal: x = 15 × 2.0 = 30 m ahead. The stone keeps the car's horizontal velocity because no horizontal force acts on it.

**6.** Show that two projectiles launched at θ and 90° − θ with the same speed have equal ranges.
*Solution:* R = u² sin 2θ/g for the first and R′ = u² sin(180° − 2θ)/g for the second. Since sin(180° − 2θ) = sin 2θ, the ranges are equal. Their times of flight differ, because T depends on sin θ, not sin 2θ.

**7.** A projectile has a time of flight of 4.0 s and a range of 80 m on level ground. Find its launch speed and angle.
*Solution:* T = 2u sin θ/g gives u sin θ = 19.6. R = (u cos θ)T gives u cos θ = 80/4.0 = 20.0. Then tan θ = 19.6/20.0 = 0.98, so θ = 44.4°, and u = √(19.6² + 20.0²) = 28.0 m s⁻¹.

### Set C — circular motion

**8.** A cyclist rounds a bend of radius 25 m at 10 m s⁻¹. Find the centripetal acceleration.
*Solution:* a꜀ = v²/r = 100/25 = 4.0 m s⁻² towards the centre of the bend. It is supplied by friction between the tyres and the road.

**9.** The second hand of a clock is 0.12 m long. Find the speed of its tip and its centripetal acceleration.
*Solution:* T = 60 s, so ω = 2π/60 = 0.1047 rad s⁻¹. v = ωr = 0.1047 × 0.12 = 0.0126 m s⁻¹. a꜀ = ω²r = 0.01096 × 0.12 = 1.32 × 10⁻³ m s⁻².

**10.** A particle moves on a circle of radius 2 m with a speed that is constant at 6 m s⁻¹. What are its angular speed, period and frequency?
*Solution:* ω = v/r = 3.0 rad s⁻¹. T = 2π/ω = 2.094 s. ν = 1/T = 0.477 Hz.

### Set D — mixed

**11.** A boat heads 30° upstream from the perpendicular across a 300 m river flowing at 4 m s⁻¹, with a still-water speed of 5 m s⁻¹. How long does the crossing take?
*Solution:* The component of the boat's velocity perpendicular to the bank is 5 cos 30° = 4.33 m s⁻¹. Time = 300/4.33 = 69.3 s. The upstream component 5 sin 30° = 2.5 m s⁻¹ partly cancels the 4 m s⁻¹ current, so the boat drifts downstream at 1.5 m s⁻¹.

**12.** A particle's position is r = (3t)î + (4t − 5t²)ĵ in SI units. Find its velocity and acceleration at t = 1 s.
*Solution:* v = dr/dt = 3î + (4 − 10t)ĵ, so at t = 1 s, v = 3î − 6ĵ m s⁻¹. a = dv/dt = −10ĵ m s⁻², constant. The horizontal motion is uniform and the vertical motion is uniformly accelerated, which is exactly projectile motion.
`,
    },
    {
      id: "mistakes",
      topic: "Common mistakes",
      title: "Common mistakes and misconceptions",
      body: `
> **"At the top of the flight the acceleration is zero."** No. The vertical velocity is zero at the top; the acceleration is g downward throughout, including there. Confusing zero velocity with zero acceleration is the most costly error in projectile questions.

> **"Range is maximum at the largest angle."** Range peaks at 45° for level ground. A 60° launch goes higher but lands nearer.

> **"Horizontal speed affects fall time."** A bullet fired horizontally and one dropped from the same height land together. Vertical and horizontal motions are independent.

> **"Uniform circular motion has no acceleration because the speed is constant."** It has a = v²/r towards the centre. Acceleration is a change of velocity, and velocity changes direction.

> **"A dot product can be used to find a perpendicular vector."** A dot product gives a scalar; perpendicularity shows up as a zero result. Finding the perpendicular vector itself needs the cross product.

> **"A × B = B × A."** It equals −(B × A). Order changes the direction, which is why the right-hand rule exists.

> **"Angles can be measured from either axis."** They can, but then the component formulas swap. Always state the axis.

> **"R = u² sin 2θ / g works for a cliff."** It is derived for equal launch and landing heights only. For a cliff, use the vertical equation with the real final height.
`,
    },
    {
      id: "revision",
      topic: "Summary, formulas and self-assessment",
      title: "Chapter summary and formula sheet",
      body: `
## The five things to be able to say from memory
1. A vector needs magnitude and direction; its components are A cos θ and A sin θ, with θ from the x-axis.
2. The dot product gives a scalar and detects perpendicularity; the cross product gives a vector and detects parallel vectors (it vanishes).
3. Projectile motion is two independent one-dimensional motions sharing a clock.
4. At 45° the range is maximum and equals u²/g.
5. Uniform circular motion has a = v²/r towards the centre, and constant speed is not constant velocity.

## The traps worth rehearsing
- Resolving with the wrong axis, so sin and cos swap.
- Assuming a = 0 at the top of a projectile's flight.
- Applying the symmetric range formula to a cliff problem.
- Treating "centrifugal force" as a real force in the ground frame.
- Mixing degrees and radians in ω = 2π/T.
`,
    },
  ],

  formulas: [
    ["Aₓ = A cos θ, A_y = A sin θ", "Components, when θ is measured from the x-axis; swap if θ is from the y-axis."],
    ["A = √(Aₓ² + A_y²)", "Magnitude of a vector from its rectangular components."],
    ["tan θ = A_y / Aₓ", "Direction of a vector, measured from the x-axis."],
    ["A · B = AB cos θ = AₓBₓ + A_yB_y + A_zB_z", "Scalar product; zero when the vectors are perpendicular."],
    ["A × B = AB sin θ n̂", "Vector product; magnitude is the parallelogram area, direction by the right-hand rule."],
    ["B × A = −(A × B)", "The cross product is anti-commutative."],
    ["v_AB = v_A − v_B", "Relative velocity; vector subtraction, not a difference of speeds."],
    ["x = (u cos θ)t", "Horizontal displacement of a projectile; uniform velocity."],
    ["y = (u sin θ)t − ½gt²", "Vertical displacement; constant acceleration g downward."],
    ["y = x tan θ − gx²/(2u²cos²θ)", "Trajectory of a projectile — a parabola."],
    ["T = 2u sin θ / g", "Time of flight for equal launch and landing heights."],
    ["H = u² sin²θ / (2g)", "Maximum height above the launch point."],
    ["R = u² sin 2θ / g", "Horizontal range for equal launch and landing heights."],
    ["R_max = u² / g at θ = 45°", "Maximum range on level ground."],
    ["ω = 2π/T = 2πν", "Angular speed in terms of period and frequency."],
    ["v = ωr", "Linear speed of a point on a circle, r from the axis."],
    ["a꜀ = v²/r = ω²r = 4π²r/T²", "Centripetal acceleration, directed towards the centre."]
  ],

  mistakes: [
    "Treating acceleration as zero at the top of a projectile's flight — only the vertical velocity is zero there.",
    "Using the symmetric range formula when the launch and landing heights differ.",
    "Resolving a vector with θ measured from the y-axis but using cos for the horizontal component.",
    "Assuming a horizontal launch gives a longer fall time — fall time depends only on height.",
    "Adding speeds when combining perpendicular velocities instead of using Pythagoras.",
    "Confusing the scalar and vector products: one gives a number, the other an arrow.",
    "Writing A × B = B × A, which reverses the direction.",
    "Mixing degrees and radians in ω = 2π/T.",
    "Believing that constant speed on a circle means zero acceleration.",
    "Quoting the range as u² sin 2θ/g without stating that it applies only to level ground."
  ],

  summary: [
    "A vector needs magnitude and direction; two vectors are equal only if both agree.",
    "Resolution into perpendicular components turns vector addition into ordinary addition of numbers.",
    "The scalar product gives a number and vanishes for perpendicular vectors; the vector product gives a vector and vanishes for parallel ones.",
    "The cross product is anti-commutative, so the order of the vectors carries information.",
    "In projectile motion the horizontal and vertical motions are independent and share only the time.",
    "Acceleration is g downward throughout a projectile's flight, including at the highest point.",
    "The trajectory is a parabola, derived by eliminating time between the two component equations.",
    "Range is maximum at 45° on level ground and equals u²/g.",
    "Two launch angles that add to 90° give equal ranges but different heights and times.",
    "Uniform circular motion has constant speed but changing velocity, so it has an acceleration.",
    "The centripetal acceleration is v²/r = ω²r, directed towards the centre, perpendicular to the velocity.",
    "Centrifugal force is not a force in the ground frame; the outward sensation is inertia."
  ],

  quiz: [
    {
      q: "A projectile is at the highest point of its path. Which statement is true?",
      options: ["Velocity and acceleration are both zero", "Velocity is zero but acceleration is g downward", "Vertical velocity is zero but acceleration is g downward", "Acceleration is zero but velocity is horizontal"],
      correct: 2,
      why: "At the top the vertical component of velocity is zero, but the horizontal component u cos θ remains. The acceleration is g downward at every point of the flight, including the top."
    },
    {
      q: "Two projectiles are launched at the same speed at 30° and 60°. They have the same:",
      options: ["Time of flight", "Maximum height", "Horizontal range", "Vertical velocity at launch"],
      correct: 2,
      why: "R = u² sin 2θ/g. Since sin 60° = sin 120°, both give the same range. The 60° projectile flies longer and goes higher."
    },
    {
      q: "The dot product of two non-zero vectors is zero. What follows?",
      options: ["The vectors are parallel", "The vectors are perpendicular", "One vector is zero", "They have equal magnitudes"],
      correct: 1,
      why: "A · B = AB cos θ. With A and B non-zero, the product is zero only if cos θ = 0, that is θ = 90°. Parallel vectors give the maximum product, not zero."
    },
    {
      q: "A body moves on a circle of radius r at constant speed v. Its acceleration is:",
      options: ["Zero, because the speed is constant", "v²/r, along the velocity", "v²/r, towards the centre", "v/r, towards the centre"],
      correct: 2,
      why: "The centripetal acceleration has magnitude v²/r and points to the centre, perpendicular to the velocity. It changes the direction of the velocity, which is why the velocity changes even at constant speed."
    },
    {
      q: "A ball is thrown horizontally from a cliff and another is dropped from the same height at the same instant. Which lands first?",
      options: ["The thrown ball", "The dropped ball", "They land together", "It depends on the horizontal speed"],
      correct: 2,
      why: "Vertical motion is independent of horizontal motion. Both start with zero vertical velocity and fall the same height under the same g, so they land together regardless of horizontal speed."
    }
  ]
};
