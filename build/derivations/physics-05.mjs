/* Original derivations for Physics 5 — Work, Energy and Power. */
export const derivations = {
  "work-energy-theorem": {
    title: "The work–energy theorem, from Newton's second law",
    steps: [
      "Consider a body of constant mass m moving along a straight line under a single force F, which may vary with position. Its acceleration is a = dv/dt.",
      "Write the acceleration in terms of position using the chain rule: a = dv/dt = (dv/dx)(dx/dt) = v dv/dx. This substitution is the key step, because it converts a time derivative into a position derivative.",
      "Newton's second law then reads F = m v dv/dx, so F dx = m v dv.",
      "Integrate both sides from the starting position x₁, where the speed is v₁, to the final position x₂, where the speed is v₂: ∫F dx = m ∫v dv.",
      "The left side is the work done by the force, W. The right side evaluates to ½m v₂² − ½m v₁² = K₂ − K₁.",
      "So W = K₂ − K₁: the net work done on the body equals its change in kinetic energy.",
      "For several forces, W on the left is the work done by the net force, which equals the sum of the works done by the individual forces. That is why you may compute the work of each force separately and add them, instead of first finding the resultant."
    ],
    after: "The theorem is not independent of Newton's laws — it is a restatement of them with the time variable eliminated. Its value is practical: when the force is known as a function of position but not of time, the energy route is far shorter than solving the equation of motion."
  },

  "conservative-force": {
    title: "Why a conservative force can be described by a potential energy",
    steps: [
      "Define a conservative force as one for which the work done moving a body between two points depends only on the endpoints, not on the path taken.",
      "Take any closed path that starts and ends at the same point. Choose point A as both the start and the end, and split the loop into path 1 from A back to A and its reverse.",
      "Because the work is path-independent, the work along the outbound path equals minus the work along the return path, so the total work around the closed loop is zero: ∮F·dr = 0.",
      "Now fix a reference point O and define the potential energy at any point P as U(P) = −W(O → P), the negative of the work done by the conservative force in moving from the reference point to P.",
      "Because the work is path-independent, U(P) has a single well-defined value and does not depend on how the body got there. Choosing a different reference point shifts U by a constant everywhere, which is why only differences in potential energy are physically meaningful.",
      "For a small displacement dr, the change in potential energy is dU = −F·dr. In one dimension this gives F = −dU/dx: the force points in the direction in which potential energy decreases.",
      "Conservation of mechanical energy follows immediately. If only conservative forces act, W = −ΔU, and the work–energy theorem gives W = ΔK, so ΔK + ΔU = 0 and K + U is constant."
    ],
    after: "Gravity, spring forces and electrostatic forces are conservative; friction and drag are not, because dragging a box around a closed loop dissipates energy every time. The test in practice is whether the force can be written as minus the gradient of some scalar function — for a spring, U = ½kx² gives F = −kx exactly."
  },

  "elastic-collision": {
    title: "Velocities after a one-dimensional elastic collision",
    steps: [
      "Let bodies of masses m₁ and m₂ move with velocities u₁ and u₂ along a line, with u₁ > u₂ so that a collision occurs. Let their velocities afterwards be v₁ and v₂.",
      "Conservation of momentum gives m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.",
      "Elasticity means kinetic energy is also conserved: ½m₁u₁² + ½m₂u₂² = ½m₁v₁² + ½m₂v₂².",
      "Rearrange both. Momentum: m₁(u₁ − v₁) = m₂(v₂ − u₂). Energy: m₁(u₁² − v₁²) = m₂(v₂² − u₂²).",
      "Divide the energy equation by the momentum equation. The left side becomes u₁ + v₁ and the right becomes v₂ + u₂, provided u₁ ≠ v₁, giving u₁ − u₂ = v₂ − v₁.",
      "That result says the relative speed of approach equals the relative speed of separation — the definition of an elastic collision in one dimension, obtained without solving quadratics.",
      "Now solve the two linear equations. From the relative-speed relation, v₂ = v₁ + u₁ − u₂. Substituting into the momentum equation and collecting terms gives v₁ = ((m₁ − m₂)u₁ + 2m₂u₂)/(m₁ + m₂) and v₂ = ((m₂ − m₁)u₂ + 2m₁u₁)/(m₁ + m₂).",
      "Check the limiting cases. Equal masses with u₂ = 0 give v₁ = 0 and v₂ = u₁ — the first body stops and the second takes all the motion, as seen in Newton's cradle. A very heavy target (m₂ ≫ m₁) gives v₁ ≈ −u₁, the ball rebounding from a wall."
    ],
    after: "The coefficient of restitution e generalises this: e = (v₂ − v₁)/(u₁ − u₂), with e = 1 for elastic, e = 0 for perfectly inelastic and intermediate values for real collisions. Perfectly inelastic collisions lose the maximum kinetic energy consistent with momentum conservation, the fraction lost being m₂/(m₁ + m₂)."
  }
};
