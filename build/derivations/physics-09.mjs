/* Original derivations for Physics 9 — Mechanical Properties of Fluids. */
export const derivations = {
  "pressure-depth": {
    title: "Pressure variation with depth in a fluid at rest",
    steps: [
      "Consider a fluid of density ρ at rest, and take a small cylindrical element of cross-sectional area A and height h, with its top and bottom faces horizontal.",
      "The forces on the element in the vertical direction are: pressure p pushing down on the top face (force pA), pressure p + Δp pushing up on the bottom face (force (p + Δp)A), and the weight of the element ρAhg acting downward.",
      "Since the fluid is in equilibrium, the upward force balances the downward forces: (p + Δp)A = pA + ρAhg.",
      "Cancelling A gives Δp = ρgh. Integrating from the surface, where p = p₀ at h = 0, to a depth h gives",
      "= p = p₀ + ρgh",
      "So pressure increases linearly with depth, independent of the shape of the container — the hydrostatic paradox. At 10 m depth in water the gauge pressure is already about 10⁵ Pa, roughly one atmosphere."
    ],
    after: "This result assumes the fluid is incompressible (constant ρ) and at rest. For gases, ρ changes with pressure, so the linear law holds only over small heights where ρ is effectively constant — which is why atmospheric pressure falls off roughly exponentially with altitude rather than linearly."
  },

  "bernoulli": {
    title: "Bernoulli's equation for streamline flow",
    steps: [
      "For an incompressible, non-viscous fluid in streamline flow, consider a small element moving from point 1 to point 2 along a streamline, with pressures p₁ and p₂, speeds v₁ and v₂, and heights h₁ and h₂.",
      "The work done on the element by pressure forces is p₁A₁v₁Δt − p₂A₂v₂Δt = (p₁ − p₂)ΔV, since A₁v₁Δt = A₂v₂Δt = ΔV by the equation of continuity.",
      "This work changes the element's kinetic and potential energy: ΔK = ½ρΔV(v₂² − v₁²) and ΔU = ρΔV g(h₂ − h₁).",
      "By the work–energy theorem: (p₁ − p₂)ΔV = ½ρΔV(v₂² − v₁²) + ρΔV g(h₂ − h₁).",
      "Dividing by ΔV and rearranging: p₁ + ½ρv₁² + ρgh₁ = p₂ + ½ρv₂² + ρgh₂.",
      "Since points 1 and 2 are arbitrary, the quantity p + ½ρv² + ρgh is constant along a streamline — Bernoulli's equation.",
      "It is essentially conservation of energy applied to a flowing fluid: pressure energy, kinetic energy and potential energy per unit volume sum to a constant."
    ],
    after: "Bernoulli's equation applies only to streamline (laminar) flow of an incompressible, non-viscous fluid. Real fluids have viscosity, and turbulent flow mixes energy across streamlines, so the equation is an approximation — but a very good one for air at low speed and water in pipes over short distances."
  },

  "terminal-velocity-derivation": {
    title: "Terminal velocity of a sphere falling through a viscous fluid",
    steps: [
      "A sphere of radius r and density ρ falling through a fluid of density σ and viscosity η experiences its weight mg = (4/3)πr³ρg downward, the buoyant force (4/3)πr³σg upward, and Stokes' drag 6πηrv upward once it is moving.",
      "The net downward force is therefore F_net = (4/3)πr³(ρ − σ)g − 6πηrv.",
      "Initially v = 0 so drag is zero and the sphere accelerates. As v rises, the drag term grows until it balances the constant terms, at which point F_net = 0 and acceleration ceases.",
      "Setting F_net = 0: (4/3)πr³(ρ − σ)g = 6πηrv_t.",
      "Solving for v_t: v_t = [(4/3)πr³(ρ − σ)g] / (6πηr) = 2r²(ρ − σ)g/(9η).",
      "The sphere then continues at this constant terminal velocity. If σ > ρ the sign reverses and the object rises at constant speed instead (a bubble in liquid)."
    ],
    after: "Terminal velocity grows as r² — large hailstones fall far faster than tiny cloud droplets — and falls as 1/η, which is why objects fall more slowly in more viscous fluids. The derivation assumes streamline flow around the sphere, so it fails for large or fast-moving objects where the wake becomes turbulent."
  },

  "capillary-rise": {
    title: "Capillary rise in a narrow tube",
    steps: [
      "When a narrow tube of radius r is dipped in a liquid that wets it (angle of contact θ < 90°), surface tension pulls the liquid up the tube. Along the circle of contact of circumference 2πr, the vertical component of surface tension is T cosθ per unit length.",
      "The total upward force is therefore F_up = (2πr)(T cosθ).",
      "This supports the weight of the liquid column raised to height h: F_down = (πr²h)ρg.",
      "Equating: 2πrT cosθ = πr²hρg.",
      "Cancelling πr gives the capillary-rise formula:",
      "= h = 2T cosθ / (rρg)",
      "The rise is inversely proportional to the tube radius — the narrower the tube, the higher the rise — and is zero when cosθ = 0 (θ = 90°, neither wetting nor non-wetting). For a non-wetting liquid (θ > 90°, like mercury in glass), cosθ is negative and the liquid is depressed instead of raised."
    ],
    after: "Capillary action explains how water rises in soil and in the xylem of plants, and why ink is drawn into a fountain-pen nib. A soap bubble has two surfaces, so its excess pressure is 4T/r instead of 2T/r for a drop — a difference worth remembering in numerical problems."
  }
};
