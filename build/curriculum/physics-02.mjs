export const chapter = {
  id: "physics-02",
  subject: "physics",
  title: "Motion in a Straight Line",
  intro:
    "Everything that moves has a story, and this chapter is about telling that story precisely. A car that covers 100 km in an hour and a rocket that accelerates at 30 m s⁻² both follow rules you can write down — but only if you separate three ideas that everyday language lumps together: how far you went, how fast you went, and how quickly your speed changed. " +
    "By the end you will describe motion with graphs and with equations, and you will know when each description is honest.",
  why:
    "This is the first chapter where physics stops describing and starts predicting. The three equations of uniformly accelerated motion run through mechanics, and the habit of reading a velocity–time graph as an area is the same idea that later gives you work as the area under a force–displacement graph and impulse as the area under a force–time graph. " +
    "It also teaches a discipline that matters more than any formula: a negative sign is information, not a mistake.",
  prereq: [
    "Distance and displacement from Class 9, and the difference between them.",
    "Reading a graph: axes, slope, intercept, and what a straight line means.",
    "Basic algebra: solving simultaneous equations and rearranging v = u + at.",
    "The idea of a derivative as a rate of change (introduced here, so no prior calculus is assumed)."
  ],
  objectives: [
    "Distinguish distance from displacement, and speed from velocity, using sign correctly.",
    "Define average and instantaneous velocity, and explain why the two differ.",
    "Read and sketch position–time and velocity–time graphs, including for non-uniform motion.",
    "Interpret the slope of a position–time graph as velocity and the area under a velocity–time graph as displacement.",
    "Derive the three equations of uniformly accelerated motion graphically and by calculus.",
    "Solve problems involving free fall, including the sign convention for upward and downward motion.",
    "Explain what a negative acceleration does and does not mean.",
    "Use differentiation and integration to move between position, velocity and acceleration."
  ],
  syllabusNote:
    "The CBSE 2026–27 syllabus for this chapter lists: frame of reference; motion in a straight line; elementary concepts of differentiation and integration for describing motion; uniform and non-uniform motion; average speed, average velocity and instantaneous velocity; uniformly accelerated motion; velocity–time and position–time graphs; relations for uniformly accelerated motion by graphical and calculus treatment. " +
    "Note that 'relative velocity in one dimension' is not listed as a separate item in the current CBSE document, although it follows immediately from frame of reference. It is treated here briefly and labelled, so you are not surprised either by its absence in a paper or by its appearance in a textbook exercise.",
  readMinutes: 32,

  sections: [
    {
      id: "frame",
      topic: "Frame of reference, position and displacement",
      title: "Frame of reference, position and displacement",
      body: `
Motion is not a property of an object on its own. A passenger sitting still in a moving train is at rest relative to the train and moving at 60 km h⁻¹ relative to the platform. Both statements are true. To talk about motion at all, you must first choose what you are measuring against.

## Frame of reference
A **frame of reference** is a coordinate system plus a clock, chosen by the observer. Once chosen, every position, velocity and acceleration is quoted relative to it. Changing the frame changes the numbers but not the physics.

> A statement of motion without a frame of reference is incomplete, not wrong. "The ball is moving" should really be "the ball is moving at 5 m s⁻¹ relative to the ground".

For one-dimensional motion we use a single axis — usually x, with an origin and a positive direction chosen by us. The choice is free; the arithmetic must then be consistent with it.

## Position and displacement
**Position** is where the object is, measured from the origin, with a sign. If a marker is 3 m to the right of the origin and right is positive, its position is x = +3 m.

**Displacement** is the change in position:

= Δx = x₂ − x₁

Displacement is a vector: it has magnitude and direction, encoded in the sign on a line. It depends only on the starting and finishing points, never on the route.

**Distance** is the total length of path actually travelled. It is a scalar: always positive, and always at least as large as the magnitude of the displacement.

| Situation | Distance | Displacement |
| Walk 3 m east, then 4 m west | 7 m | 1 m west (i.e. −1 m if east is positive) |
| Walk 3 m east, then 4 m east | 7 m | 7 m east |
| Walk 5 m east, then 5 m west, back to start | 10 m | 0 |
| Run one full lap of a 400 m track | 400 m | 0 |

>>> The last row is the case that catches everyone. After a full lap you have run 400 m but you are exactly where you started, so your displacement is zero and your average velocity is zero. Your average *speed* is not zero.

## Why the distinction is not pedantry
Displacement is what determines where you end up; distance is what you pay for in fuel and effort. A delivery van and a courier on a bicycle can cover the same displacement while covering very different distances. In physics, the equations of motion are written for displacement, because position is what dynamics cares about. Distance appears only when friction, fuel or wear is involved.
`
    },
    {
      id: "velocity",
      topic: "Average and instantaneous speed and velocity",
      title: "Average and instantaneous speed and velocity",
      body: `
## Average speed and average velocity
For a journey taking time Δt:

= average speed = total distance / Δt

= average velocity = displacement / Δt = Δx / Δt

Both are "per unit time", but they divide by different numerators. Average speed is a scalar and never negative. Average velocity is a vector and carries the sign of the displacement.

> A runner completes a 400 m lap in 50 s. Average speed = 400/50 = 8 m s⁻¹. Average velocity = 0/50 = 0 m s⁻¹.

That result is not a trick. The runner's position at the end equals the position at the start, so the net change of position is zero.

## Instantaneous velocity
Average velocity over a long interval hides the details. To describe the motion at one instant, shrink the interval:

= v = lim(Δt→0) Δx/Δt = dx/dt

**Instantaneous velocity** is the rate of change of position at a particular instant — geometrically, the slope of the tangent to the position–time graph at that point. **Instantaneous speed** is its magnitude.

For a car with a speedometer, the number on the dial is instantaneous speed. The average speed over the trip is what you compute at the end from distance and time, and the two are usually different.

## Reading the two from a graph
- On a **position–time** graph: the slope of the chord between two points is the average velocity over that interval; the slope of the tangent at a point is the instantaneous velocity there.
- A steeper graph means faster motion. A horizontal graph means the object is at rest. A graph sloping downward means motion in the negative direction.

## When average equals instantaneous
For motion at constant velocity, every chord and every tangent has the same slope, so average and instantaneous velocities are equal. The moment the velocity changes, they separate. This is why the special case of constant velocity is so useful — and why the rest of this chapter is about what happens when it is not constant.
`
    },
    {
      id: "acceleration",
      topic: "Uniform and non-uniform acceleration",
      title: "Acceleration and uniformly accelerated motion",
      body: `
Velocity tells you where an object is going. **Acceleration** tells you how fast that is changing.

= average acceleration = Δv / Δt

= instantaneous acceleration = dv/dt = d²x/dt²

The SI unit is m s⁻². Acceleration is a vector; on a line, its sign gives its direction.

## The single most misread sign in physics
A negative acceleration does **not** mean slowing down. It means the acceleration points in the negative direction.

- If velocity is positive and acceleration is negative, the object is slowing down.
- If velocity is negative and acceleration is negative, the object is speeding up in the negative direction.
- If velocity is negative and acceleration is positive, the object is slowing down (while still moving in the negative direction).

>>> Acceleration and velocity in the same direction → speeding up. Opposite directions → slowing down. That rule works regardless of which way you called positive. Never substitute "negative acceleration = deceleration".

The word **retardation** or **deceleration** specifically means acceleration opposite to velocity, and its magnitude is quoted as a positive number.

## Uniform acceleration
**Uniform acceleration** means a constant rate of change of velocity. It is the only case in this chapter with simple closed-form equations, and it is a good approximation for free fall (over short distances), for a car accelerating on a straight road, and for a body on an inclined plane without much friction.

**Non-uniform acceleration** means the acceleration changes with time. Then the equations below do not apply, and you must work from graphs or integrate a(t). A car accelerating from rest usually has roughly constant *power*, so its acceleration falls as speed rises — which is why real cars do not follow the constant-acceleration formulas for long.

## Uniform motion versus uniformly accelerated motion
| Quantity | Uniform motion | Uniformly accelerated motion |
| Velocity | constant | changes linearly with time |
| Acceleration | zero | constant, non-zero |
| Position–time graph | straight line | parabola |
| Velocity–time graph | horizontal line | straight line with non-zero slope |
| Typical example | a train on a long straight run | a ball thrown vertically upward |
`
    },
    {
      id: "graphs",
      topic: "Position–time and velocity–time graphs",
      title: "Reading position–time and velocity–time graphs",
      body: `
A graph is not decoration. It is a compressed description of motion, and the whole skill is knowing which feature of the curve answers which question.

## Position–time (x–t) graphs

| Feature of the graph | What it means |
| Slope at a point | Instantaneous velocity at that instant |
| Slope of a chord | Average velocity over that interval |
| Zero slope (horizontal) | Object at rest |
| Straight line | Constant velocity, zero acceleration |
| Increasingly steep curve | Speeding up |
| Decreasingly steep curve | Slowing down |
| Curve bending upward | Positive acceleration |
| Curve bending downward | Negative acceleration |
| Crossing the time axis | Object passes through the origin |
| Never reaching a value | The object stops short of it — an asymptote |

**Curvature is the key idea.** Concavity tells you the sign of the acceleration, independent of whether the graph is rising or falling. A rising graph that is flattening means positive velocity with negative acceleration — still moving forward, but slowing.

## Velocity–time (v–t) graphs

| Feature of the graph | What it means |
| Slope | Acceleration |
| Area between the graph and the time axis | Displacement |
| Area below the time axis | Negative displacement (motion in the negative direction) |
| Horizontal line | Constant velocity, zero acceleration |
| Straight sloping line | Constant acceleration |
| Crossing the axis | Velocity reverses direction |
| Total area above minus total area below | Net displacement |

>>> The area rule is the single most useful fact in the chapter. Displacement is the signed area under a v–t graph. **Total distance** travelled is the sum of the magnitudes of the areas, ignoring sign.

## Two graphs, one motion
An object thrown upward: its v–t graph is a straight line with negative slope, crossing zero at the highest point, continuing downward as it falls. Its x–t graph is a parabola opening downward, with its peak exactly where the v–t graph crosses zero. The peak of height and the zero of velocity occur at the same instant — that is one of the most commonly examined ideas in the chapter, and one of the most commonly missed.

## A warning about drawing graphs
Never draw a graph of motion you have not thought through. Sketching the x–t and v–t graphs side by side from the same physical story is the fastest way to test whether your understanding is consistent. If the graphs disagree about when the object turns around, one of them is wrong.
`
    },
    {
      id: "equations",
      topic: "Equations of uniformly accelerated motion",
      title: "Equations of uniformly accelerated motion",
      body: `
For constant acceleration a, with u the initial velocity at t = 0 and v the velocity at time t, three relations hold. Each omits a different one of the five quantities (u, v, a, t, s), which is why you choose between them by asking what is missing.

= v = u + at          (no s)
= s = ut + ½at²       (no v)
= v² = u² + 2as       (no t)

and for the distance covered in the nth second:

= s_n = u + a(n − ½)

## Derivation by calculus
Acceleration is constant, so

= a = dv/dt  ⟹  dv = a dt

Integrating from 0 to t, with velocity u at t = 0:

= v − u = at  ⟹  v = u + at

Now v = dx/dt, so

= dx = (u + at) dt

Integrating from 0 to t with x = 0 at t = 0:

= s = ut + ½at²

For the third, rearrange the first for t and substitute into the second — or eliminate t by writing a = dv/dt = dv/dx · dx/dt = v dv/dx:

= a dx = v dv

Integrating from x = 0 to s and v = u to v:

= as = ½(v² − u²)  ⟹  v² = u² + 2as

## Derivation graphically
On a v–t graph the motion is a straight line from (0, u) to (t, v).

- **First equation:** the slope of the line is acceleration, so a = (v − u)/t, giving v = u + at.
- **Second equation:** the area under the line is that of a rectangle (u × t) plus a triangle (½ × t × (v − u)) = ut + ½at², using v − u = at.
- **Third equation:** the area is also the average height times the base, ½(u + v)t. Substituting t = (v − u)/a gives s = ½(u + v)(v − u)/a = (v² − u²)/2a, hence v² = u² + 2as.

## Choosing an equation
Write down u, v, a, t and s, and mark which are known and which are wanted. The equation that contains exactly those four and omits the fifth is the one to use.

> A car accelerates uniformly from 10 m s⁻¹ to 25 m s⁻¹ over 150 m. Which equation? a is unknown and wanted; t is not mentioned. Use v² = u² + 2as: 625 = 100 + 300a, so a = 1.75 m s⁻².

## Conditions and limitations
These equations apply **only** when acceleration is constant. They fail for a car with changing power output, for motion with air resistance proportional to speed, and for any motion where a depends on t, v or x. They also assume the motion is in a straight line, so they cannot be used for projectiles except by splitting into independent components (Chapter 3).

They remain valid when the object reverses direction, provided you treat s, u and v as signed quantities referred to one fixed axis. Reversal is not an exception to the equations; it is just a sign change.
`
    },
    {
      id: "freefall",
      topic: "Free fall",
      title: "Free fall and the sign convention",
      body: `
An object released near the Earth's surface, with air resistance neglected, has a constant downward acceleration of magnitude g ≈ 9.8 m s⁻². This is free fall — and it applies whether the object is dropped, thrown up, or thrown down.

## Choose a direction and stay with it
The most common source of lost marks is a mixed sign convention. Choose once:

| Convention | Upward motion | Downward motion | Acceleration a |
| Upward positive | u, v, s positive | u, v, s negative | a = −g = −9.8 |
| Downward positive | u, v, s negative | u, v, s positive | a = +g = +9.8 |

Either works. Pick one, write it at the top of your answer, and never switch mid-problem.

## The upward throw, completely
An object thrown up at u with upward positive:
- At the top, v = 0. From v = u + at: 0 = u − gt, so t_up = u/g.
- Maximum height, from v² = u² + 2as with v = 0: 0 = u² − 2gH, so H = u²/(2g).
- Total time to return to the launch point: 2u/g — twice the time to the top.
- Speed on return equals the launch speed (if the launch and landing heights are the same).

>>> Upward and downward halves of the flight are symmetric in time only when air resistance is negligible. Drop a feather and this whole analysis collapses — which is worth remembering whenever a question says "neglect air resistance": that phrase is doing real work.

## Two useful facts
**The highest point is where velocity is zero, not where acceleration is zero.** Acceleration is g throughout, even at the top. This is the single most examined misconception in the topic.

**Objects of different masses fall together** in the absence of air resistance. The famous demonstration is a feather and a coin in an evacuated tube. In air, a feather falls slowly because air resistance, not gravity, dominates for its large area-to-mass ratio.
`
    },
    {
      id: "calculus",
      topic: "Differentiation and integration for describing motion",
      title: "Using differentiation and integration",
      body: `
The syllabus includes elementary calculus not as extra mathematics but because it is the natural language of motion. You need three relations and the confidence to move in either direction between them.

## The three relations
= v = dx/dt
= a = dv/dt = d²x/dt²

and in reverse,

= x = ∫v dt
= v = ∫a dt

Each integration needs a constant, fixed by the initial conditions — the position or velocity at t = 0.

## Differentiating
Given x(t), differentiate once for velocity, twice for acceleration.

> x = 5t³ − 2t² + 7. Then v = 15t² − 4t and a = 30t − 4. At t = 2: v = 60 − 8 = 52 m s⁻¹ and a = 56 m s⁻².

Note that acceleration here is not constant, so the equations of uniformly accelerated motion would be wrong to use. This is exactly the situation those equations cannot handle.

## Integrating
Given a(t), integrate to get velocity, then again for position, using the initial conditions.

> a = 6t with u = 4 m s⁻¹ at t = 0. Then v = 3t² + 4 (since v(0) = 4), and with x = 0 at t = 0, x = t³ + 4t.

## Why the constant matters
Without the initial condition, v = 3t² + C is a family of solutions, not a prediction. Physics lives in the constant: it encodes where and how fast the object started. Both integrals need their own constant, and using the wrong one is a silent error — the formula looks right and the answer is wrong.

## Reading a graph with calculus
- The slope of x–t is v; the slope of v–t is a.
- The area under a–t is Δv; the area under v–t is Δx.
These are the same statements as the derivative and integral relations, seen geometrically. If you can read a graph, you already understand most of the calculus you need here.
`
    },
    {
      id: "relative",
      topic: "Relative velocity in one dimension",
      title: "Relative velocity in one dimension (supplementary)",
      body: `
>> **Supplementary note.** The CBSE 2026–27 syllabus for this chapter does not list relative velocity as a separate item, though it begins with "frame of reference", and the idea follows directly. It appears in many textbook exercises. It is included here, clearly labelled, so you can recognise it.

Velocity is measured relative to a frame. If A moves at v_A and B at v_B, both relative to the ground, the velocity of A relative to B is

= v_AB = v_A − v_B

and the velocity of B relative to A is the negative of that.

>A train moves east at 20 m s⁻¹. A passenger walks east along the corridor at 1.5 m s⁻¹ relative to the train. His velocity relative to the ground is 21.5 m s⁻¹. If he walks west instead, it is 20 − 1.5 = 18.5 m s⁻¹ — still eastward, so he is still moving forward relative to the ground but backward relative to the train.

The sign does the work. In one dimension, relative velocity is just subtraction of signed quantities, and the result can be negative if the relative motion is in the negative direction.

## Where this leads
In two dimensions the same subtraction becomes vector subtraction, and the classic result — that rain falling vertically appears slanted to a moving observer — is Chapter 3. Here the point is only that no velocity is absolute; only the choice of frame is.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
Use g = 9.8 m s⁻² unless a question says otherwise. Declare your sign convention before you substitute anything.

\`\`\`ex
Example 1 · Average speed and average velocity
Q: A cyclist rides 4 km east, then 3 km west, taking 20 minutes in total. Find the average speed and the average velocity.
S: Total distance = 4 + 3 = 7 km = 7000 m. Time = 20 min = 1200 s.
S: Average speed = 7000/1200 = 5.83 m s⁻¹.
S: Displacement = 4 − 3 = 1 km east = +1000 m (taking east as positive).
S: Average velocity = 1000/1200 = 0.83 m s⁻¹ east.
A: Average speed 5.8 m s⁻¹; average velocity 0.83 m s⁻¹ east.
C: The average velocity is far smaller than the average speed, which is the signature of backtracking.
\`\`\`

\`\`\`ex
Example 2 · Using the right equation
Q: A train slows from 30 m s⁻¹ to rest over 200 m. Find its acceleration and the time taken.
S: Given u = 30, v = 0, s = 200; a unknown, t unknown. Use v² = u² + 2as: 0 = 900 + 400a, so a = −2.25 m s⁻².
S: Now use v = u + at: 0 = 30 − 2.25t, so t = 13.3 s.
A: a = −2.25 m s⁻² (i.e. a retardation of 2.25 m s⁻²); t = 13.3 s.
C: The negative sign means the acceleration opposes the motion — the train is slowing. The distance check: average velocity = (30+0)/2 = 15 m s⁻¹ over 13.3 s gives 200 m. Correct.
\`\`\`

\`\`\`ex
Example 3 · Free fall from rest
Q: A stone is dropped from a cliff and reaches the ground in 4.0 s. Find the height of the cliff and the impact speed.
S: Take downward as positive, so u = 0, a = +9.8, t = 4.0.
S: s = ut + ½at² = 0 + ½(9.8)(16) = 78.4 m.
S: v = u + at = 0 + 9.8(4.0) = 39.2 m s⁻¹.
A: Height 78 m; impact speed 39 m s⁻¹ downward.
C: Check with v² = 2as: v² = 2(9.8)(78.4) = 1536.6, v = 39.2 m s⁻¹. Consistent.
\`\`\`

\`\`\`ex
Example 4 · Upward throw, full analysis
Q: A ball is thrown vertically upward at 20 m s⁻¹. Find the maximum height, the time to reach it, and the total time of flight.
S: Take upward as positive: u = +20, a = −9.8, v = 0 at the top.
S: v² = u² + 2as ⟹ 0 = 400 − 2(9.8)H ⟹ H = 400/19.6 = 20.4 m.
S: v = u + at ⟹ 0 = 20 − 9.8t ⟹ t = 2.04 s.
S: Total flight = 2 × 2.04 = 4.08 s.
A: Maximum height 20 m; time to top 2.0 s; total flight 4.1 s.
C: Note that the acceleration is −9.8 m s⁻² at the highest point too, not zero. The velocity is zero there, the acceleration is not.
\`\`\`

\`\`\`ex
Example 5 · Distance in the nth second
Q: A body starts from rest with uniform acceleration 4 m s⁻². Find the distance covered in the 5th second.
S: s_n = u + a(n − ½) = 0 + 4(5 − 0.5) = 4(4.5) = 18 m.
S: Check by subtraction: s₅ = ½(4)(25) = 50 m, s₄ = ½(4)(16) = 32 m, difference = 18 m.
A: 18 m.
C: The two methods agree, which they must — the nth-second formula is just a difference of the position formula.
\`\`\`

\`\`\`ex
Example 6 · Reading a velocity–time graph
Q: A v–t graph shows velocity rising linearly from 0 to 12 m s⁻¹ in 4 s, staying at 12 m s⁻¹ for 6 s, then falling linearly to 0 in 2 s. Find the total displacement and the distance.
S: Area 1 (triangle, 0–4 s) = ½ × 4 × 12 = 24 m.
S: Area 2 (rectangle, 4–10 s) = 12 × 6 = 72 m.
S: Area 3 (triangle, 10–12 s) = ½ × 2 × 12 = 12 m.
S: Total displacement = 24 + 72 + 12 = 108 m.
S: The graph never goes below the axis, so distance = displacement = 108 m.
A: 108 m in both cases.
C: If the last segment had dropped below the axis, the displacement would subtract that area while the distance would add it.
\`\`\`

\`\`\`ex
Example 7 · Calculus with non-constant acceleration
Q: A particle's position is x = 2t³ − 9t² + 12t (x in m, t in s). Find when the particle is at rest and its acceleration at those instants.
S: v = dx/dt = 6t² − 18t + 12 = 6(t² − 3t + 2) = 6(t − 1)(t − 2).
S: v = 0 at t = 1 s and t = 2 s.
S: a = dv/dt = 12t − 18. At t = 1: a = −6 m s⁻². At t = 2: a = +6 m s⁻².
A: At rest at t = 1 s and 2 s, with accelerations −6 and +6 m s⁻² respectively.
C: At t = 1 the particle is momentarily at rest and about to move backwards (negative acceleration while at positive turning point); by t = 2 it turns forward again. The signs record the two turning points.
\`\`\`

\`\`\`ex
Example 8 · Two bodies
Q: A ball is dropped from a 45 m tower at the same instant another is thrown upward from the ground at 20 m s⁻¹. When and where do they meet?
S: Take upward positive from the ground. Ball A (dropped): y_A = 45 − 4.9t². Ball B (thrown): y_B = 20t − 4.9t².
S: They meet when y_A = y_B: 45 − 4.9t² = 20t − 4.9t², so 45 = 20t and t = 2.25 s.
S: Height: y = 20(2.25) − 4.9(2.25)² = 45 − 24.8 = 20.2 m.
A: They meet 2.25 s after release, at 20 m above the ground.
C: The −4.9t² terms cancel because both bodies have the same acceleration. This is the general reason such problems reduce to linear equations.
\`\`\`
`
    }
  ],

  formulas: [
    ["Δx = x₂ − x₁", "Displacement: change in position; signed."],
    ["average speed = total distance ÷ Δt", "Scalar; never negative."],
    ["average velocity = Δx ÷ Δt", "Vector; carries the sign of displacement."],
    ["v = lim(Δt→0) Δx/Δt = dx/dt", "Instantaneous velocity: slope of the x–t tangent."],
    ["a = dv/dt = d²x/dt²", "Acceleration: slope of the v–t graph."],
    ["v = u + at", "Constant a only; omits s."],
    ["s = ut + ½at²", "Constant a only; omits v."],
    ["v² = u² + 2as", "Constant a only; omits t."],
    ["s_n = u + a(n − ½)", "Distance in the nth second, constant a."],
    ["area under v–t = displacement", "Signed area; take magnitudes for total distance."],
    ["x = ∫v dt, v = ∫a dt", "Each integral needs an initial condition."],
    ["v_AB = v_A − v_B", "Relative velocity in one dimension (supplementary)."]
  ],

  mistakes: [
    "Treating negative acceleration as 'slowing down' without checking the sign of velocity.",
    "Using the constant-acceleration equations when a is not constant.",
    "Forgetting that s in these equations is displacement, not distance, when the object reverses.",
    "Switching sign convention partway through a free-fall problem.",
    "Saying acceleration is zero at the highest point of a throw. Velocity is zero; acceleration is g.",
    "Writing average velocity as distance ÷ time, which gives average speed.",
    "Taking the area under a v–t graph as distance when part of it lies below the axis.",
    "Dropping the constant of integration, or applying the wrong initial condition.",
    "Drawing an x–t graph whose peak does not occur where the v–t graph crosses zero."
  ],

  summary: [
    "Motion is always relative to a chosen frame of reference; a velocity without a frame is incomplete.",
    "Displacement is the signed change in position; distance is the path length. They differ whenever the object backtracks.",
    "Average velocity is displacement over time; average speed is distance over time. Instantaneous velocity is the derivative of position.",
    "Acceleration is the rate of change of velocity. Negative acceleration means acceleration in the negative direction, not necessarily slowing.",
    "On an x–t graph, slope is velocity. On a v–t graph, slope is acceleration and area is displacement.",
    "For constant acceleration, v = u + at, s = ut + ½at² and v² = u² + 2as all follow from the same two integrals.",
    "In free fall the acceleration is g throughout, including at the highest point of an upward throw.",
    "Upward and downward halves of a throw are symmetric in time when air resistance is negligible.",
    "Given x(t), differentiate for v and a. Given a(t), integrate twice and fix the constants from initial conditions."
  ],

  quiz: [
    {
      q: "A runner completes one full lap of a circular track and returns to the starting point. Which statement is correct?",
      options: [
        "Average velocity and average speed are both zero",
        "Average velocity is zero, average speed is not",
        "Average speed is zero, average velocity is not",
        "Both equal the circumference divided by the time"
      ],
      correct: 1,
      why: "Displacement is zero because start and finish coincide, so average velocity is zero. The path length is one circumference, so average speed is circumference ÷ time — not zero."
    },
    {
      q: "At the highest point of a vertically thrown ball's flight, which is true?",
      options: [
        "Velocity is zero and acceleration is zero",
        "Velocity is zero and acceleration is g downward",
        "Velocity is g and acceleration is zero",
        "Both velocity and acceleration are maximum"
      ],
      correct: 1,
      why: "The ball momentarily stops, so v = 0, but gravity never switches off. The acceleration remains g ≈ 9.8 m s⁻² downward throughout the flight, including at the top."
    },
    {
      q: "A car moves with velocity +10 m s⁻¹ and acceleration −3 m s⁻². What is happening?",
      options: ["Speeding up", "Slowing down", "Moving backwards faster", "At rest"],
      correct: 1,
      why: "Velocity and acceleration have opposite signs, so the acceleration opposes the motion: the car is decelerating while still travelling forward. Negative acceleration alone never implies backward motion."
    },
    {
      q: "The area between a velocity–time graph and the time axis represents:",
      options: ["Acceleration", "Displacement", "Average speed", "Change in acceleration"],
      correct: 1,
      why: "Since v = dx/dt, integrating v over time gives Δx, the displacement. Areas below the axis count as negative, which is why the signed area gives displacement and the sum of magnitudes gives distance."
    },
    {
      q: "A particle has position x = t³ − 6t² + 9t. At which times is it instantaneously at rest?",
      options: ["t = 0 and t = 3", "t = 1 and t = 3", "t = 2 only", "t = 3 and t = 6"],
      correct: 1,
      why: "v = 3t² − 12t + 9 = 3(t² − 4t + 3) = 3(t − 1)(t − 3), which is zero at t = 1 s and t = 3 s. Differentiating again gives a = 6t − 12, so the particle decelerates into t = 1 and accelerates out of t = 3."
    }
  ]
};
