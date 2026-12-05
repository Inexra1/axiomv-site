/* Original derivations for Physics 2 — Motion in a Straight Line.
 * Each step states the reason for the move, not only the algebra, because the
 * reason is the part that is examined and the part that transfers to new problems. */
export const derivations = {
  "v-u-at": {
    title: "v = u + at, from the definition of acceleration",
    steps: [
      "Start from the definition: for constant acceleration, a = dv/dt, so dv = a dt.",
      "Integrate both sides between matching limits. At t = 0 the velocity is u; at time t it is v.",
      "∫ dv from u to v = a ∫ dt from 0 to t, because a is constant and comes outside the integral.",
      "The left side gives v − u and the right side gives at.",
      "Therefore v = u + at.",
    ],
    after: "This is the only one of the three that says nothing about position, so it holds for any constant acceleration regardless of where the object starts.",
  },
  "s-ut-half-at2": {
    title: "s = ut + ½at², from integrating velocity",
    steps: [
      "Velocity is the rate of change of position, v = dx/dt, so dx = v dt.",
      "Substitute v = u + at from the first equation: dx = (u + at) dt.",
      "Integrate from x = 0 at t = 0 to x = s at time t.",
      "s = ∫ (u + at) dt = ut + ½at².",
      "Check the ½: it is the same half that a triangle's area carries, so the calculus and the graph must agree — and they do.",
    ],
    after: "If a = 0 the second term vanishes and s = ut, which is what a body moving at constant velocity should give. Any derivation that fails this test is wrong.",
  },
  "v2-u2-2as": {
    title: "v² = u² + 2as, by eliminating time",
    steps: [
      "The first equation gives t = (v − u)/a, valid because a ≠ 0.",
      "Substitute into s = ut + ½at²: s = u(v − u)/a + ½a(v − u)²/a².",
      "Multiply through by 2a: 2as = 2u(v − u) + (v − u)².",
      "Expand the right side: 2uv − 2u² + v² − 2uv + u² = v² − u².",
      "Therefore 2as = v² − u², that is v² = u² + 2as.",
    ],
    after: "The shorter route is to write a = dv/dt = (dv/dx)(dx/dt) = v dv/dx, giving a dx = v dv; one integration then produces the same result. Use whichever you can reproduce under exam pressure.",
  },
};
