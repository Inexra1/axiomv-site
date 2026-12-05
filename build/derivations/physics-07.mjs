/* Original derivations for Physics 7 — Gravitation. */
export const derivations = {
  "g-from-universal-law": {
    title: "From the universal law to g at the Earth's surface",
    steps: [
      "Newton's law of universal gravitation states that any two masses m₁ and m₂ attract each other with a force F = Gm₁m₂/r², directed along the line joining them, where G is the universal gravitational constant.",
      "Place a small test mass m at the surface of the Earth, treated as a sphere of mass M and radius R. The force on it is F = GMm/R².",
      "By Newton's second law this same force is F = mg, so equating the two gives mg = GMm/R².",
      "The test mass m cancels — a useful and important point: the acceleration due to gravity near a planet does not depend on the mass of the falling body, only on the planet's mass and radius.",
      "Hence g = GM/R². For Earth, with M ≈ 5.97 × 10²⁴ kg, R ≈ 6.37 × 10⁶ m and G = 6.67 × 10⁻¹¹ N m² kg⁻², this gives g ≈ 9.8 m s⁻².",
      "The same argument applies at any distance r from the centre: the acceleration produced by Earth's gravity there is GM/r², which is why g falls off as 1/r² far from the surface."
    ],
    after: "Because g comes from GM/R², a planet with twice Earth's radius but the same mass has surface gravity only one quarter as strong — size matters as much as mass. This is why the Moon's surface gravity is about one sixth of Earth's, even though the Moon is far less massive."
  },

  "escape-speed": {
    title: "Escape speed — the energy needed to leave a planet for good",
    steps: [
      "To escape Earth's gravity, a body must reach infinity with zero speed left over — any speed remaining at infinity means it had more than enough energy. We find the minimum launch speed by energy conservation.",
      "At launch from the surface, the total energy is kinetic plus gravitational potential: E₁ = ½mv² − GMm/R, taking potential energy as zero at infinity (so it is −GMm/R at the surface).",
      "At infinity, just escaping, both the kinetic energy and the potential energy are zero: E₂ = 0.",
      "Energy is conserved because gravity is conservative, so E₁ = E₂, giving ½mv² − GMm/R = 0.",
      "Solving for v: ½v² = GM/R, so v² = 2GM/R.",
      "= v_esc = √(2GM/R). Using g = GM/R² from the previous derivation, this can also be written v_esc = √(2gR).",
      "For Earth this is √(2 × 9.8 × 6.37 × 10⁶) ≈ 11.2 km s⁻¹. Notice that the escaping body's own mass cancels — a feather and a rocket need the same escape speed, though the rocket needs far more energy because its mass is larger."
    ],
    after: "Escape speed is a property of the planet, not of what is leaving it. It also explains why the Moon has no atmosphere: its escape speed is only 2.4 km s⁻¹, so gas molecules in the upper atmosphere easily reach it and leak into space, while Earth holds onto its air."
  },

  "orbital-velocity-and-energy": {
    title: "Orbital velocity and the total energy of a satellite",
    steps: [
      "A satellite of mass m in a circular orbit of radius r around Earth (mass M) is constantly falling toward the centre while moving sideways fast enough to miss — that is circular motion under gravity.",
      "Gravity supplies the centripetal force: GMm/r² = mv²/r.",
      "Cancel one r and the satellite's mass m: v² = GM/r, so the orbital speed is",
      "= v_orb = √(GM/r). Notice the satellite's mass does not appear — at the same radius every satellite has the same orbital speed.",
      "The kinetic energy is K = ½mv² = GMm/2r, and the potential energy (zero at infinity) is U = −GMm/r.",
      "The total energy is therefore E = K + U = GMm/2r − GMm/r = −GMm/2r.",
      "The total energy is negative, which is the signature of a bound orbit: energy must be supplied to raise it to zero and let the satellite escape. A larger orbit (larger r) has less negative total energy, so it is less tightly bound."
    ],
    after: "Combining the two results gives a simple relation for a circular orbit: v_esc = √2 v_orb at the same radius. The escape speed is √2 times the circular-orbit speed, so a satellite speeding up by about 41% breaks free of its orbit entirely."
  }
};
