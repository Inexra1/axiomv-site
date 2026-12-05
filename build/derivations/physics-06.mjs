/* Original derivations for Physics 6 — System of Particles and Rotational Motion. */
export const derivations = {
  "centre-of-mass": {
    title: "Centre of mass of two particles, and why it moves like a single particle",
    steps: [
      "Take two particles of masses m₁ and m₂ at positions x₁ and x₂ on a line. Define the centre of mass by X = (m₁x₁ + m₂x₂)/(m₁ + m₂), the mass-weighted average of their positions.",
      "Differentiate with respect to time. Since the masses are constant, V = (m₁v₁ + m₂v₂)/(m₁ + m₂), where V is the velocity of the centre of mass.",
      "The numerator is the total momentum P = m₁v₁ + m₂v₂, so V = P/M where M = m₁ + m₂ is the total mass. The centre of mass moves as though the whole mass were concentrated there and the whole momentum were assigned to it.",
      "Differentiate again: A = (m₁a₁ + m₂a₂)/M. Multiplying through by M gives M A = m₁a₁ + m₂a₂ = F₁ + F₂, where F₁ and F₂ are the net forces on the two particles.",
      "Split each force into external and internal parts. Newton's third law makes the internal forces equal and opposite, so they cancel in the sum, leaving M A = F_ext.",
      "Hence the centre of mass accelerates exactly as a single particle of mass M would under the net external force. The internal forces, however complicated, cannot change the motion of the centre of mass.",
      "For many particles the same argument generalises with sums: X = Σmᵢxᵢ/Σmᵢ, and the three-dimensional form uses the vector position rᵢ. For a continuous body the sum becomes an integral."
    ],
    after: "This is the justification for treating a cricket ball as a point, and for the fact that an exploding firework's fragments have a centre of mass that continues on the original parabola. It also defines the frame in which a collision looks symmetric — the centre-of-mass frame, where total momentum is zero by construction."
  },

  "moment-of-inertia": {
    title: "Moment of inertia as the rotational analogue of mass",
    steps: [
      "Start from the kinetic energy of a rigid body rotating about a fixed axis with angular speed ω. A particle at distance rᵢ from the axis moves with speed vᵢ = ωrᵢ, because the whole body turns together.",
      "Its kinetic energy is ½mᵢvᵢ² = ½mᵢω²rᵢ².",
      "Sum over all particles: K = ½(Σmᵢrᵢ²)ω². The quantity in brackets depends on the body and the axis but not on how fast it spins.",
      "Define that quantity as the moment of inertia: I = Σmᵢrᵢ². Then K = ½Iω², exactly parallel to K = ½mv² for translation.",
      "Now apply a torque. The work done by a torque τ through an angle dθ is τ dθ, so the rate of doing work is τω. Setting this equal to the rate of change of kinetic energy, τω = Iω dω/dt = Iωα, giving τ = Iα.",
      "That is the rotational form of Newton's second law. Comparing the pairs (F, τ), (m, I), (v, ω), (a, α) and (p, L) shows the whole translation-to-rotation dictionary at once.",
      "For a continuous body the sum becomes I = ∫r² dm. The value depends on the axis: the same rod has I = ML²/12 about its centre and ML²/3 about one end.",
      "The parallel-axis theorem, I = I_cm + Md², follows by expanding Σmᵢ(rᵢ + d)², where the cross term vanishes because the centre of mass is defined so that Σmᵢrᵢ = 0 about it."
    ],
    after: "Two consequences worth holding on to: a body's moment of inertia is not intrinsic to it, since it changes with the axis, and it is the reason a hoop rolls more slowly than a disc of the same mass and radius — the hoop's mass sits further from the axis, so more of the energy goes into rotation."
  },

  "rolling-without-slipping": {
    title: "A body rolling down an incline without slipping",
    steps: [
      "Let a body of mass M, radius R and moment of inertia I = kMR² about its centre roll from rest down an incline of height h. The constant k depends on the shape: 1 for a hoop, ½ for a disc, 2/5 for a solid sphere.",
      "Energy is conserved because static friction does no work — the contact point is instantaneously at rest, so there is no displacement at the point where the friction acts.",
      "At the bottom, the kinetic energy has two parts: translational ½Mv² and rotational ½Iω². With ω = v/R for rolling without slipping, the rotational part becomes ½(kMR²)(v²/R²) = ½kMv².",
      "Total kinetic energy is ½Mv²(1 + k), and this equals the potential energy lost, Mgh.",
      "Cancel M: v² = 2gh/(1 + k). The mass and radius both disappear, so the speed depends only on the shape through k.",
      "Read off the order. A hoop (k = 1) gives v = √(gh); a disc (k = ½) gives v = √(4gh/3); a solid sphere (k = 2/5) gives v = √(10gh/7). The sphere arrives first and the hoop last.",
      "The same conclusion follows from the force equations: Mg sin θ − f = Ma and fR = Iα = I a/R, so a = g sin θ/(1 + k). Again independent of mass and radius."
    ],
    after: "The requirement for rolling without slipping is f ≤ μN: the incline must be rough enough, and steep enough inclines will make a body slip and then the energy argument fails. This is why a coin rolls down a gentle slope but slides down a steep one, and why the shape ordering only holds while rolling is maintained."
  }
};
