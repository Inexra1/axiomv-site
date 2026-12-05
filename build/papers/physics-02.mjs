/* Physics 2 — Motion in a Straight Line. Five 100-mark papers. */

const S = (name, note, questions) => ({ name, note, questions });
const q = (marks, text, sol, marking) => ({ marks, q: text, sol, marking });

export const papers = [
  {
    level: "Foundation",
    time: "2 hours",
    instructions:
      "All questions are compulsory. Declare your sign convention before substituting. Take g = 9.8 m s⁻² and neglect air resistance unless told otherwise. " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Define displacement.", "The change in position of a body in a given direction; it is a vector measured from the initial to the final position, Δx = x₂ − x₁.", "1 mark."),
        q(1, "Can the magnitude of displacement ever exceed the distance travelled?", "No. Distance is the actual path length, which is always at least the magnitude of displacement.", "1 mark."),
        q(1, "What is the SI unit of acceleration?", "m s⁻² (metre per second squared).", "1 mark."),
        q(1, "What does the slope of a position–time graph give?", "The velocity — average velocity if taken over a chord, instantaneous velocity if taken as a tangent.", "1 mark."),
        q(1, "A body moves with constant velocity. What is its acceleration?", "Zero.", "1 mark."),
        q(1, "State the equation relating v, u, a and s for constant acceleration.", "v² = u² + 2as.", "1 mark."),
        q(1, "What is the acceleration of a freely falling body at the highest point of its flight?", "g = 9.8 m s⁻² downward — the same as everywhere else in the flight.", "1 mark."),
        q(1, "What does the area under a velocity–time graph represent?", "The displacement of the body.", "1 mark."),
        q(1, "If a particle moves in a straight line and returns to its starting point, what is its net displacement?", "Zero.", "1 mark."),
        q(1, "Write the relation between velocity and position using differentiation.", "v = dx/dt.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "Distinguish between average speed and average velocity.",
          "Average speed is total path length divided by total time and is a scalar, always non-negative. " +
          "Average velocity is total displacement divided by total time and is a vector, carrying the direction of net displacement. " +
          "They are equal only when the motion is entirely in one direction.",
          "1 mark per distinction; 1 mark for stating when they are equal."),
        q(2, "A car travels 60 km at 40 km h⁻¹ and returns along the same road at 60 km h⁻¹. Find the average speed for the whole trip.",
          "Time out = 60/40 = 1.5 h; time back = 60/60 = 1.0 h. Total time = 2.5 h, total distance = 120 km. " +
          "Average speed = 120/2.5 = 48 km h⁻¹, not the arithmetic mean 50 km h⁻¹.",
          "1 mark for the total time; 1 mark for 48 km h⁻¹ with the comment that it is not the mean of the speeds."),
        q(2, "Sketch the shape of a position–time graph for a body moving with uniform velocity, and state what its slope represents.",
          "The graph is a straight line with a constant slope, either rising (positive velocity), horizontal (at rest) or falling (negative velocity). " +
          "The slope equals the velocity; a straight line indicates constant velocity hence zero acceleration.",
          "1 mark for the straight line; 1 mark for slope = velocity."),
        q(2, "A body starts from rest and accelerates uniformly at 2 m s⁻². How far does it travel in 5 s?",
          "s = ut + ½at² = 0 + ½(2)(25) = 25 m.",
          "1 mark for choosing the equation with u = 0; 1 mark for 25 m."),
        q(2, "Explain why a body can have zero velocity and non-zero acceleration at the same instant.",
          "At the highest point of an upward throw the velocity is momentarily zero, but gravity is still acting, so the acceleration is g downward. " +
          "Velocity and acceleration are independent quantities: one is the rate of change of position, the other the rate of change of velocity. " +
          "A zero value of the first says nothing about the second.",
          "1 mark for the example; 1 mark for the explanation of independence.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "A train starting from rest accelerates at 0.5 m s⁻² for 20 s, then travels at constant velocity for 40 s. Find the total distance travelled.",
          "Phase 1: s₁ = ½at² = ½(0.5)(400) = 100 m; v = at = 0.5 × 20 = 10 m s⁻¹. " +
          "Phase 2: s₂ = vt = 10 × 40 = 400 m. " +
          "Total = 500 m.",
          "1 mark for phase 1; 1 mark for the velocity at the end of phase 1; 1 mark for the total."),
        q(3, "A ball thrown vertically upward returns to the thrower's hand after 6.0 s. Find the initial speed and the maximum height.",
          "Total flight 6.0 s means 3.0 s to the top. Using v = u − gt with v = 0: u = 9.8 × 3.0 = 29.4 m s⁻¹. " +
          "Maximum height H = u²/2g = (29.4)²/19.6 = 44.1 m.",
          "1 mark for the time to the top; 1 mark for u; 1 mark for H."),
        q(3, "The velocity of a particle varies with time as v = 4 + 6t (SI units). Find its displacement in the first 3 s, given x = 0 at t = 0.",
          "x = ∫v dt = ∫(4 + 6t)dt = 4t + 3t² + C. With x = 0 at t = 0, C = 0. " +
          "At t = 3: x = 12 + 27 = 39 m.",
          "1 mark for integrating; 1 mark for applying the initial condition; 1 mark for 39 m."),
        q(3, "A car decelerates uniformly from 25 m s⁻¹ to 5 m s⁻¹ while covering 120 m. Find the deceleration and the time taken.",
          "v² = u² + 2as: 25 = 625 + 240a, so a = (25 − 625)/240 = −2.5 m s⁻². The deceleration is 2.5 m s⁻². " +
          "v = u + at: 5 = 25 − 2.5t, so t = 8.0 s.",
          "1 mark for a; 1 mark for its interpretation as deceleration; 1 mark for t."),
        q(3, "Draw and explain the velocity–time graph of a body thrown vertically upward, taking upward as positive.",
          "The graph is a straight line with slope −9.8 m s⁻², starting at +u on the velocity axis, crossing the time axis at t = u/g, and reaching −u at t = 2u/g. " +
          "The crossing point is the highest point of the flight, where velocity changes sign. " +
          "The area above the axis (upward displacement) equals the area below (downward displacement), so the net displacement on return is zero.",
          "1 mark for the straight line with correct slope; 1 mark for the zero crossing at the highest point; 1 mark for the equal areas."),
        q(3, "A particle moves along a straight line such that its position is x = 3t² − 2t + 1. Find its velocity and acceleration at t = 2 s.",
          "v = dx/dt = 6t − 2; at t = 2, v = 10 m s⁻¹. " +
          "a = dv/dt = 6 m s⁻², constant at all times, so a = 6 m s⁻² at t = 2.",
          "1 mark for v; 1 mark for a; 1 mark for noting the acceleration is constant.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "A body starts from rest and moves with uniform acceleration. If it covers 40 m in the first 4 s, find its acceleration and the distance covered in the next 4 s.",
          "Using s = ut + ½at² with u = 0: 40 = ½a(16) = 8a, so a = 5 m s⁻². " +
          "Distance in 8 s: s₈ = ½(5)(64) = 160 m. " +
          "Distance in the next 4 s = 160 − 40 = 120 m. " +
          "Alternative check using the nth-second sum: distances in successive 4-s intervals grow as odd multiples of the first, so 40, 120, 200… — ratio 1 : 3, consistent with the result.",
          "2 marks for a; 2 marks for the distance in 8 s and the difference; 1 mark for the consistency check."),
        q(5, "The brakes of a car produce a deceleration of 6 m s⁻². The driver's reaction time before applying the brakes is 0.5 s. If the car is travelling at 20 m s⁻¹, find the total stopping distance.",
          "During the reaction time the car travels at constant speed: s₁ = 20 × 0.5 = 10 m. " +
          "During braking: v² = u² + 2as with v = 0 gives 0 = 400 + 2(−6)s₂, so s₂ = 400/12 = 33.3 m. " +
          "Total stopping distance = 10 + 33.3 = 43.3 m.",
          "2 marks for the reaction distance; 2 marks for the braking distance; 1 mark for the total with a comment that reaction time adds distance at full speed."),
        q(5, "A stone is dropped from a balloon rising at 5 m s⁻¹ when the balloon is 60 m above the ground. Find the time for the stone to reach the ground.",
          "Take upward positive. The stone's initial velocity is the balloon's: u = +5 m s⁻¹. It lands at s = −60 m, with a = −9.8 m s⁻². " +
          "−60 = 5t − 4.9t² ⟹ 4.9t² − 5t − 60 = 0. " +
          "t = [5 ± √(25 + 1176)]/9.8 = [5 ± 34.66]/9.8. Taking the positive root: t = 39.66/9.8 = 4.05 s. " +
          "The stone first rises a little (0.51 s to its peak, rising 1.28 m) before falling.",
          "1 mark for u = +5 and the sign convention; 2 marks for the quadratic; 1 mark for the root; 1 mark for noting the initial upward phase."),
        q(5, "Draw the position–time and velocity–time graphs for a ball dropped from a height h and bouncing once elastically from the floor. Explain the shape of each.",
          "Position–time: a downward-opening parabola from x = h to x = 0, then an upward-opening parabola back to x = h; the two halves meet at x = 0 at the bounce instant. " +
          "The slope is negative and increasingly steep before the bounce, and positive and decreasingly steep after it. " +
          "Velocity–time: a straight line from 0 to −v (slope −g), then an instantaneous jump from −v to +v at the bounce, then a straight line from +v to 0 with the same slope −g. " +
          "The velocity changes sign abruptly at the bounce because the floor reverses the direction in a very short time; the acceleration remains −g throughout. " +
          "The time to fall equals the time to rise back, because the speed is the same at corresponding heights.",
          "2 marks for the position graph with explanation; 3 marks for the velocity graph, the discontinuity and the constant slope."),
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "Define instantaneous velocity and derive v = u + at and s = ut + ½at² from the definitions of velocity and acceleration, assuming constant acceleration.",
          "Instantaneous velocity is the limit of average velocity as the time interval shrinks to zero: v = lim Δx/Δt = dx/dt. " +
          "Acceleration a = dv/dt. With a constant, dv = a dt. Integrating from t = 0 (velocity u) to t (velocity v): ∫dv = a∫dt gives v − u = at, hence v = u + at. " +
          "Now v = dx/dt = u + at, so dx = (u + at)dt. Integrating from t = 0 (x = 0) to t (x = s): s = ut + ½at². " +
          "Each step uses one definition and one integration; the constants are fixed by the initial conditions, which is what makes the result a prediction rather than a family of curves.",
          "2 marks for the derivative definitions; 2 marks for the first integration; 2 marks for the second with the initial conditions stated."),
        q(6, "The velocity–time graph of a body is a straight line passing through the origin with a slope of 4 m s⁻², valid from t = 0 to t = 5 s, after which the velocity remains constant at 20 m s⁻¹ for 10 s. Find (a) the acceleration in each phase, (b) the total displacement, (c) the average velocity over the whole 15 s.",
          "(a) Phase 1: slope of a straight v–t line = acceleration = 4 m s⁻². Phase 2: horizontal line, so a = 0. " +
          "(b) Area under phase 1 = ½ × 5 × 20 = 50 m. Area under phase 2 = 20 × 10 = 200 m. Total = 250 m. " +
          "(c) Average velocity = total displacement / total time = 250/15 = 16.7 m s⁻¹. " +
          "Note this is not the mean of the initial and final velocities (which would be 10 m s⁻¹), because the motion is not uniformly accelerated throughout.",
          "2 marks for the accelerations; 3 marks for the two areas and the total; 1 mark for the average velocity with the caution about the mean."),
        q(6, "Two cars A and B are on a straight road. Car A starts from rest at t = 0 with acceleration 2 m s⁻². Car B, 100 m ahead, is moving at a constant 15 m s⁻¹ in the same direction. Find when and where A catches B.",
          "Positions, taking A's start as origin: x_A = ½(2)t² = t² and x_B = 100 + 15t. " +
          "Catching means x_A = x_B: t² = 100 + 15t, so t² − 15t − 100 = 0. " +
          "t = [15 ± √(225 + 400)]/2 = [15 ± 25]/2. The positive root is t = 20 s. " +
          "Position: x = t² = 400 m from A's start, i.e. 300 m beyond B's initial position. " +
          "Check the speeds: A's speed at t = 20 s is 40 m s⁻¹, well above B's 15 m s⁻¹, which is why it overtakes decisively rather than just drawing level.",
          "2 marks for the two position expressions; 2 marks for the quadratic and root; 1 mark for the meeting point; 1 mark for the check.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Distinguish between distance and displacement, and between speed and velocity, with one example of each distinction. " +
          "(b) A particle moves along a straight line such that it travels 10 m east, then 6 m west, then 4 m east, each leg taking 2 s. Find the total distance, total displacement, average speed, average velocity, and the magnitude of the average velocity. " +
          "(c) Explain why the magnitude of the average velocity is not, in general, the average speed.",
          "(a) Distance is the total path length (scalar); displacement is the change in position (vector). Walking 3 m east then 3 m west gives distance 6 m and displacement 0. " +
          "Speed is distance ÷ time (scalar); velocity is displacement ÷ time (vector). A car going round a roundabout at constant speed has changing velocity, because its direction changes. " +
          "(b) Total distance = 10 + 6 + 4 = 20 m. Total time = 6 s. " +
          "Displacement = 10 − 6 + 4 = +8 m east. " +
          "Average speed = 20/6 = 3.33 m s⁻¹. Average velocity = 8/6 = 1.33 m s⁻¹ east. " +
          "Magnitude of average velocity = 1.33 m s⁻¹. " +
          "(c) They would be equal only if every leg of the journey were in the same direction, so that path length equals displacement. " +
          "Whenever any part of the motion is opposite to the net direction, the path length exceeds the displacement magnitude and average speed exceeds the magnitude of average velocity. " +
          "The two are equal precisely when the body never reverses.",
          "(a) 4 marks: 2 for distance/displacement, 2 for speed/velocity with examples. (b) 6 marks: 1 for distance, 1 for time, 1 for displacement, 1 for average speed, 1 for average velocity, 1 for its magnitude. (c) 2 marks."),
        q(12, "(a) State the three equations of uniformly accelerated motion and state clearly the condition under which each is valid. " +
          "(b) A body is thrown vertically upward from the top of a 25 m tower with a speed of 15 m s⁻¹. Find the maximum height above the ground, the total time to reach the ground, and the speed with which it strikes the ground. " +
          "(c) Sketch the velocity–time graph for the whole motion and use it to verify your total time.",
          "(a) v = u + at (no displacement); s = ut + ½at² (no final velocity); v² = u² + 2as (no time). All three require constant acceleration and one-dimensional motion. " +
          "(b) Take upward positive from the ground. The tower top is at y = 25 m, so u = +15 m s⁻¹, a = −9.8 m s⁻². " +
          "Maximum height above the tower: v² = u² + 2as with v = 0 gives 0 = 225 − 19.6s, so s = 11.48 m. Height above ground = 25 + 11.48 = 36.5 m. " +
          "Time to the ground: relative to the tower top, displacement = −25 m. −25 = 15t − 4.9t² ⟹ 4.9t² − 15t − 25 = 0. " +
          "t = [15 ± √(225 + 490)]/9.8 = [15 ± 26.74]/9.8 ⟹ t = 4.26 s. " +
          "Speed at the ground: v² = u² + 2as with s = −25: v² = 225 + 2(−9.8)(−25) = 225 + 490 = 715, so v = 26.7 m s⁻¹ downward. " +
          "(c) The graph rises from +15 to 0 with slope −9.8 (taking 1.53 s to reach the peak), then falls linearly to −26.7. " +
          "The total area under the graph — positive area above the axis minus negative area below — equals −25 m, the net displacement from the tower top. " +
          "The time axis crossing occurs at the highest point, consistent with part (b).",
          "(a) 3 marks. (b) 6 marks: 1 for the height above the tower, 1 for the total height, 2 for the quadratic, 1 for the time, 1 for the impact speed. (c) 3 marks for the graph and the area verification.")
      ])
    ]
  },

  {
    level: "Easy to moderate",
    time: "2 hours",
    instructions:
      "All questions are compulsory. Show the equation used before substituting. Take g = 9.8 m s⁻². " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "What is a frame of reference?", "A coordinate system together with a clock, relative to which positions and velocities are measured.", "1 mark."),
        q(1, "Name the physical quantity obtained by the area under an acceleration–time graph.", "Change in velocity, Δv.", "1 mark."),
        q(1, "A body moves with velocity −8 m s⁻¹. What does the negative sign indicate?", "Motion in the negative direction of the chosen axis.", "1 mark."),
        q(1, "Is average speed a scalar or a vector?", "A scalar.", "1 mark."),
        q(1, "Write the expression for the distance covered in the nth second of uniformly accelerated motion.", "s_n = u + a(n − ½).", "1 mark."),
        q(1, "What is the shape of a position–time graph for uniformly accelerated motion?", "A parabola.", "1 mark."),
        q(1, "A body's velocity is constant. What is the slope of its position–time graph?", "A constant, non-zero value equal to the velocity.", "1 mark."),
        q(1, "Define retardation.", "Acceleration directed opposite to the velocity, reducing the speed; its magnitude is quoted positive.", "1 mark."),
        q(1, "Can a body have a non-zero velocity and zero acceleration?", "Yes — uniform motion. It moves at constant velocity with a = 0.", "1 mark."),
        q(1, "What does a horizontal line on a velocity–time graph mean?", "Zero acceleration: the body moves with constant velocity.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "A particle's position is x = 5t². Find its velocity at t = 3 s.",
          "v = dx/dt = 10t. At t = 3, v = 30 m s⁻¹.",
          "1 mark for differentiating; 1 mark for the value with unit."),
        q(2, "Why can the equations of uniformly accelerated motion not be used for a body falling through a long distance in air?",
          "Over a long fall, air resistance grows with speed until it balances the weight, so the acceleration decreases and eventually becomes zero at terminal velocity. " +
          "The acceleration is therefore not constant, and the constant-acceleration equations are invalid.",
          "1 mark for air resistance growing with speed; 1 mark for the conclusion that a is not constant."),
        q(2, "A body covers the first half of a journey at 20 m s⁻¹ and the second half of the distance at 30 m s⁻¹. Find its average speed.",
          "For equal distances, average speed = 2v₁v₂/(v₁ + v₂) = 2(20)(30)/50 = 24 m s⁻¹.",
          "1 mark for the harmonic-mean form; 1 mark for 24 m s⁻¹."),
        q(2, "The velocity–time graph of a body is a straight line from (0, 6) to (4, 0). Find the acceleration and the displacement in these 4 s.",
          "a = (0 − 6)/4 = −1.5 m s⁻². Displacement = area of the triangle = ½ × 4 × 6 = 12 m.",
          "1 mark for the acceleration with sign; 1 mark for 12 m."),
        q(2, "State what is meant by uniform motion and give one example.",
          "Uniform motion means motion along a straight line with constant velocity — constant speed in a constant direction — so the acceleration is zero. " +
          "Example: a train moving at a steady 80 km h⁻¹ on a long straight track.",
          "1 mark for the definition including constant direction; 1 mark for a valid example.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "A car accelerates uniformly from rest to 20 m s⁻¹ in 8 s. Find its acceleration and the distance travelled.",
          "a = (v − u)/t = 20/8 = 2.5 m s⁻². " +
          "s = ut + ½at² = 0 + ½(2.5)(64) = 80 m.",
          "1 mark for a; 2 marks for the distance, or 1 for the method and 1 for the value."),
        q(3, "An object is thrown vertically downward from a 20 m height at 5 m s⁻¹. Find the time to reach the ground.",
          "Take downward positive: u = 5, a = 9.8, s = 20. " +
          "20 = 5t + 4.9t² ⟹ 4.9t² + 5t − 20 = 0. " +
          "t = [−5 ± √(25 + 392)]/9.8 = [−5 ± 20.42]/9.8 = 1.57 s.",
          "1 mark for the correct equation and signs; 1 mark for solving; 1 mark for the positive root with unit."),
        q(3, "The position of a particle is given by x = 4t − t² for 0 ≤ t ≤ 4 s. Find its velocity and acceleration, and state when it is at rest.",
          "v = 4 − 2t; a = −2 m s⁻². " +
          "It is at rest when 4 − 2t = 0, i.e. t = 2 s. " +
          "At that instant the particle is at its maximum position x = 8 − 4 = 4 m.",
          "1 mark for v; 1 mark for a; 1 mark for t = 2 s (position not required but accepted)."),
        q(3, "A bus travels the first 30 km of a journey at 30 km h⁻¹ and the next 60 km at 60 km h⁻¹. Find its average speed.",
          "t₁ = 30/30 = 1 h; t₂ = 60/60 = 1 h. Total time = 2 h, total distance = 90 km. " +
          "Average speed = 90/2 = 45 km h⁻¹.",
          "1 mark for the two times; 1 mark for the total distance; 1 mark for 45 km h⁻¹."),
        q(3, "Explain how you can tell from a position–time graph whether a body is at rest, moving at constant velocity, or accelerating.",
          "A horizontal segment means position is not changing, so the body is at rest. " +
          "A straight line with non-zero slope means the position changes at a constant rate, so the velocity is constant and the acceleration is zero. " +
          "A curved line means the slope is changing, so the velocity is changing and the body is accelerating; the sign of the curvature gives the sign of the acceleration.",
          "1 mark for each of the three cases."),
        q(3, "A body moving with uniform acceleration covers 12 m in the 3rd second and 20 m in the 5th second. Find its acceleration.",
          "s₃ = u + 5a/2 = 12 and s₅ = u + 9a/2 = 20. " +
          "Subtracting: (9a/2 − 5a/2) = 2a = 8, so a = 4 m s⁻². " +
          "Then u = 12 − 10 = 2 m s⁻¹.",
          "1 mark for the two nth-second equations; 1 mark for the subtraction; 1 mark for a = 4 m s⁻².")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "A body moves along a straight line with velocity v = 3t² − 12t + 9. Find (a) the total distance it travels between t = 0 and t = 4 s, and (b) its acceleration at t = 1 s.",
          "v = 3(t² − 4t + 3) = 3(t − 1)(t − 3). So v = 0 at t = 1 and t = 3. " +
          "Position: x = t³ − 6t² + 9t (taking x = 0 at t = 0). " +
          "x(0) = 0, x(1) = 1 − 6 + 9 = 4, x(3) = 27 − 54 + 27 = 0, x(4) = 64 − 96 + 36 = 4. " +
          "Distance = |4 − 0| + |0 − 4| + |4 − 0| = 4 + 4 + 4 = 12 m. " +
          "Displacement = x(4) − x(0) = 4 m. " +
          "(b) a = dv/dt = 6t − 12; at t = 1, a = −6 m s⁻².",
          "2 marks for finding the turning points; 2 marks for the distance with the three segments; 1 mark for the acceleration."),
        q(5, "A police jeep starts from rest and accelerates at 3 m s⁻² in pursuit of a thief's car which passes the jeep at 20 m s⁻¹ and travels at constant speed. How long does the jeep take to catch the car, and at what speed?",
          "Positions: x_thief = 20t, x_jeep = ½(3)t² = 1.5t². " +
          "1.5t² = 20t ⟹ t(1.5t − 20) = 0 ⟹ t = 13.3 s. " +
          "Distance at capture = 20 × 13.3 = 267 m. " +
          "Jeep's speed = at = 3 × 13.3 = 40 m s⁻¹.",
          "2 marks for the position equations; 2 marks for the time and distance; 1 mark for the speed."),
        q(5, "Two stones are thrown simultaneously, one vertically upward at 30 m s⁻¹ and the other vertically downward from a height of 30 m at 10 m s⁻¹. Find when and where they meet.",
          "Take upward positive, origin at ground. Stone 1: y = 30t − 4.9t². " +
          "Stone 2 starts at 30 m and moves downward at 10 m s⁻¹: y = 30 − 10t − 4.9t². " +
          "Setting equal: 30t − 4.9t² = 30 − 10t − 4.9t², so 30t = 30 − 10t ⟹ 40t = 30 ⟹ t = 0.75 s. " +
          "Height: y = 30(0.75) − 4.9(0.5625) = 22.5 − 2.76 = 19.74 m. " +
          "The quadratic terms cancel because both experience the same acceleration.",
          "2 marks for the two position equations; 2 marks for the time; 1 mark for the height and the observation about the cancelling terms."),
        q(5, "A truck moving at 15 m s⁻¹ applies brakes producing a deceleration that brings it to rest in 60 m. A pedestrian 45 m ahead begins crossing as the brakes are applied. Does the truck stop before reaching the pedestrian? Find the deceleration.",
          "v² = u² + 2as: 0 = 225 + 120a ⟹ a = −1.875 m s⁻². " +
          "Stopping distance = 60 m, which is greater than 45 m, so the truck does not stop in time. " +
          "The truck reaches the pedestrian's position with v² = 225 + 2(−1.875)(45) = 225 − 168.75 = 56.25, so v = 7.5 m s⁻¹. " +
          "The truck is still moving at 7.5 m s⁻¹ at the crossing point, which is the point worth reporting: the answer is not merely 'no' but 'no, and by how much'.",
          "2 marks for the deceleration; 2 marks for the comparison of stopping distance; 1 mark for computing the residual speed."),
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "A body starts from rest and moves with uniform acceleration a. Show that the distances covered in successive equal time intervals are in the ratio 1 : 3 : 5 : 7, and state the significance of this result.",
          "Distance in the first interval of duration T: s₁ = ½aT². " +
          "Distance in the first two intervals: s(0→2T) = ½a(2T)² = 2aT². So the distance in the second interval alone is 2aT² − ½aT² = 1.5aT². " +
          "In the third: ½a(3T)² − 2aT² = 4.5aT² − 2aT² = 2.5aT². " +
          "In the fourth: ½a(4T)² − 4.5aT² = 8aT² − 4.5aT² = 3.5aT². " +
          "The ratio is 0.5 : 1.5 : 2.5 : 3.5 = 1 : 3 : 5 : 7. " +
          "Significance: the distances form an arithmetic progression with common difference aT², which is the discrete version of the fact that velocity increases linearly — the average speed in each interval grows by aT. " +
          "Galileo's inclined-plane experiments exploited exactly this arithmetic progression to establish that acceleration is uniform.",
          "2 marks for the first two intervals; 2 marks for the third and fourth; 2 marks for the ratio and its interpretation."),
        q(6, "The velocity–time graph of a particle moving in a straight line is given by: v = 8 m s⁻¹ for 0–2 s, then v decreases linearly to 0 at 6 s, then v becomes −4 m s⁻¹ at 8 s. Find the displacement, the distance, and the average velocity over the 8 s.",
          "Segment 1 (0–2 s): rectangle, area = 8 × 2 = 16 m. " +
          "Segment 2 (2–6 s): triangle, area = ½ × 4 × 8 = 16 m. " +
          "Segment 3 (6–8 s): triangle below the axis, area = ½ × 2 × 4 = 4 m, negative. " +
          "Displacement = 16 + 16 − 4 = 28 m. " +
          "Distance = 16 + 16 + 4 = 36 m. " +
          "Average velocity = 28/8 = 3.5 m s⁻¹. " +
          "Average speed = 36/8 = 4.5 m s⁻¹. The two differ because the particle reverses direction at t = 6 s.",
          "2 marks for the three areas; 2 marks for displacement and distance; 2 marks for the two averages with the explanation of why they differ."),
        q(6, "A stone falls from rest and in the last second of its fall covers half the total height. Find the height from which it fell.",
          "Let the total time be T and the height h. h = ½gT². " +
          "Height covered in the first (T − 1) seconds: h₁ = ½g(T − 1)². " +
          "The last second covers h − h₁ = h/2. " +
          "So ½gT² − ½g(T − 1)² = ½ · ½gT². " +
          "Expanding: ½g[T² − (T² − 2T + 1)] = ½g(2T − 1) = ¼gT². " +
          "Dividing by g: ½(2T − 1) = ¼T² ⟹ 2T − 1 = ½T² ⟹ T² − 4T + 2 = 0. " +
          "T = [4 ± √(16 − 8)]/2 = [4 ± 2.828]/2 = 3.414 s (rejecting 0.586 s, which would not allow a last second). " +
          "h = ½(9.8)(3.414)² = 57.1 m.",
          "2 marks for writing h and h₁; 2 marks for forming the quadratic; 1 mark for choosing the correct root; 1 mark for the height.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Explain, with sketches, how the slope and the area of a velocity–time graph give acceleration and displacement. " +
          "(b) A body's velocity–time graph consists of a straight line from (0, 0) to (3, 12), a horizontal line from (3, 12) to (7, 12), and a straight line from (7, 12) to (9, 0). Construct the position–time graph for the motion and find the total displacement. " +
          "(c) Find the average acceleration over the whole 9 s.",
          "(a) The slope Δv/Δt is the definition of acceleration, so a straight line with slope m means constant acceleration m. " +
          "The area under the curve is the sum of v Δt, which is the sum of small displacements; in the limit it is ∫v dt = Δx. " +
          "Areas below the time axis contribute negatively, because the displacement there is in the negative direction. " +
          "(b) Accelerating phase (0–3 s): a = 12/3 = 4 m s⁻²; area = ½ × 3 × 12 = 18 m. " +
          "Constant phase (3–7 s): area = 12 × 4 = 48 m. Decelerating phase (7–9 s): a = −6 m s⁻²; area = ½ × 2 × 12 = 12 m. " +
          "Total displacement = 18 + 48 + 12 = 78 m. " +
          "The position–time graph rises as a parabola opening upward for 0–3 s (reaching 18 m), continues as a straight line for 3–7 s (to 66 m), then curves as a downward-opening parabola to 78 m at t = 9 s. " +
          "The slope at t = 0 is zero (u = 0) and the slope at t = 9 is zero (v = 0), so the curve starts and ends flat. " +
          "(c) Average acceleration = (final velocity − initial velocity)/total time = (0 − 0)/9 = 0. " +
          "This is not a contradiction: the body accelerated then decelerated by equal amounts in velocity, so the net change in velocity is zero.",
          "(a) 4 marks. (b) 6 marks: 2 for the areas, 1 for each phase's acceleration, 1 for the total, 1 for the graph description. (c) 2 marks with the explanation.")
        ,
        q(12, "(a) Define uniform acceleration and explain why the equations of motion require it. " +
          "(b) A car accelerates uniformly from rest, reaching 20 m s⁻¹ after travelling 100 m. It then travels at this speed for 15 s and finally decelerates uniformly to rest in 5 s. Find the total distance and the total time. " +
          "(c) Sketch the velocity–time graph and use it to check the total distance.",
          "(a) Uniform acceleration means the velocity changes at a constant rate, so a = dv/dt is constant. " +
          "The derivations integrate a with respect to time; if a varied, the integral would depend on how it varied and no single closed-form equation in u, v, a, s and t would exist. " +
          "That is why the chapter restricts these equations to constant acceleration and handles everything else with graphs or calculus. " +
          "(b) Phase 1: v² = u² + 2as gives 400 = 0 + 200a, so a = 2 m s⁻². Time: v = u + at gives 20 = 2t, so t₁ = 10 s. Distance s₁ = 100 m. " +
          "Phase 2: s₂ = 20 × 15 = 300 m; t₂ = 15 s. " +
          "Phase 3: decelerating from 20 to 0 in 5 s, a = −4 m s⁻²; s₃ = ½(20 + 0)(5) = 50 m; t₃ = 5 s. " +
          "Total distance = 100 + 300 + 50 = 450 m. Total time = 10 + 15 + 5 = 30 s. " +
          "(c) The graph rises linearly to 20 at t = 10, stays flat to t = 25, then falls linearly to 0 at t = 30. " +
          "Areas: ½ × 10 × 20 = 100; 20 × 15 = 300; ½ × 5 × 20 = 50. Total 450 m — matching the calculation.",
          "(a) 3 marks. (b) 6 marks: 2 for phase 1 including the time, 2 for phase 2, 2 for phase 3 and the totals. (c) 3 marks for the graph and the area check.")
      ])
    ]
  },

  {
    level: "Moderate",
    time: "2 hours",
    instructions:
      "All questions are compulsory. State your sign convention and the equation used. Take g = 9.8 m s⁻². " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Why is a frame of reference necessary to describe motion?", "Because motion is relative: positions and velocities are only defined with respect to a chosen coordinate system and clock.", "1 mark."),
        q(1, "Give the dimensional formula of acceleration.", "[L T⁻²].", "1 mark."),
        q(1, "A particle moves with constant speed in a straight line. Is its acceleration zero?", "Yes, because the direction is also constant, so the velocity is constant.", "1 mark."),
        q(1, "What is the displacement of a body that moves 5 m north then 5 m south?", "Zero.", "1 mark."),
        q(1, "State the physical meaning of the constant of integration in v = ∫a dt.", "It is the initial velocity u, fixed by the condition at t = 0.", "1 mark."),
        q(1, "Can the speed of a body increase while its acceleration is negative?", "No. If acceleration opposes velocity the speed decreases; if it acts with the velocity the speed increases.", "1 mark."),
        q(1, "What is the acceleration of a body moving with uniform velocity?", "Zero.", "1 mark."),
        q(1, "Write the relation between acceleration and position using calculus.", "a = dv/dt = d²x/dt².", "1 mark."),
        q(1, "What is the total distance travelled by a body that returns to its starting point after moving along a closed path?", "The length of the closed path — positive and non-zero, even though the displacement is zero.", "1 mark."),
        q(1, "Is the average velocity over a closed path zero?", "Yes, since the displacement is zero.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "A body's velocity changes from 12 m s⁻¹ east to 4 m s⁻¹ west in 4 s. Find its average acceleration, taking east as positive.",
          "Δv = v − u = (−4) − (+12) = −16 m s⁻¹. a = Δv/Δt = −16/4 = −4 m s⁻². " +
          "The acceleration is 4 m s⁻² westward.",
          "1 mark for the signed change in velocity; 1 mark for the acceleration with direction."),
        q(2, "Explain why the average velocity of a body over an interval is not necessarily the mean of its initial and final velocities.",
          "The mean of initial and final velocities equals the average velocity only when the acceleration is constant, because then v varies linearly with time and the area under the v–t graph is that of a trapezium. " +
          "If the acceleration varies, the v–t graph is curved and the true average is the area divided by the time, which generally differs from the trapezium estimate.",
          "1 mark for stating the constant-acceleration condition; 1 mark for the graph/area explanation."),
        q(2, "A particle moves with a = 4 m s⁻² from rest. Find its velocity and displacement after 6 s.",
          "v = at = 24 m s⁻¹. s = ½at² = ½(4)(36) = 72 m.",
          "1 mark for v; 1 mark for s."),
        q(2, "Distinguish between uniform and non-uniform acceleration, giving one example of each.",
          "Uniform acceleration means the rate of change of velocity is constant, e.g. a body in free fall near the Earth's surface (neglecting air resistance). " +
          "Non-uniform acceleration means the rate of change of velocity varies with time, e.g. a car accelerating from rest — its acceleration falls as the speed rises because the engine delivers roughly constant power.",
          "1 mark for each definition with example."),
        q(2, "The velocity of a particle is v = 6 − 2t. Find the distance travelled before it comes to rest.",
          "It comes to rest when 6 − 2t = 0, i.e. t = 3 s. " +
          "x = ∫v dt = 6t − t², so distance = 18 − 9 = 9 m.",
          "1 mark for t = 3 s; 1 mark for 9 m.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "A stone is thrown vertically upward and reaches a maximum height of 45 m. Find the initial speed and the total time of flight.",
          "H = u²/2g ⟹ u = √(2gH) = √(2 × 9.8 × 45) = √882 = 29.7 m s⁻¹. " +
          "Time to the top = u/g = 29.7/9.8 = 3.03 s; total flight = 6.06 s.",
          "1 mark for u; 1 mark for the time to the top; 1 mark for the total."),
        q(3, "A body moving with uniform acceleration covers 20 m in the 2nd second and 30 m in the 4th second. Find the acceleration and the initial velocity.",
          "s₂ = u + 3a/2 = 20; s₄ = u + 7a/2 = 30. " +
          "Subtracting: 2a = 10, so a = 5 m s⁻². Then u = 20 − 7.5 = 12.5 m s⁻¹.",
          "1 mark for the equations; 1 mark for a; 1 mark for u."),
        q(3, "The position of a particle is x = t³ − 6t² + 9t. Find the time intervals during which the particle moves in the positive direction.",
          "v = 3t² − 12t + 9 = 3(t − 1)(t − 3). " +
          "v > 0 for t < 1 and t > 3; v < 0 for 1 < t < 3. " +
          "So the particle moves in the positive direction during 0 ≤ t < 1 and t > 3.",
          "1 mark for v; 1 mark for the sign analysis; 1 mark for the intervals."),
        q(3, "A ball is dropped from a height and rebounds to 64% of its original height. Find the ratio of the rebound speed to the impact speed.",
          "v² = 2gh ⟹ v ∝ √h. Ratio = √0.64 = 0.8. " +
          "So the rebound speed is 80% of the impact speed.",
          "1 mark for v ∝ √h; 1 mark for the ratio; 1 mark for the interpretation."),
        q(3, "A car and a lorry start from the same point. The car starts 2 s later but accelerates at 4 m s⁻² while the lorry accelerates at 1.5 m s⁻². Find when the car overtakes the lorry.",
          "Taking t = 0 when the car starts: car x = ½(4)t² = 2t²; lorry has been moving 2 s longer, so x = ½(1.5)(t + 2)² = 0.75(t + 2)². " +
          "Set 2t² = 0.75(t + 2)²: 2t² = 0.75t² + 3t + 3 ⟹ 1.25t² − 3t − 3 = 0. " +
          "t = [3 ± √(9 + 15)]/2.5 = [3 ± 4.899]/2.5 = 3.16 s after the car starts.",
          "1 mark for the two position equations with the time offset; 2 marks for the quadratic and root."),
        q(3, "Draw the position–time graph for a body thrown vertically upward and explain the meaning of its slope at three points.",
          "The graph is a downward-opening parabola starting at the launch height, rising to a peak, and returning. " +
          "At the start the slope is large and positive — the initial upward velocity. " +
          "At the peak the slope is zero — the velocity is instantaneously zero. " +
          "On the way down the slope is negative and becoming more negative — the body moves downward and speeds up.",
          "1 mark for the shape; 2 marks for the three slope interpretations.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "A body is projected vertically upward with speed u. Show that it passes a height h at times t = (u ± √(u² − 2gh))/g, and explain the physical meaning of the two roots.",
          "From s = ut − ½gt² with s = h: ½gt² − ut + h = 0. " +
          "Solving: t = [u ± √(u² − 2gh)]/g. " +
          "The smaller root is the time on the way up, the larger is the time on the way down. " +
          "The two roots coincide when u² = 2gh, i.e. h = u²/2g, the maximum height — the body is there only once, instantaneously. " +
          "If u² < 2gh the roots are imaginary, meaning the body never reaches that height.",
          "2 marks for forming the quadratic; 2 marks for the roots and their interpretation; 1 mark for the discriminant discussion."),
        q(5, "A ball is dropped from a 20 m building. Simultaneously, a second ball is thrown upward from the ground at 20 m s⁻¹. Find when they meet and the height at which they meet. Do they have equal speeds at that moment?",
          "y₁ = 20 − 4.9t²; y₂ = 20t − 4.9t². Setting equal: 20 = 20t, so t = 1.0 s. " +
          "Height = 20(1) − 4.9 = 15.1 m. " +
          "Speeds: v₁ = −9.8 m s⁻¹ (downward); v₂ = 20 − 9.8 = 10.2 m s⁻¹ (upward). " +
          "The speeds are not equal — 9.8 versus 10.2 m s⁻¹ — although the velocities differ in direction as well as magnitude.",
          "2 marks for the two position equations; 2 marks for the meeting time and height; 1 mark for the speed comparison."),
        q(5, "The velocity–time graph of a body is a curve such that v = 2t² for 0 ≤ t ≤ 4 s. Find the displacement in this interval and the acceleration at t = 2 s.",
          "x = ∫₀⁴ 2t² dt = [2t³/3]₀⁴ = 128/3 = 42.7 m. " +
          "a = dv/dt = 4t; at t = 2, a = 8 m s⁻². " +
          "Note that the constant-acceleration equations cannot be used here, because a varies with time — using s = ut + ½at² with any single a would give a wrong answer.",
          "2 marks for the integral; 2 marks for the value; 1 mark for the acceleration and the warning about the equations."),
        q(5, "A train leaves a station and accelerates at 2 m s⁻² until it reaches 30 m s⁻¹, then moves uniformly for 60 s, then decelerates uniformly at 3 m s⁻² until it stops. Find the total journey time and distance.",
          "Phase 1: t₁ = 30/2 = 15 s; s₁ = ½(2)(225) = 225 m. " +
          "Phase 2: s₂ = 30 × 60 = 1800 m; t₂ = 60 s. " +
          "Phase 3: t₃ = 30/3 = 10 s; s₃ = ½(30)(10) = 150 m. " +
          "Total time = 15 + 60 + 10 = 85 s. Total distance = 225 + 1800 + 150 = 2175 m.",
          "2 marks for phase 1; 1 mark for phase 2; 1 mark for phase 3; 1 mark for the totals.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "Derive v² = u² + 2as from the definition of acceleration by eliminating time, and also derive it from a velocity–time graph.",
          "By calculus: a = dv/dt. Write dt = dx/v, so a = v dv/dx. Then a dx = v dv. " +
          "Integrating from x = 0, v = u to x = s, v = v: as = ½(v² − u²), giving v² = u² + 2as. " +
          "By graph: the area under the v–t line is the area of the trapezium, s = ½(u + v)t. " +
          "From v = u + at, t = (v − u)/a. Substituting: s = ½(u + v)(v − u)/a = (v² − u²)/2a. " +
          "Rearranging gives v² = u² + 2as. " +
          "Both derivations use only the constancy of a; neither is valid for varying acceleration.",
          "3 marks for the calculus derivation; 3 marks for the graphical one."),
        q(6, "A body moves along the x-axis with velocity v = t² − 4t + 3 for 0 ≤ t ≤ 5 s. Find (a) when it is at rest, (b) its acceleration at each such time, (c) the total distance travelled, and (d) its average velocity.",
          "v = (t − 1)(t − 3), so it is at rest at t = 1 s and t = 3 s. " +
          "a = 2t − 4: at t = 1, a = −2 m s⁻²; at t = 3, a = +2 m s⁻². " +
          "x = ∫v dt = t³/3 − 2t² + 3t. " +
          "x(0) = 0; x(1) = 1/3 − 2 + 3 = 1.333 m; x(3) = 9 − 18 + 9 = 0; x(5) = 125/3 − 50 + 15 = 6.667 m. " +
          "Distance = 1.333 + 1.333 + 6.667 = 9.333 m. Displacement = 6.667 m. " +
          "Average velocity = 6.667/5 = 1.33 m s⁻¹.",
          "1 mark for the rest times; 1 mark for the accelerations; 2 marks for the position values; 1 mark for the distance; 1 mark for the average velocity."),
        q(6, "Explain, using graphs, the difference between the following four cases: (i) positive velocity and positive acceleration, (ii) positive velocity and negative acceleration, (iii) negative velocity and negative acceleration, (iv) negative velocity and positive acceleration. In each case state whether the body is speeding up or slowing down.",
          "(i) On a v–t graph the line lies above the axis with positive slope; the velocity grows more positive, so the body speeds up in the positive direction. " +
          "(ii) The line is above the axis but slopes downward; the velocity decreases toward zero, so the body slows down while still moving in the positive direction. " +
          "(iii) The line is below the axis and slopes downward (becoming more negative); the speed, which is the magnitude, increases — the body speeds up in the negative direction. " +
          "(iv) The line is below the axis but slopes upward toward zero; the speed decreases — the body slows down while still moving in the negative direction. " +
          "The rule that covers all four: if velocity and acceleration have the same sign the speed increases; if they have opposite signs the speed decreases. " +
          "This is why 'negative acceleration' alone is not a synonym for deceleration.",
          "1.5 marks per case for the graph description and the speed conclusion, 6 total.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Derive the three equations of uniformly accelerated motion graphically from a velocity–time graph. " +
          "(b) A body moving with uniform acceleration has velocity 6 m s⁻¹ at t = 2 s and 16 m s⁻¹ at t = 6 s. Find its acceleration, its velocity at t = 0, and the displacement between t = 0 and t = 6 s. " +
          "(c) Find the distance covered in the 5th second.",
          "(a) The v–t graph is a straight line from (0, u) to (t, v). " +
          "Slope: a = (v − u)/t ⟹ v = u + at. " +
          "Area as trapezium: s = ½(u + v)t. Substituting v = u + at: s = ½(u + u + at)t = ut + ½at². " +
          "Area again: s = ½(u + v)t with t = (v − u)/a gives s = (v² − u²)/2a, so v² = u² + 2as. " +
          "(b) a = (16 − 6)/(6 − 2) = 2.5 m s⁻². " +
          "u = v − at = 6 − 2.5(2) = 1 m s⁻¹. " +
          "Displacement in 6 s: s = ut + ½at² = 1(6) + ½(2.5)(36) = 6 + 45 = 51 m. " +
          "Check: s = ½(1 + 16)(6) = 51 m. " +
          "(c) s₅ = u + a(5 − ½) = 1 + 2.5(4.5) = 12.25 m.",
          "(a) 6 marks, 2 per equation with the graph reasoning. (b) 4 marks. (c) 2 marks."),
        q(12, "(a) Explain what a negative displacement, a negative velocity and a negative acceleration each mean, and state how they differ. " +
          "(b) A particle starts at x = +10 m and moves with velocity v = −2t + 6. Find its position and velocity at t = 0, 2, 3 and 5 s, and describe the motion. " +
          "(c) Find when the particle passes through the origin.",
          "(a) Negative displacement means the final position is on the negative side of the initial position — the body has moved in the negative direction overall. " +
          "Negative velocity means it is currently moving in the negative direction. " +
          "Negative acceleration means the velocity is changing in the negative direction, which speeds up a body already moving negatively and slows down a body moving positively. " +
          "They are independent: a body can have positive displacement from earlier motion while currently moving with negative velocity. " +
          "(b) x = 10 + ∫v dt = 10 + 3t − t². " +
          "t = 0: x = 10 m, v = +6 m s⁻¹. t = 2: x = 10 + 6 − 4 = 12 m, v = +2 m s⁻¹. " +
          "t = 3: x = 10 + 9 − 9 = 10 m, v = 0 — the turning point. " +
          "t = 5: x = 10 + 15 − 25 = 0, v = −4 m s⁻¹. " +
          "The particle moves in the positive direction, slowing, stops at t = 3 s at x = 10 m, then moves in the negative direction, accelerating, until it reaches the origin. " +
          "(c) Set x = 0: 10 + 3t − t² = 0 ⟹ t² − 3t − 10 = 0 ⟹ (t − 5)(t + 2) = 0. " +
          "The physical root is t = 5 s (the other is before the motion started).",
          "(a) 4 marks. (b) 6 marks: 1 for the position function, 4 for the four time points, 1 for the description. (c) 2 marks.")
      ])
    ]
  },

  {
    level: "Moderate to challenging",
    time: "2 hours 15 minutes",
    instructions:
      "All questions are compulsory. Justify each step and state every assumption. Take g = 9.8 m s⁻². " +
      "This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "If a body's velocity–time graph is a parabola, what can you say about its acceleration?", "The acceleration is not constant; it varies linearly with time if v ∝ t².", "1 mark."),
        q(1, "State the condition for a body to be instantaneously at rest.", "Its instantaneous velocity is zero at that instant; its acceleration need not be zero.", "1 mark."),
        q(1, "What is the average velocity of a body over a full period of uniform circular motion?", "Zero, because the displacement over a full circle is zero.", "1 mark."),
        q(1, "A particle moves so that its speed is constant but velocity changes. What is its acceleration?", "Non-zero — the direction change means the velocity is changing.", "1 mark."),
        q(1, "Write the expression for acceleration in terms of velocity and position.", "a = v dv/dx.", "1 mark."),
        q(1, "Two bodies are dropped from the same height at different times. Does the distance between them stay constant?", "No, it increases, because the first has a head start and both accelerate equally.", "1 mark."),
        q(1, "If v = 0 at some instant, must a be zero there?", "No. At the top of a vertical throw v = 0 but a = −g.", "1 mark."),
        q(1, "Define average acceleration.", "The change in velocity divided by the time interval over which it occurs, Δv/Δt.", "1 mark."),
        q(1, "What does the intercept of a velocity–time graph on the vertical axis represent?", "The initial velocity u.", "1 mark."),
        q(1, "Can a body have zero velocity and non-zero speed at the same instant?", "No. Speed is the magnitude of velocity; zero velocity implies zero speed.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "A particle moves with v = 3t² − 12t. Find the displacement between t = 1 s and t = 3 s.",
          "x = ∫v dt = t³ − 6t². " +
          "At t = 3: 27 − 54 = −27. At t = 1: 1 − 6 = −5. Displacement = −27 − (−5) = −22 m.",
          "1 mark for the integral; 1 mark for −22 m with the sign explained."),
        q(2, "Explain why the equation s = ut + ½at² gives displacement and not distance when the body reverses direction.",
          "The equation comes from integrating velocity with respect to time, so its output is the signed area under the v–t graph. " +
          "When the graph crosses the time axis, the area below counts as negative, so the equation returns net displacement. " +
          "To get distance, the motion must be split at each reversal and the magnitudes of the parts added.",
          "1 mark for the integral/signed area reasoning; 1 mark for the practical consequence."),
        q(2, "A ball is thrown upward with speed u. Show that the time to return to the launch point is twice the time to reach the highest point.",
          "Time to the top: 0 = u − gt₁ ⟹ t₁ = u/g. " +
          "Total time to return to the same height: 0 = ut − ½gt² ⟹ t = 2u/g. " +
          "So t = 2t₁. This symmetry holds because the acceleration is constant and the displacement on return is zero.",
          "1 mark for t₁; 1 mark for t and the symmetry statement."),
        q(2, "The displacement of a body is given by x = 2t² − 8t + 6. Find the minimum value of x and when it occurs.",
          "v = 4t − 8 = 0 at t = 2 s. " +
          "x(2) = 8 − 16 + 6 = −2 m. Since a = 4 > 0, this is a minimum.",
          "1 mark for t = 2 s; 1 mark for x = −2 m with the minimum justification."),
        q(2, "Why is the acceleration of a body in free fall independent of its mass?",
          "The gravitational force on a body is proportional to its mass (F = mg), and Newton's second law gives a = F/m = g. " +
          "The mass cancels, so all bodies in the same gravitational field have the same acceleration in the absence of other forces. " +
          "Air resistance breaks the result because it depends on size and shape, not on mass.",
          "1 mark for the cancellation; 1 mark for the air-resistance caveat.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "A particle's velocity is v = 6 − 2t². Find the distance it travels before coming to rest, and the acceleration at that instant.",
          "v = 0 when 2t² = 6, so t = √3 = 1.732 s. " +
          "x = ∫v dt = 6t − (2/3)t³ = 10.392 − 3.464 = 6.93 m. " +
          "a = dv/dt = −4t = −6.93 m s⁻² at that instant.",
          "1 mark for t; 1 mark for the distance; 1 mark for a."),
        q(3, "A car travelling at 72 km h⁻¹ is brought to rest in 5 s. Find the deceleration and the distance travelled during braking.",
          "u = 72 km h⁻¹ = 20 m s⁻¹. a = (0 − 20)/5 = −4 m s⁻². " +
          "s = ½(u + v)t = ½(20)(5) = 50 m.",
          "1 mark for the conversion; 1 mark for a; 1 mark for s."),
        q(3, "The velocity of a body changes with position as v = 2√x. Find its acceleration as a function of x.",
          "a = v dv/dx = 2√x · d(2√x)/dx = 2√x · (1/√x) = 2 m s⁻². " +
          "The acceleration is constant and equal to 2 m s⁻².",
          "1 mark for using a = v dv/dx; 1 mark for the derivative; 1 mark for the constant result."),
        q(3, "A stone dropped from rest covers 20 m in the last second of its fall. Find the height from which it fell.",
          "Let the total time be T. h = ½gT²; the distance in the last second is h − ½g(T − 1)² = 20. " +
          "½g(2T − 1) = 20 ⟹ 9.8(2T − 1) = 40 ⟹ 2T − 1 = 4.082 ⟹ T = 2.541 s. " +
          "h = ½(9.8)(2.541)² = 31.6 m.",
          "1 mark for the last-second expression; 1 mark for T; 1 mark for h."),
        q(3, "A body moving with uniform acceleration has displacements of 10 m and 20 m in successive 2-second intervals. Find its acceleration and initial velocity.",
          "In the first 2 s: 10 = 2u + 2a. In the first 4 s: 30 = 4u + 8a. " +
          "From the first: u + a = 5. From the second: u + 2a = 7.5. " +
          "Subtracting: a = 2.5 m s⁻², and u = 2.5 m s⁻¹.",
          "1 mark for the two equations; 1 mark for a; 1 mark for u."),
        q(3, "Explain why extreme care is needed when applying the constant-acceleration equations to a bouncing ball.",
          "During each flight the acceleration is constant at −g, so the equations apply within a single flight. " +
          "At the bounce the velocity reverses almost instantaneously, so the acceleration over that instant is very large and not equal to g — the equations do not apply across the bounce. " +
          "The correct procedure is to treat each flight separately, using the rebound speed as the initial velocity for the next leg.",
          "1 mark for per-flight validity; 1 mark for the bounce instant; 1 mark for the procedure.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "A particle moves with acceleration a = 6t − 4, starting from rest at t = 0 at x = 0. Find its velocity and position at t = 3 s.",
          "v = ∫a dt = 3t² − 4t + C. With v(0) = 0, C = 0, so v = 3t² − 4t. " +
          "At t = 3: v = 27 − 12 = 15 m s⁻¹. " +
          "x = ∫v dt = t³ − 2t² + C′. With x(0) = 0, C′ = 0, so x = t³ − 2t². " +
          "At t = 3: x = 27 − 18 = 9 m.",
          "2 marks for v with its constant; 2 marks for x with its constant; 1 mark for the values."),
        q(5, "Two trains, each 100 m long, move on parallel tracks in opposite directions at 20 m s⁻¹ and 30 m s⁻¹. Find the time they take to cross each other completely.",
          "Relative speed = 20 + 30 = 50 m s⁻¹. " +
          "Total distance to be covered for complete crossing = 100 + 100 = 200 m. " +
          "Time = 200/50 = 4.0 s.",
          "2 marks for the relative speed; 2 marks for the total distance; 1 mark for the time."),
        q(5, "A body is projected vertically upward with speed u. Show that the time to reach a given height h on the way up plus the time to return to h on the way down equals 2u/g, independent of h.",
          "From h = ut − ½gt², the two roots are t₁ and t₂ with sum t₁ + t₂ = u/(g/2) = 2u/g (by the sum of roots of ½gt² − ut + h = 0). " +
          "The sum is independent of h because the coefficient of t depends only on u and g; h only appears in the constant term, which fixes the product t₁t₂ = 2h/g. " +
          "Physically, the upward and downward journeys at the same height are symmetric about the peak, which occurs at t = u/g.",
          "2 marks for the quadratic; 1 mark for the root sum; 2 marks for the physical explanation."),
        q(5, "A stone is thrown upward from the top of a 50 m cliff at 10 m s⁻¹. Find the total time before it hits the sea below and its speed on impact.",
          "Take upward positive from the cliff top: u = +10, a = −9.8, s = −50. " +
          "−50 = 10t − 4.9t² ⟹ 4.9t² − 10t − 50 = 0. " +
          "t = [10 ± √(100 + 980)]/9.8 = [10 ± 32.86]/9.8 = 4.37 s. " +
          "v² = 100 + 2(−9.8)(−50) = 100 + 980 = 1080, so v = 32.9 m s⁻¹ downward.",
          "2 marks for the equation with signs; 1 mark for the root; 2 marks for the impact speed.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "The acceleration of a particle is a = −4 m s⁻² when its velocity is positive and a = +4 m s⁻² when its velocity is negative. It starts from x = 0 with v = +12 m s⁻¹. Describe the motion and find the total distance travelled before it comes to rest permanently.",
          "Phase 1: v decreases from 12 at 4 m s⁻², reaching 0 in t = 3 s. Distance = 12²/(2 × 4) = 18 m. " +
          "At the turning point v = 0 and the acceleration flips to +4 m s⁻², which now acts opposite to the new (negative) velocity, so the particle slows again while moving backward. " +
          "Phase 2: it accelerates at 4 m s⁻² in the positive direction, so its negative velocity decreases in magnitude; it travels back 18 m and returns to x = 0 with v = 0. " +
          "The cycle repeats, but the amplitude does not shrink in this idealisation, so the motion is periodic rather than dying out. " +
          "In practice friction would remove energy each cycle, and the amplitude would decrease until the particle stops at the equilibrium position. " +
          "The distance in each half-cycle is 18 m, so the motion returns to the origin after 36 m.",
          "2 marks for phase 1; 2 marks for phase 2 and the return; 2 marks for the discussion of periodic versus damped behaviour."),
        q(6, "A car A starts from rest and accelerates at 2 m s⁻². At the same instant a car B passes it at 8 m s⁻¹ travelling at constant speed. Find when A catches B, the distance travelled, and the speed of A at that moment. Then find the maximum separation between them before A catches up.",
          "Positions: x_A = t²; x_B = 8t. " +
          "Catching: t² = 8t ⟹ t = 8 s (t = 0 is the starting instant). Distance = 64 m. " +
          "A's speed = 2 × 8 = 16 m s⁻¹. " +
          "Separation d(t) = 8t − t², a downward parabola with maximum where d'(t) = 8 − 2t = 0, i.e. t = 4 s. " +
          "Maximum separation = 8(4) − 16 = 16 m, at t = 4 s — precisely halfway in time to the catch-up. " +
          "The maximum separation occurs when their velocities are equal (2t = 8), which is the general rule for such problems.",
          "2 marks for the catch-up time; 1 mark for the distance; 1 mark for A's speed; 2 marks for the maximum separation and the equal-velocity insight."),
        q(6, "Explain, in terms of derivatives, why the turning points of a position–time graph occur where the velocity–time graph crosses zero, and illustrate with x = t³ − 3t² + 2.",
          "At a turning point of x(t) the tangent is horizontal, so dx/dt = 0 — which is exactly the definition of the v–t graph crossing the time axis. " +
          "Differentiating x = t³ − 3t² + 2 gives v = 3t² − 6t = 3t(t − 2), which is zero at t = 0 and t = 2. " +
          "x(0) = 2 and x(2) = 8 − 12 + 2 = −2. " +
          "Since v > 0 for t < 0 and t > 2, and v < 0 for 0 < t < 2, x rises to a local maximum of 2 at t = 0, falls to a local minimum of −2 at t = 2, then rises again. " +
          "The second derivative a = 6t − 6 confirms this: at t = 0, a = −6 < 0 so x is at a maximum; at t = 2, a = +6 > 0 so x is at a minimum. " +
          "This link between the zeros of one graph and the extrema of another is exactly the fundamental theorem of calculus applied to motion.",
          "2 marks for the derivative argument; 2 marks for the computation; 2 marks for the second-derivative confirmation.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) A body moves along a straight line with velocity v = 4t − t² for 0 ≤ t ≤ 4. Find its maximum velocity, the times when it is at rest, and the total distance travelled. " +
          "(b) Sketch the position–time and velocity–time graphs and explain each feature. " +
          "(c) At what time is the acceleration zero, and what is the physical significance?",
          "(a) v = 4t − t² = t(4 − t), zero at t = 0 and t = 4. " +
          "Maximum v: dv/dt = 4 − 2t = 0 at t = 2 s, giving v_max = 8 − 4 = 4 m s⁻¹. " +
          "x = ∫v dt = 2t² − t³/3. x(0) = 0; x(2) = 8 − 8/3 = 5.333 m; x(4) = 32 − 64/3 = 10.667 m. " +
          "The velocity is positive throughout 0 < t < 4, so the body never reverses: distance = displacement = 10.667 m. " +
          "(b) The v–t graph is a downward-opening parabola through the origin, peaking at (2, 4) and returning to zero at t = 4. " +
          "The x–t graph rises with increasing slope until t = 2 (where the slope equals 4) and then with decreasing slope until it flattens at t = 4. " +
          "The x–t curve has an inflection at t = 2, which is where the v–t graph has its maximum — the velocity is momentarily constant, so the acceleration passes through zero. " +
          "(c) a = 4 − 2t = 0 at t = 2 s. " +
          "At that instant the acceleration changes from positive to negative: the body has finished speeding up and begins slowing down. " +
          "This is the point of maximum velocity, and is the physical meaning of zero acceleration in a motion with varying a.",
          "(a) 6 marks: 2 for the rest times, 2 for maximum v, 2 for the distance. (b) 4 marks. (c) 2 marks."),
        q(12, "(a) Two bodies are dropped from the top of a tower at an interval of 2 s. Find the distance between them 3 s after the second is dropped. " +
          "(b) Explain why this distance increases with time and what that says about relative motion under gravity. " +
          "(c) If instead the first body is thrown horizontally, would the vertical separation be the same? Explain.",
          "(a) When the second body has fallen for 3 s, the first has fallen for 5 s. " +
          "s₁ = ½(9.8)(25) = 122.5 m; s₂ = ½(9.8)(9) = 44.1 m. " +
          "Separation = 122.5 − 44.1 = 78.4 m. " +
          "(b) The separation grows because the first body has a head start and both accelerate equally — the gap increases at a constant rate equal to the relative velocity, which grows linearly. " +
          "Equivalently, in the frame of the second body, the first moves with a constant relative velocity of gΔt and zero relative acceleration, because the g terms cancel. " +
          "So the separation is gΔt · t + ½gΔt² — linear in t plus a constant offset. " +
          "(c) Yes, the vertical separation would be identical, because horizontal and vertical motions are independent. " +
          "The horizontal launch affects only the horizontal position; the vertical motion is still free fall with zero initial vertical velocity, so the vertical gap depends only on the time difference.",
          "(a) 6 marks: 2 for the two fall distances, 2 for the separation, 2 for the general expression. (b) 3 marks. (c) 3 marks.")
      ])
    ]
  },

  {
    level: "Mixed examination-level practice",
    time: "2 hours 15 minutes",
    instructions:
      "All questions are compulsory. This paper mixes all topics of the chapter at examination difficulty. " +
      "State your sign convention, the equation used, and the units. Take g = 9.8 m s⁻². This is an AxiomV practice paper, not a CBSE board paper.",
    sections: [
      S("Section A · Very short answer", "Ten questions of one mark each.", [
        q(1, "Give one example in which distance and displacement have equal magnitudes.", "A car driving 5 km along a straight road without reversing: distance = displacement = 5 km.", "1 mark."),
        q(1, "What is the SI unit of velocity?", "m s⁻¹ (metre per second).", "1 mark."),
        q(1, "A body's v–t graph is a horizontal line at v = −5 m s⁻¹. Describe the motion.", "Uniform motion in the negative direction at 5 m s⁻¹; zero acceleration.", "1 mark."),
        q(1, "If s = 0 for a moving body, must the distance also be zero?", "No. The body may have returned to its starting point after covering a non-zero path.", "1 mark."),
        q(1, "What is the acceleration of a body moving with uniform speed in a straight line?", "Zero.", "1 mark."),
        q(1, "Write the equation for the distance travelled in the nth second.", "s_n = u + a(n − ½).", "1 mark."),
        q(1, "Under what condition is the average velocity equal to the average of initial and final velocities?", "When the acceleration is constant.", "1 mark."),
        q(1, "What does the area under an acceleration–time graph give?", "The change in velocity.", "1 mark."),
        q(1, "Is the acceleration of a body thrown upward ever zero?", "No — it is g downward at every instant, including at the highest point.", "1 mark."),
        q(1, "State the relation between the slope of a v–t graph and acceleration.", "Acceleration equals the slope of the velocity–time graph at that instant.", "1 mark.")
      ]),
      S("Section B · Short answer", "Five questions of two marks each.", [
        q(2, "A body travels the first 100 m at 10 m s⁻¹ and the next 100 m at 25 m s⁻¹. Find its average speed over the 200 m.",
          "t₁ = 100/10 = 10 s; t₂ = 100/25 = 4 s. Total 200 m in 14 s. " +
          "Average speed = 200/14 = 14.3 m s⁻¹.",
          "1 mark for the times; 1 mark for the average."),
        q(2, "The velocity of a particle is v = 5 − 3t. Find the distance travelled before it stops.",
          "Stops at t = 5/3 s. " +
          "x = 5t − 1.5t² = 8.333 − 4.167 = 4.17 m.",
          "1 mark for the stopping time; 1 mark for 4.17 m."),
        q(2, "Explain why a body can travel a large distance while having zero average velocity.",
          "Average velocity is displacement divided by time. A round trip has zero displacement however long the path, so the average velocity is zero. " +
          "Distance is the path length, which is non-zero; hence the average speed is non-zero while the average velocity is zero.",
          "1 mark for the definition-based explanation; 1 mark for the contrast with speed."),
        q(2, "Sketch the shape of a position–time graph for a body that starts at the origin, moves forward, stops, and then returns.",
          "The graph begins at the origin, rises linearly (or as a curve, if accelerating), becomes horizontal during the stop, and then descends back toward the starting position. " +
          "The horizontal segment is the distinguishing feature — position constant while time advances.",
          "1 mark for the rising segment; 1 mark for the horizontal stop and descent."),
        q(2, "A ball is thrown upward with 20 m s⁻¹. Find its velocity after 3 s.",
          "Take upward positive: v = u − gt = 20 − 9.8(3) = 20 − 29.4 = −9.4 m s⁻¹. " +
          "The negative sign means the ball is moving downward at 9.4 m s⁻¹, having passed its highest point.",
          "1 mark for the substitution; 1 mark for the value with the sign interpreted.")
      ]),
      S("Section C · Three-mark questions", "Six questions of three marks each.", [
        q(3, "A particle's position is x = 3t³ − 6t. Find when its acceleration is 18 m s⁻².",
          "v = 9t² − 6; a = 18t. " +
          "18t = 18 gives t = 1 s.",
          "1 mark for v; 1 mark for a; 1 mark for t."),
        q(3, "A body covers 16 m in the 4th second and 24 m in the 6th second of uniformly accelerated motion. Find its initial velocity and acceleration.",
          "s₄ = u + 3.5a = 16; s₆ = u + 5.5a = 24. " +
          "Subtracting: 2a = 8, so a = 4 m s⁻². Then u = 16 − 14 = 2 m s⁻¹.",
          "1 mark for the equations; 1 mark for a; 1 mark for u."),
        q(3, "A stone is dropped into a well and the splash is heard 2.5 s later. Taking the speed of sound as 340 m s⁻¹, find the depth of the well.",
          "Let the depth be d and the fall time t. d = ½gt² and the sound takes d/340. " +
          "d = 4.9t² and d = 340(2.5 − t). " +
          "This gives 4.9t² + 340t − 850 = 0, so t = [−340 + √(115600 + 16660)]/9.8 = [−340 + 363.6]/9.8 = 2.41 s. " +
          "d = 4.9(2.41)² = 28.4 m. (Ignoring the sound time would give 30.6 m, an error of about 7%.)",
          "1 mark for the two equations; 1 mark for the quadratic; 1 mark for the depth with the comment about the sound time."),
        q(3, "The velocity–time graph of a body shows v = 10 m s⁻¹ at t = 0 and v = 2 m s⁻¹ at t = 4 s, connected by a straight line. Find the acceleration and the distance travelled.",
          "a = (2 − 10)/4 = −2 m s⁻². " +
          "s = ½(10 + 2)(4) = 24 m.",
          "1 mark for a; 1 mark for s; 1 mark for the equation used."),
        q(3, "A car moving at 20 m s⁻¹ is decelerated uniformly and stops after 80 m. How long does it take, and what deceleration is required?",
          "0 = 400 + 160a ⟹ a = −2.5 m s⁻². " +
          "0 = 20 − 2.5t ⟹ t = 8 s.",
          "1 mark for a; 1 mark for t; 1 mark for consistency (average velocity 10 m s⁻¹ × 8 s = 80 m)."),
        q(3, "Explain how you can determine the sign of the acceleration from the shape of a position–time graph.",
          "If the graph curves upward (concave up), its slope is increasing, so the velocity is increasing, which means the acceleration is positive. " +
          "If it curves downward (concave down), its slope is decreasing, so the acceleration is negative. " +
          "A straight line has no curvature and hence zero acceleration. This is independent of whether the graph is rising or falling.",
          "1 mark for concave up; 1 mark for concave down; 1 mark for the independence from the slope's sign.")
      ]),
      S("Section D · Five-mark questions", "Four questions of five marks each.", [
        q(5, "A particle moves along a straight line so that its velocity is v = 6t − t². Find the maximum velocity, the displacement when the velocity is maximum, and the total distance travelled before it returns to its starting point.",
          "Maximum velocity: dv/dt = 6 − 2t = 0, so t = 3 s and v_max = 18 − 9 = 9 m s⁻¹. " +
          "x = 3t² − t³/3; at t = 3, x = 27 − 9 = 18 m. " +
          "The particle returns to the start when x = 0: 3t² − t³/3 = 0 ⟹ t²(3 − t/3) = 0 ⟹ t = 9 s. " +
          "Since v > 0 for 0 < t < 6 and v < 0 for t > 6, the particle reverses at t = 6. " +
          "x(6) = 108 − 72 = 36 m; distance = 36 (out) + 36 (back) = 72 m.",
          "1 mark for v_max; 1 mark for x at maximum; 2 marks for the reversal time and positions; 1 mark for the total distance."),
        q(5, "A body starting from rest travels with uniform acceleration for 5 s, then with uniform velocity for 10 s, then decelerates uniformly to rest in 5 s. If the total distance is 400 m, find the maximum velocity.",
          "Let the maximum velocity be v. Distances: ½ v(5) + v(10) + ½ v(5). " +
          "This equals 2.5v + 10v + 2.5v = 15v = 400, so v = 26.67 m s⁻¹.",
          "2 marks for the three distance expressions; 2 marks for forming 15v; 1 mark for the value with unit."),
        q(5, "An object is projected vertically upward with speed u from a point above the ground. Show that the speed with which it returns to the launch point equals u, and find the time of flight to the ground if the launch point is at height h.",
          "Returning to the same height means the net displacement is zero, so 0 = ut − ½gt² gives t = 2u/g. " +
          "The velocity then is v = u − g(2u/g) = −u, so the speed is |−u| = u, opposite in direction. " +
          "Speed is a magnitude, so the speed on return is the launch speed — an energy statement in disguise. " +
          "For the ground at depth h: −h = ut − ½gt², giving ½gt² − ut − h = 0 and t = [u + √(u² + 2gh)]/g.",
          "2 marks for the return speed; 1 mark for the energy interpretation; 2 marks for the time to the ground."),
        q(5, "Two particles move along the same straight line with velocities v₁ = 2t and v₂ = 8 − 2t. Find when their velocities are equal, their positions at that time if both start at the origin, and their separation.",
          "2t = 8 − 2t ⟹ 4t = 8 ⟹ t = 2 s. Each has v = 4 m s⁻¹ then. " +
          "x₁ = ∫2t dt = t² = 4 m. " +
          "x₂ = 8t − t² = 16 − 4 = 12 m. " +
          "Separation = 12 − 4 = 8 m.",
          "2 marks for the equal-velocity time; 2 marks for the positions; 1 mark for the separation.")
      ]),
      S("Section E · Six-mark questions", "Three questions of six marks each.", [
        q(6, "The velocity–time graph of a particle consists of a quarter-circle arc of radius 4 m s⁻¹ from t = 0 to t = 4 s, centred such that v = 0 at t = 0 and v = 4 m s⁻¹ at t = 4 s. Find the displacement and the average acceleration in this interval, and comment on why the constant-acceleration equations cannot be used.",
          "For a quarter circle of radius 4 centred at (4, 0), v = √(16 − (t − 4)²) with v = 0 at t = 0 and v = 4 at t = 4. " +
          "Displacement = area under the curve = quarter of the circle's area = ¼π(4)² = 4π = 12.6 m. " +
          "Average acceleration = (v_final − v_initial)/Δt = (4 − 0)/4 = 1.0 m s⁻². " +
          "The acceleration at any instant is the slope of the curve, which varies from infinite at t = 0 to zero at t = 4 — not constant. " +
          "The constant-acceleration equations would give s = ½at² = 8 m with a = 1, which is wrong by 4.6 m. " +
          "The correct method is to find the area geometrically or by integration, not to fit a constant a.",
          "2 marks for the area; 2 marks for the average acceleration; 2 marks for the explanation of failure of the equations."),
        q(6, "A ball is dropped from a height H and bounces repeatedly, each rebound reaching half the previous height. Find the total distance travelled before it comes to rest, and discuss whether it truly stops.",
          "First fall: H. Each subsequent rebound rises to H/2, H/4, H/8, … and falls the same distance again. " +
          "Total = H + 2(H/2 + H/4 + H/8 + …) = H + 2(H/2)/(1 − ½) = H + 2H = 3H. " +
          "So the total distance is finite: 3H, even though there are infinitely many bounces. " +
          "The time, however, is also finite: the bounces get shorter geometrically, so the ball makes infinitely many bounces in a finite time and then 'stops' — mathematically, the limit of the motion is a state of rest. " +
          "In reality the ball never behaves this way: energy is lost to sound, heat and deformation, and at small amplitudes the model of a clean bounce fails. " +
          "The calculation is a valid limit of an ideal model, not a description of any real ball.",
          "3 marks for the distance derivation; 2 marks for the time argument; 1 mark for the physical caveat."),
        q(6, "Explain why the displacement–time and velocity–time graphs are related by slope and area, and use the relation to move from one to the other for a body whose v–t graph is a triangle with vertices at (0, 0), (4, 8) and (8, 0).",
          "The relations are the definitions: v = dx/dt means the slope of x(t) is v, and x = ∫v dt means the area under v(t) is Δx. " +
          "They are inverse operations, which is why one graph determines the other up to a constant (the initial position). " +
          "For the triangular v–t graph: the body accelerates from 0 to 8 m s⁻¹ in 4 s (a = 2 m s⁻²), then decelerates to 0 in the next 4 s (a = −2 m s⁻²). " +
          "The area is ½ × 8 × 8 = 32 m, so the total displacement is 32 m. " +
          "The x–t graph therefore rises from 0 to 16 m (a parabola opening upward, since a > 0) during the first 4 s, then continues to 32 m along a parabola opening downward, flattening at t = 8 s where v = 0. " +
          "The x–t graph has an inflection at t = 4 s, where the acceleration changes sign — the same structural feature as in a cubic position function.",
          "2 marks for the definitions; 2 marks for the acceleration phases; 2 marks for the x–t description including the inflection.")
      ]),
      S("Section F · Long answer", "Two questions of twelve marks each.", [
        q(12, "(a) Derive the expression for the distance covered in the nth second of uniformly accelerated motion, and show that the distances in successive seconds form an arithmetic progression. " +
          "(b) A train starting from rest covers 200 m in the first 10 s. Find its acceleration and the distance covered in the 10th second. " +
          "(c) How many seconds does it take to cover the first 800 m?",
          "(a) Position after n seconds: s_n = un + ½an². After (n − 1) seconds: s_{n−1} = u(n − 1) + ½a(n − 1)². " +
          "Difference: s_n − s_{n−1} = u + ½a[n² − (n − 1)²] = u + ½a(2n − 1) = u + a(n − ½). " +
          "The successive values differ by a, so they form an arithmetic progression with common difference a — the discrete analogue of constant acceleration. " +
          "(b) 200 = ½a(100) ⟹ a = 4 m s⁻². " +
          "s₁₀ = 0 + 4(10 − 0.5) = 38 m. " +
          "(c) 800 = ½(4)t² = 2t² ⟹ t² = 400 ⟹ t = 20 s.",
          "(a) 5 marks: 2 for the two position expressions, 2 for the difference, 1 for the AP statement. (b) 4 marks. (c) 3 marks."),
        q(12, "(a) Define the terms displacement, velocity and acceleration, and state their SI units and dimensions. " +
          "(b) A body moves along the x-axis with x = 2t³ − 15t² + 36t − 20. Find the times when it is at rest, its acceleration at each of those times, and the displacement between those times. " +
          "(c) Describe the motion in words, section by section.",
          "(a) Displacement: the change in position, a vector, SI unit m, dimension [L]. " +
          "Velocity: rate of change of displacement, a vector, m s⁻¹, [L T⁻¹]. " +
          "Acceleration: rate of change of velocity, a vector, m s⁻², [L T⁻²]. " +
          "(b) v = 6t² − 30t + 36 = 6(t² − 5t + 6) = 6(t − 2)(t − 3), so at rest at t = 2 s and t = 3 s. " +
          "a = 12t − 30: at t = 2, a = −6 m s⁻²; at t = 3, a = +6 m s⁻². " +
          "x(2) = 16 − 60 + 72 − 20 = 8 m; x(3) = 54 − 135 + 108 − 20 = 7 m. Displacement between them = −1 m. " +
          "(c) For t < 2, v > 0: the body moves forward, decelerating (a < 0 from t = 2.5 onward, but at t = 2 the acceleration is −6). " +
          "Actually at t = 0 the acceleration is −30 and the velocity is +36, so the body is slowing from the start; it comes to rest at t = 2 s at x = 8 m. " +
          "Between t = 2 and t = 3 the velocity is negative, so it moves backward, and the acceleration turns positive at t = 2.5. " +
          "After t = 3 the velocity is positive again, and the body moves forward for good.",
          "(a) 4 marks. (b) 5 marks: 2 for the rest times, 2 for the accelerations, 1 for the displacement. (c) 3 marks for a correct qualitative description.")
      ])
    ]
  }
];
