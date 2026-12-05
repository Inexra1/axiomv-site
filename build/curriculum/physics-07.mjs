export const chapter = {
  id: "physics-07",
  subject: "physics",
  title: "Gravitation",
  intro:
    "Apples fall and planets orbit, and Newton's great insight was that both are the same force: gravity, acting between any two masses, everywhere in the universe. This chapter leaves the Earth's surface behind and looks outward — at why the Moon does not fall to Earth, how fast a rocket must go to leave the planet for good, and what keeps a satellite circling hour after hour. The same inverse-square law that pulls a stone down holds the Solar System together.",
  why:
    "Gravitation is one of the most conceptually unified chapters in Class XI physics: one law, F = Gm₁m₂/r², explains falling bodies, planetary orbits, tides and satellite motion. The Board paper mixes short derivations (g with height and depth, escape speed, orbital velocity) with numerical problems, so the formulas must be fluent and the sign conventions — especially the zero of potential energy at infinity — must be automatic. It also introduces the idea of a field, which returns in electrostatics in Class XII.",
  prereq: [
    "Circular motion: centripetal acceleration v²/r and force mv²/r from Chapter 5.",
    "Work, energy and power from Chapter 5, including potential energy mgh near the surface and conservation of mechanical energy.",
    "Newton's law of gravitation is stated here; no prior exposure is assumed.",
    "Comfort with squares, square roots and powers of ten, since planetary data use scientific notation."
  ],
  objectives: [
    "State Kepler's three laws of planetary motion and use the third to compare orbits.",
    "State Newton's universal law of gravitation and compute the force between two masses.",
    "Derive g = GM/R² and explain how g varies with altitude and depth.",
    "Define gravitational potential energy U = −GMm/r and gravitational potential V = −GM/r, with the zero at infinity.",
    "Derive escape speed v_esc = √(2GM/R) and orbital velocity v_orb = √(GM/r).",
    "Find the period of a satellite and the total energy of an orbiting satellite.",
    "Distinguish bound orbits (negative total energy) from unbound trajectories."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for Gravitation lists: Kepler's laws of planetary motion; the universal law of gravitation; acceleration due to gravity and its variation with altitude and depth; gravitational potential energy and gravitational potential; escape velocity; orbital velocity of a satellite; geostationary satellites. All seven named topics are covered below, in the same order, with derivations marked where the syllabus expects them and numerical estimates included where useful.",
  readMinutes: 38,

  sections: [
    {
      id: "keplers-laws",
      topic: "Kepler's laws of planetary motion",
      title: "Kepler's laws",
      body: `
## The three laws

Long before Newton explained why, Johannes Kepler worked out how planets move, from Tycho Brahe's observations. The three laws are empirical — they describe the motion without explaining the cause — and they are still exactly right for any object orbiting a much more massive body.

**Kepler's first law.** Planets move in ellipses with the Sun at one focus.

{{figure:kepler-ellipse}}

An ellipse is a stretched circle. The Sun is not at the centre; it sits at one of the two foci, so a planet's distance from the Sun changes continuously — closest at perihelion, farthest at aphelion.

**Kepler's second law.** The line joining a planet to the Sun sweeps out equal areas in equal times.

A planet nearer the Sun covers a longer arc in the same time, so it moves faster; farther away it covers a shorter arc and moves more slowly. The areal velocity, dA/dt, is constant — which is really conservation of angular momentum in disguise, as later chapters make precise.

**Kepler's third law.** The square of the period is proportional to the cube of the semi-major axis:

= T² = (4π²/GM) a³

where M is the mass of the central body and a is the semi-major axis of the ellipse. For planets orbiting the Sun, M is the Sun's mass, so T²/a³ is the same for every planet — that constancy was what made the law so persuasive.

> The ratio T²/a³ for Earth is about 3.0 × 10⁻¹⁹ s² m⁻³ when T is in seconds and a in metres. Checking it against Mars or Jupiter is a standard Board question.

>> **Ellipses are not ovals.** An ellipse has two foci and a definite mathematical shape; a circle is the special case where the two foci coincide. The Earth's orbit is very nearly circular, which is why Copernicus's circles worked well enough for centuries.
`
    },
    {
      id: "universal-gravitation",
      topic: "Universal law of gravitation",
      title: "Newton's law of universal gravitation",
      body: `
## The law

Newton's breakthrough was universality: the same force that makes an apple fall keeps the Moon in orbit. Every particle of matter attracts every other particle with a force

= F = G m₁m₂ / r²

where G = 6.67 × 10⁻¹¹ N m² kg⁻² is the universal gravitational constant, r is the separation of the centres, and the force acts along the line joining them.

In vector form, the force on m₁ due to m₂ is

= F₁₂ = −G m₁m₂ r̂ / r²

with the minus sign showing attraction toward m₂.

## Gravitational field

A mass creates a field around it. The **gravitational field strength** at a point is the force per unit mass on a small test mass placed there:

= E_g = F/m = Gm/r²

directed toward the mass m. The field weakens as 1/r² — twice as far away, one quarter as strong.

{{figure:inverse-square}}

## Deriving g at the surface

{{deriv:g-from-universal-law}}

At height h above the surface the distance from the centre is R + h, so g(h) = GM/(R + h)² — already enough to see why astronauts in low orbit are not "beyond gravity": at 400 km up, g is still about 8.7 m s⁻², nearly 90% of its surface value. They float because they are in free fall, not because gravity has switched off.

## The gravitational constant

G is tiny — 6.67 × 10⁻¹¹ — which is why two ordinary masses attract far too weakly to feel. Measuring it was Cavendish's experiment, a torsion balance that detected the twist between two pairs of lead balls. Once G is known, the mass of the Earth follows from g = GM/R²: M = gR²/G ≈ 6 × 10²⁴ kg.
`
    },
    {
      id: "variation-of-g",
      topic: "Acceleration due to gravity and variation with altitude and depth",
      title: "How g changes with height and depth",
      body: `
## Above the surface

At height h, g(h) = GM/(R + h)² = g (R/(R + h))² = g (1 + h/R)⁻².

For h much smaller than R, the binomial approximation gives

= g(h) ≈ g (1 − 2h/R)

so g falls by about 2h/R — roughly 0.3% per kilometre near the surface.

## Below the surface

Inside the Earth, only the mass within the radius r contributes to the force — the shell above pulls equally in all directions and cancels. Assuming uniform density, the mass inside radius r is M(r) = M (r/R)³, so

= g(d) = g (1 − d/R)

where d is the depth below the surface. At the centre, d = R and g = 0; a body at the Earth's centre is weightless because the pull is equal in every direction.

## Comparison

| Position | Formula | Behaviour |
| Surface | g = GM/R² | Reference value, 9.8 m s⁻² |
| Height h (h ≪ R) | g ≈ g(1 − 2h/R) | Falls, roughly 2h/R |
| Height h (exact) | g = GM/(R + h)² | Falls as 1/(R + h)² |
| Depth d | g = g(1 − d/R) | Falls linearly to zero at centre |

## Earth's rotation (briefly)

The measured g at the equator is slightly less than GM/R² because part of gravity provides the centripetal acceleration of the rotating Earth. The effect is small — about 0.3% — and is not examined separately, but it is why g is least at the equator and greatest at the poles.

> At the top of Everest (h ≈ 8.8 km), g ≈ 9.8(1 − 2 × 8800/6.37 × 10⁶) ≈ 9.77 m s⁻² — a change of only 0.03 m s⁻², easily missed without the approximation.
`
    },
    {
      id: "potential",
      topic: "Gravitational potential energy and gravitational potential",
      title: "Potential energy and potential",
      body: `
## Why mgh is only an approximation

Near the surface we write U = mgh, but that implicitly takes the ground as zero potential energy and assumes g is constant. Both assumptions fail over planetary distances: g falls as 1/r², and there is no natural "ground" in space.

## Potential energy, zero at infinity

The work done by gravity in bringing a mass m from infinity to a distance r from mass M is −GMm/r, so the potential energy, defined as zero at infinity, is

= U = −GMm/r

The minus sign is essential and carries meaning: U is negative at any finite distance, rising toward zero as r → ∞. A bound system — the Earth and the Moon, or a satellite and Earth — has negative total energy, and energy must be supplied to break it apart.

## Gravitational potential

The **gravitational potential** V at a point is the potential energy per unit mass:

= V = −GM/r

V is a scalar field: it has a value at every point around a mass, and no direction. Potential difference is what matters physically — moving a mass between two points changes its potential energy by mΔV.

## Field and potential are related

The field points in the direction of decreasing potential:

= g = −dV/dr

For V = −GM/r, dV/dr = GM/r², so g = −GM/r² — the minus sign means the field points inward, toward decreasing r, matching the inverse-square law above.

>> **Zero choice matters only through differences.** Choosing U = 0 at infinity is conventional; choosing U = 0 at the surface gives U = −GMm(1/r − 1/R), which reduces to mgh near the surface. The physics — forces, speeds, energy differences — is identical either way.
`
    },
    {
      id: "escape-speed",
      topic: "Escape speed",
      title: "Escape speed",
      body: `
## The idea

Escape speed is the minimum speed a body needs at the surface of a planet to reach infinity with zero speed remaining — never to fall back. It is a property of the planet alone; the escaping object's mass cancels.

{{deriv:escape-speed}}

= v_esc = √(2GM/R) = √(2gR)

For Earth: v_esc = √(2 × 9.8 × 6.37 × 10⁶) ≈ 11.2 km s⁻¹. For the Moon, with g = 1.6 m s⁻² and R = 1.74 × 10⁶ m, v_esc ≈ 2.4 km s⁻¹ — small enough that the Moon cannot hold an atmosphere.

## What it is not

Escape speed assumes no atmospheric drag and no further propulsion after launch. A real rocket climbs more slowly and burns fuel all the way, so its "effective" escape process is different; 11.2 km s⁻¹ is the idealised impulse value.

> Could you throw a cricket ball at escape speed? No — 11.2 km s⁻¹ is about 34 times the speed of sound, and no chemical propellant in a hand can come close. Rockets reach it by sustained thrust, not a single throw.

>> **Escape from where?** v_esc = √(2gR) uses the surface values of g and R. From higher up the escape speed is lower, since the body is already partway out of the potential well: v_esc(r) = √(2GM/r).
`
    },
    {
      id: "orbital-velocity",
      topic: "Orbital velocity of a satellite",
      title: "Orbital velocity and the period",
      body: `
## A satellite is in free fall

A satellite circles the Earth because it keeps falling toward the centre while moving sideways fast enough to keep missing. Gravity supplies the centripetal force:

= GMm/r² = mv²/r

so

= v_orb = √(GM/r)

The satellite's own mass cancels: at the same radius, a 1 kg cubesat and a 1000 kg communications satellite have identical orbital speeds.

{{figure:satellite-orbit}}
{{deriv:orbital-velocity-and-energy}}

## Period of the orbit

The time for one revolution is the circumference divided by the speed:

= T = 2πr/v = 2π√(r³/GM)

This is Kepler's third law for a circular orbit, now derived from Newton's law. For a satellite close to Earth's surface (r ≈ R), T ≈ 2π√(R/g) ≈ 85 minutes.

## Geostationary satellites

A geostationary satellite stays above the same point on the equator, so its period is exactly 24 hours (more precisely, one sidereal day, 86164 s). Solving T = 2π√(r³/GM) for r gives

= r ≈ 4.22 × 10⁷ m from Earth's centre, or about 35 800 km above the equator.

That altitude is fixed — a geostationary satellite cannot be placed at any other height. It is why satellite dishes for TV can be permanently pointed at one spot in the sky.

>> **Height vs radius.** Orbital formulas use r, the distance from Earth's centre, not the height above the surface. A satellite "at 400 km" has r = R + 400 km, and using 400 km as r is a common error.
`
    },
    {
      id: "satellite-energy",
      topic: "Energy of an orbiting satellite",
      title: "Energy of a satellite",
      body: `
## Kinetic, potential and total energy

For a satellite of mass m in a circular orbit of radius r:

= K = ½mv² = GMm/2r
= U = −GMm/r
= E = K + U = −GMm/2r

{{deriv:orbital-velocity-and-energy}}

The total energy is negative — the satellite is **bound** to Earth. To make it escape, energy equal to GMm/2r must be supplied, bringing the total to zero. Interestingly, that energy is exactly the kinetic energy the satellite already has in orbit.

| Quantity | Expression | Sign |
| Kinetic energy | GMm/2r | positive |
| Potential energy | −GMm/r | negative |
| Total energy | −GMm/2r | negative (bound) |

## Bound and unbound

- **E < 0**: bound orbit — ellipse or circle. The satellite cannot escape without extra energy.
- **E = 0**: parabolic trajectory — just escapes, reaching infinity with zero speed.
- **E > 0**: hyperbolic trajectory — escapes with speed left over.

## Energy and orbit size

A larger orbit has less negative total energy (−GMm/2r grows toward zero as r grows), so moving a satellite to a higher orbit requires adding energy — rockets fire to climb. Paradoxically, the satellite moves more slowly in the higher orbit (v ∝ 1/√r) even though energy was added: most of the added energy went into potential energy, not kinetic.

> The International Space Station orbits at about 400 km, so r ≈ 6770 km. Its speed is √(GM/r) ≈ 7.7 km s⁻¹, its period about 93 minutes, and its total energy per kilogram is −GM/2r ≈ −59 MJ kg⁻¹. Raising it by 100 km would need roughly 9 MJ per kilogram of added energy.
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Kepler's third law
Q: Mars orbits the Sun at a semi-major axis of 2.28 × 10¹¹ m. Earth's is 1.50 × 10¹¹ m and its period is 1 year. Estimate Mars's period.
S: Kepler III: T_Mars/T_Earth = (a_Mars/a_Earth)^{3/2}.
S: (2.28/1.50)^{3/2} = (1.52)^{1.5} ≈ 1.87.
A: About 1.87 years — close to the true 1.88 years.
C: The ratio form avoids needing G or the Sun's mass.
\`\`\`

\`\`\`ex
Example 2 · g at height
Q: Find g at an altitude of 400 km (ISS height). Take R = 6400 km, g = 9.8 m s⁻².
S: g(h) = g(R/(R + h))² = 9.8 × (6400/6800)².
S: 6400/6800 = 0.941, squared = 0.886.
A: g ≈ 8.7 m s⁻² — about 89% of the surface value.
C: Astronauts are weightless because they are in continuous free fall, not because gravity is absent.
\`\`\`

\`\`\`ex
Example 3 · Escape speed of the Moon
Q: The Moon has g = 1.6 m s⁻² and R = 1740 km. Find its escape speed.
S: v_esc = √(2gR) = √(2 × 1.6 × 1.74 × 10⁶).
S: 2 × 1.6 × 1.74 × 10⁶ = 5.57 × 10⁶, so v ≈ 2360 m s⁻¹.
A: About 2.4 km s⁻¹.
C: Far below Earth's 11.2 km s⁻¹, so the Moon cannot retain an atmosphere.
\`\`\`

\`\`\`ex
Example 4 · Orbital speed and period
Q: A satellite orbits at r = 7.0 × 10⁶ m from Earth's centre. Take GM = 3.99 × 10¹⁴ m³ s⁻². Find its speed and period.
S: v = √(GM/r) = √(3.99 × 10¹⁴/7.0 × 10⁶) = √(5.70 × 10⁷) = 7.55 × 10³ m s⁻¹.
S: T = 2πr/v = 2π × 7.0 × 10⁶/7.55 × 10³ = 5.82 × 10³ s.
A: v ≈ 7.55 km s⁻¹, T ≈ 97 minutes.
C: Low-Earth-orbit satellites circle in about 90 minutes.
\`\`\`

\`\`\`ex
Example 5 · Energy to move to a higher orbit
Q: A 500 kg satellite moves from r = 7.0 × 10⁶ m to r = 8.0 × 10⁶ m. Find the change in its total energy.
S: E = −GMm/2r. At r₁: E₁ = −(3.99 × 10¹⁴)(500)/(2 × 7.0 × 10⁶) = −1.43 × 10¹⁰ J.
S: At r₂: E₂ = −(3.99 × 10¹⁴)(500)/(2 × 8.0 × 10⁶) = −1.25 × 10¹⁰ J.
A: ΔE = E₂ − E₁ = +1.8 × 10⁹ J — energy must be supplied to climb.
C: The higher orbit is less tightly bound (less negative), so energy is needed.
\`\`\`

\`\`\`ex
Example 6 · Projectile versus escape
Q: A body is projected upward at 8 km s⁻¹ from Earth's surface. Will it escape?
S: Escape speed is 11.2 km s⁻¹; 8 km s⁻¹ is below it.
A: No — it will rise, slow, and fall back (ignoring air resistance).
C: Since v < v_esc, its total energy is negative and it remains bound.
\`\`\`

\`\`\`ex
Example 7 · Depth inside Earth
Q: Assuming uniform density, what is g at a depth of 1000 km? Take g = 9.8 m s⁻², R = 6400 km.
S: g(d) = g(1 − d/R) = 9.8 × (1 − 1000/6400) = 9.8 × 0.844.
A: g ≈ 8.27 m s⁻².
C: Below the surface g falls linearly; at the centre it would be zero.
\`\`\`

\`\`\`ex
Example 8 · Potential difference
Q: A 2 kg mass is moved from r = 1.4 × 10⁷ m to r = 2.8 × 10⁷ m from Earth's centre. Find the change in potential energy. Take GM = 3.99 × 10¹⁴.
S: ΔU = GMm(1/r₁ − 1/r₂) (work done against gravity).
S: GMm = 3.99 × 10¹⁴ × 2 = 7.98 × 10¹⁴; (1/r₁ − 1/r₂) = (1/1.4 − 1/2.8) × 10⁻⁷ = 0.357 × 10⁻⁷.
S: ΔU = 7.98 × 10¹⁴ × 3.57 × 10⁻⁸ ≈ 2.85 × 10⁷ J.
A: About 2.85 × 10⁷ J, positive — energy is needed to move outward.
C: Moving outward always requires positive work against gravity.
\`\`\`
`
    }
  ],

  formulas: [
    ["F = Gm₁m₂/r²", "Newton's law of universal gravitation."],
    ["E_g = Gm/r²", "Gravitational field strength at distance r."],
    ["g = GM/R²", "Acceleration due to gravity at a planet's surface."],
    ["g(h) ≈ g(1 − 2h/R)", "g at small height h above the surface."],
    ["g(d) = g(1 − d/R)", "g at depth d below the surface (uniform density)."],
    ["U = −GMm/r", "Gravitational potential energy, zero at infinity."],
    ["V = −GM/r", "Gravitational potential (potential energy per unit mass)."],
    ["g = −dV/dr", "Field points toward decreasing potential."],
    ["v_esc = √(2GM/R) = √(2gR)", "Escape speed from a planet's surface."],
    ["v_orb = √(GM/r)", "Orbital speed in a circular orbit of radius r."],
    ["T = 2π√(r³/GM)", "Period of a satellite (Kepler's third law for circles)."],
    ["T² = (4π²/GM)a³", "Kepler's third law for elliptical orbits."],
    ["E = −GMm/2r", "Total energy of a satellite in a circular orbit."]
  ],

  mistakes: [
    "Forgetting the minus sign in U = −GMm/r and V = −GM/r.",
    "Using height h instead of radius r = R + h in orbital formulas.",
    "Assuming g is the same at all heights and depths.",
    "Confusing escape speed with orbital speed — escape is √2 times orbital at the same radius.",
    "Taking potential energy zero at the surface instead of infinity for planetary-scale problems.",
    "Thinking a satellite is beyond gravity — it is in continuous free fall.",
    "Using mgh for large height differences where g varies.",
    "Forgetting that the satellite's mass cancels in v_orb and T.",
    "Applying Kepler's third law to moons of different planets without using the central mass M.",
    "Believing a higher orbit means a faster satellite — v actually falls as 1/√r."
  ],

  summary: [
    "Every mass attracts every other mass with F = Gm₁m₂/r² — the same law for apples and planets.",
    "The gravitational field is E_g = Gm/r² and weakens as the inverse square of distance.",
    "Surface gravity is g = GM/R²; it falls with height as g(h) ≈ g(1 − 2h/R) and with depth as g(d) = g(1 − d/R).",
    "Gravitational potential energy is U = −GMm/r with zero at infinity, so bound systems have negative energy.",
    "Gravitational potential is V = −GM/r, and g = −dV/dr.",
    "Escape speed is v_esc = √(2GM/R) = √(2gR) — about 11.2 km s⁻¹ for Earth.",
    "A satellite in a circular orbit has v_orb = √(GM/r) and period T = 2π√(r³/GM).",
    "Geostationary satellites orbit at about 35 800 km above the equator with a 24-hour period.",
    "A satellite's total energy is E = −GMm/2r, negative for a bound orbit.",
    "Kepler's third law, T² ∝ a³, follows from Newton's gravitation for any central mass."
  ],

  quiz: [
    {
      q: "If the distance between two masses is doubled, the gravitational force between them becomes",
      options: ["twice as strong", "half as strong", "one quarter as strong", "unchanged"],
      correct: 2,
      why: "F = Gm₁m₂/r², so doubling r divides F by 4. The inverse-square dependence is the whole point."
    },
    {
      q: "The acceleration due to gravity at height h above Earth (h ≪ R) is approximately",
      options: ["g(1 + 2h/R)", "g(1 − 2h/R)", "g(1 − h/R)", "g(1 + h/R)"],
      correct: 1,
      why: "g(h) = GM/(R + h)² = g(1 + h/R)⁻² ≈ g(1 − 2h/R) for h ≪ R."
    },
    {
      q: "The gravitational potential energy of a mass m at distance r from a planet, with zero at infinity, is",
      options: ["+GMm/r", "−GMm/r", "mgh", "zero"],
      correct: 1,
      why: "U = −GMm/r is negative at any finite distance and rises to zero at infinity; the minus sign marks a bound system."
    },
    {
      q: "Escape speed from a planet's surface is",
      options: ["√(GM/R)", "√(2GM/R)", "√(GM/2R)", "√(gR)"],
      correct: 1,
      why: "Energy conservation from the surface to infinity gives ½mv² = GMm/R, so v = √(2GM/R) = √(2gR)."
    },
    {
      q: "A satellite in a higher circular orbit moves",
      options: ["faster", "slower", "at the same speed", "it depends on its mass"],
      correct: 1,
      why: "v_orb = √(GM/r), so speed falls as 1/√r with radius; the satellite's mass cancels entirely."
    }
  ]
};
