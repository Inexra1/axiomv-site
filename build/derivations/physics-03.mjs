/* Original derivations for Physics 3 — Motion in a Plane. */
export const derivations = {
  "projectile-equation": {
    title: "The path of a projectile is a parabola, y = x tan θ − gx²/(2u²cos²θ)",
    steps: [
      "Choose the launch point as origin, x horizontal and y vertical upward. Resolve the initial velocity: uₓ = u cos θ and u_y = u sin θ.",
      "Horizontally there is no acceleration, so x = (u cos θ) t. This gives t = x / (u cos θ).",
      "Vertically the acceleration is −g, so y = (u sin θ) t − ½ g t².",
      "Substitute the expression for t into the vertical equation: y = (u sin θ) x/(u cos θ) − ½ g x²/(u²cos²θ).",
      "Simplify using sin θ / cos θ = tan θ: y = x tan θ − g x² / (2u² cos²θ).",
    ],
    after: "The equation has the form y = ax − bx² with a, b constants, which is a parabola opening downward. Because it is derived from constant acceleration, it holds only while air resistance is negligible.",
  },
  "range-maximum": {
    title: "Range is maximum at 45°, and R = u² sin 2θ / g",
    steps: [
      "The projectile returns to y = 0 when 0 = x tan θ − gx²/(2u²cos²θ).",
      "Factor out x: x (tan θ − gx/(2u²cos²θ)) = 0, so the non-zero solution is x = 2u² sin θ cos θ / g.",
      "Use the identity 2 sin θ cos θ = sin 2θ to write R = u² sin 2θ / g.",
      "The range is largest when sin 2θ = 1, that is 2θ = 90°, so θ = 45°.",
      "Substituting θ = 45° gives R_max = u²/g.",
      "For a fixed u, sin 2θ has the same value for θ and (90° − θ), so the two angles give the same range — though not the same flight time or height.",
    ],
    after: "This derivation assumes launch and landing at the same level. For different levels the quadratic in x must be solved with the actual landing height, and the symmetric result no longer applies.",
  },
  "centripetal": {
    title: "Centripetal acceleration is v²/r, directed to the centre",
    steps: [
      "Let a particle move on a circle of radius r with constant speed v. In a short time Δt the velocity vector turns through a small angle Δθ.",
      "The arc length covered is Δs = v Δt, and for small angles the chord is approximately the arc, so Δθ = Δs/r = v Δt/r.",
      "The change in velocity has magnitude Δv = v Δθ, because the velocity vector rotates without changing length — this is the small-angle approximation for the isosceles triangle formed by v₁, v₂ and Δv.",
      "Therefore the magnitude of the acceleration is a = Δv/Δt = v (v Δt/r)/Δt = v²/r.",
      "The direction of Δv, in the limit of small Δt, is perpendicular to v and points towards the centre of the circle.",
    ],
    after: "Speed constant does not mean acceleration zero: the direction of velocity changes, so the velocity vector changes, so there is an acceleration. The word 'uniform' in uniform circular motion refers to speed only.",
  },
};
