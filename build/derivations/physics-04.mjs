/* Original derivations for Physics 4 — Laws of Motion. */
export const derivations = {
  "conservation-of-momentum": {
    title: "Newton's third law implies conservation of linear momentum",
    steps: [
      "Take two bodies A and B that interact and nothing else. Let F_AB be the force A exerts on B and F_BA the force B exerts on A.",
      "Newton's third law states that these forces are equal in magnitude and opposite in direction at every instant: F_AB = −F_BA.",
      "Newton's second law for each body gives F_AB = dp_B/dt and F_BA = dp_A/dt, where p is the momentum of each.",
      "Adding the two equations: dp_A/dt + dp_B/dt = F_BA + F_AB = 0.",
      "The left side is d(p_A + p_B)/dt, the rate of change of the total momentum, so the total momentum of the pair does not change.",
      "Integrating over the duration of the interaction gives p_A + p_B before the interaction equal to p_A + p_B after it — momentum is conserved.",
      "Extending the argument to any number of bodies, every internal force is matched by an equal and opposite partner, so only external forces can change a system's total momentum. That is the general statement: momentum is conserved when the net external force is zero."
    ],
    after: "The reasoning runs backwards as well: if momentum is conserved in every collision, forces must come in equal and opposite pairs. The two statements are equivalent, which is why rocket propulsion, recoil and explosions can all be analysed without knowing the interaction force at all."
  },

  "banked-road": {
    title: "The safe speed on a banked road, with and without friction",
    steps: [
      "Set up the axes. Take the horizontal direction towards the centre of the circular turn as positive x, and the vertical as positive y. The car moves in a circle of radius r at speed v, so its acceleration is v²/r towards the centre and there is no vertical acceleration.",
      "List the forces: the weight mg downwards and the normal reaction N perpendicular to the road surface, which is banked at angle θ to the horizontal. Resolve N into N cos θ vertical and N sin θ horizontal towards the centre.",
      "Apply Newton's second law vertically: N cos θ − mg = 0, so N cos θ = mg.",
      "Apply it horizontally: N sin θ = mv²/r.",
      "Divide the horizontal equation by the vertical one. N cancels: tan θ = v²/(rg).",
      "Solve for the design speed: v = √(rg tan θ). At this speed no friction is needed, which is why the banking angle is chosen for the expected traffic speed.",
      "Now include friction. If the car tends to slide outwards, friction acts down the slope; resolving along and perpendicular to the surface gives N = mg cos θ + (mv²/r) sin θ and f + mg sin θ = (mv²/r) cos θ.",
      "Using f ≤ μN and eliminating N gives the maximum speed v_max = √(rg(μ + tan θ)/(1 − μ tan θ)). Setting μ = 0 recovers the frictionless result, and setting θ = 0 gives v_max = √(μrg) for a flat road."
    ],
    after: "The formula shows why banking is worth the engineering: on a flat road the speed limit in a turn is set entirely by tyre friction, but banking converts part of the normal reaction into centripetal force, so the same tyres can corner faster. The denominator 1 − μ tan θ also shows a danger — if μ tan θ approaches 1, the formula diverges, meaning that at steep banking the 'maximum' speed stops being limited by friction at all."
  },

  "atwood-machine": {
    title: "Two masses over a pulley: acceleration and tension from scratch",
    steps: [
      "Take two masses m₁ and m₂ with m₁ > m₂, joined by a light inextensible string over a frictionless, massless pulley. Because the string cannot stretch, both masses have the same magnitude of acceleration a; m₁ descends and m₂ rises.",
      "Draw one free-body diagram per mass rather than one for the system. For m₁: its weight m₁g down, tension T up, and it accelerates down. For m₂: weight m₂g down, tension T up, and it accelerates up.",
      "Write Newton's second law along the direction of motion for each. For m₁: m₁g − T = m₁a. For m₂: T − m₂g = m₂a.",
      "Add the two equations. The tensions cancel, because the string is massless and the pulley frictionless so the tension is the same throughout: (m₁ − m₂)g = (m₁ + m₂)a.",
      "Solve for the acceleration: a = (m₁ − m₂)g/(m₁ + m₂). If the masses are equal the acceleration is zero, as it must be.",
      "Substitute back into either equation to get the tension: T = 2m₁m₂g/(m₁ + m₂). Check the limits — if m₂ → 0 the tension vanishes, and if m₁ = m₂ the tension equals the weight of either mass.",
      "Check with the system method: the net external force along the string is (m₁ − m₂)g and the total mass being accelerated is m₁ + m₂, so a follows at once. The system method gives the acceleration quickly but never the tension, which is why the individual diagrams are still needed."
    ],
    after: "The same structure — one equation per body, a constraint linking the accelerations, then elimination — solves every connected-body problem in the syllabus: blocks in contact, a block pulling a trolley, and a lift with a passenger standing on a scale. The constraint is the part students forget, and it is the part that makes the algebra close."
  }
};
