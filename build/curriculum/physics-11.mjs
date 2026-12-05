export const chapter = {
  id: "physics-11",
  subject: "physics",
  title: "Thermodynamics",
  intro:
    "Thermodynamics is the study of heat, work and the energy transformations that govern engines, refrigerators and the behaviour of gases. It leaves individual molecules behind and deals with bulk systems — pressure, volume, temperature and internal energy — linked by a small set of powerful laws. The first law is conservation of energy; the second law sets the direction of every real process and caps the efficiency of any heat engine.",
  why:
    "Thermodynamics is one of the highest-yield chapters in Class XI physics: it introduces the first and second laws, state variables, isothermal and adiabatic processes, heat engines and the Carnot engine. Board papers mix definition questions, short derivations (first law, isothermal work, Carnot efficiency) and numericals on PV diagrams, efficiency and work done. The subtleties are sign conventions (work done by vs on a gas), the meaning of reversible vs irreversible, and that the second law is a statement of what cannot happen — not just a formula.",
  prereq: [
    "Heat, temperature and thermal equilibrium from Chapter 10 (Thermal Properties of Matter).",
    "Work, energy and conservation of energy from Chapter 5 — the first law is energy conservation applied to heat and work.",
    "Ideal gas equation PV = nRT and the meaning of pressure, volume and temperature from the kinetic theory strand.",
    "Comfort with logarithms (isothermal work) and powers of ratios (adiabatic relations).",
  ],
  objectives: [
    "State the zeroth law of thermodynamics and explain how it defines temperature.",
    "Distinguish heat, work and internal energy and use sign conventions consistently.",
    "State and apply the first law of thermodynamics: ΔQ = ΔU + ΔW.",
    "Describe thermodynamic state variables and the equation of state for an ideal gas, PV = nRT.",
    "Derive and use work done in an isothermal process, W = nRT ln(V₂/V₁).",
    "Derive and use the adiabatic relations PV^γ = constant and TV^(γ−1) = constant.",
    "State the Kelvin–Planck and Clausius forms of the second law.",
    "Describe heat engines and refrigerators and compute efficiency η = W/Q₁ = 1 − Q₂/Q₁.",
    "Derive the Carnot efficiency η = 1 − T₂/T₁ and explain why no engine is more efficient.",
    "Distinguish reversible and irreversible processes and interpret cyclic processes on a PV diagram.",
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for Thermodynamics lists: thermal equilibrium and definition of temperature (zeroth law); heat, work and internal energy; first law of thermodynamics; specific heat capacity; thermodynamic state variables and equation of state; thermodynamic processes — isothermal, adiabatic, quasi-static, cyclic; heat engines, refrigerators and heat pumps; second law of thermodynamics; reversible and irreversible processes; Carnot engine. All sections below follow the syllabus order; derivations are marked where expected, and sign conventions are stated explicitly.",
  readMinutes: 38,

  sections: [
    {
      id: "thermal-equilibrium",
      topic: "Thermal equilibrium and definition of temperature",
      title: "Thermal equilibrium and definition of temperature",
      body: `
## Thermal equilibrium

When two bodies at different temperatures are brought into thermal contact, heat flows from the hotter to the colder until both reach the same temperature. They are then said to be in **thermal equilibrium**: no net heat flows between them, and their temperatures are equal.

## Temperature

**Temperature** is the property that determines whether two bodies will be in thermal equilibrium when brought into contact. If two bodies are in thermal equilibrium, they have the same temperature; if not, heat flows from the higher-temperature body to the lower-temperature one.

A thermometer works because it reaches thermal equilibrium with the body whose temperature is being measured — the thermometer's reading then equals the body's temperature.

## Temperature scales

The Celsius scale fixes 0 °C at the ice point and 100 °C at the steam point of water at standard pressure. The kelvin scale is defined by

= T/K = t/°C + 273.15

with absolute zero at 0 K = −273.15 °C. Thermodynamic temperature (kelvin) is what appears in the gas laws and in the second law — never mix °C into those formulas.

>> **Temperature is an equilibrium concept.** A body not in thermal equilibrium internally (e.g. a rod with one end in a flame) does not have a single temperature until equilibrium is reached.
      `,
    },
    {
      id: "zeroth-law",
      topic: "Zeroth law of thermodynamics",
      title: "Zeroth law of thermodynamics",
      body: `
## Statement

The **zeroth law of thermodynamics** says:

If two systems A and B are each in thermal equilibrium with a third system C, then A and B are in thermal equilibrium with each other.

## Why it matters

The zeroth law justifies the very idea of temperature. System C plays the role of a thermometer: if the thermometer reads the same value when placed in contact with A and with B, then A and B are at the same temperature and no heat would flow between them. It is called the "zeroth" law because it underlies the first and second laws — it defines the temperature scale on which those laws are stated.

>> **The zeroth law is an assumption about nature,** not something derived from the other laws. Without it, there would be no basis for saying that a single number (temperature) tells us whether heat will flow.
      `,
    },
    {
      id: "heat-work-internal-energy",
      topic: "Heat, work and internal energy",
      title: "Heat, work and internal energy",
      body: `
## Internal energy

The **internal energy U** of a system is the total of the kinetic and potential energies of its molecules — random molecular motion, vibrations and intermolecular forces. It is a state function: it depends only on the current state (P, V, T), not on how the system got there. For an ideal gas, internal energy depends only on temperature.

## Heat

**Heat Q** is energy transferred between a system and its surroundings solely because of a temperature difference. Heat is energy in transit — like work, it is not "stored" in a body. Heat absorbed by the system is positive; heat released is negative.

## Work

**Work W** in thermodynamics is usually mechanical work done by or on a gas. When a gas expands from volume V₁ to V₂ against pressure P, it does work

= W = ∫ P dV

Work done **by** the gas is positive in the physics convention used here; work done **on** the gas is negative (compression).

>> **Heat and work are paths, not states.** A system does not "contain" heat or work; it contains internal energy. Heat and work describe how energy crosses the boundary — the same change in internal energy can be produced by different combinations of Q and W.
      `,
    },
    {
      id: "first-law",
      topic: "First law of thermodynamics",
      title: "First law of thermodynamics",
      body: `
## Statement

When heat Q is supplied to a system, part of it raises the internal energy by ΔU and the rest leaves as work W done by the system:

= ΔQ = ΔU + ΔW

This is the **first law of thermodynamics** — energy conservation for thermodynamic systems. Equivalently, ΔU = Q − W. Heat supplied and work done by the system are positive; heat released and work done on the system are negative.

{{deriv:first-law}}

{{figure:first-law-flow}}

## Consequences

- **Isolated system:** Q = 0 and W = 0, so ΔU = 0 — internal energy is constant.
- **Cyclic process:** the system returns to its initial state, so ΔU = 0 and Q = W — net heat absorbed equals net work done over the cycle.
- **Isothermal change of an ideal gas:** internal energy depends only on temperature, so ΔU = 0 and Q = W.
- **Adiabatic change:** Q = 0, so ΔU = −W — work done by the gas comes entirely from its internal energy, so the gas cools on expansion.

>> **Sign convention.** In this chapter W is work done *by* the system. Some texts use W as work done *on* the system and write ΔU = Q + W — the physics is identical; only the sign of W flips.
      `,
    },
    {
      id: "second-law",
      topic: "Second law of thermodynamics",
      title: "Second law of thermodynamics",
      body: `
## Why a second law is needed

The first law allows energy to flow either way as long as it is conserved — it does not forbid heat flowing from cold to hot, nor the complete conversion of heat into work. Experience says these one-way processes never happen spontaneously. The **second law** states the direction of real processes.

## Kelvin–Planck statement

No process is possible whose sole result is the complete conversion of heat absorbed from a single reservoir into work. A heat engine must always reject some heat to a colder reservoir — 100% efficiency is impossible.

## Clausius statement

No process is possible whose sole result is the transfer of heat from a colder body to a hotter body. Heat flows from hot to cold spontaneously; running a refrigerator needs external work.

## Heat engines and efficiency

A heat engine absorbs heat Q₁ from a hot reservoir, does work W, and rejects heat Q₂ to a cold reservoir. By the first law over a cycle, W = Q₁ − Q₂, so its efficiency is

= η = W/Q₁ = (Q₁ − Q₂)/Q₁ = 1 − Q₂/Q₁

Since Q₂ > 0 for any real engine, η < 1 — no heat engine is perfectly efficient.

## Carnot engine

A **Carnot engine** is an ideal reversible engine operating between two reservoirs at temperatures T₁ (hot) and T₂ (cold). It sets the maximum possible efficiency:

{{deriv:carnot-efficiency}}

{{figure:carnot-cycle}}

>> **The second law is about possibility.** A perpetual-motion machine of the second kind — an engine that extracts heat from the sea and converts it wholly to work — is not forbidden by energy conservation; it is forbidden by the second law.
      `,
    },
    {
      id: "state-variables",
      topic: "Thermodynamic state variables and equation of state",
      title: "Thermodynamic state variables and equation of state",
      body: `
## State variables

A system in thermal equilibrium is described by a small set of macroscopic **state variables**: pressure P, volume V, temperature T, and internal energy U. These have definite values in equilibrium and depend only on the state, not on the path taken to reach it.

State variables are either:
- **Extensive:** scale with system size (V, U, mass).
- **Intensive:** independent of system size (P, T, density).

## Equation of state

For a fixed amount of gas at equilibrium, P, V and T are related by an **equation of state**. For an ideal gas:

= PV = nRT = μRT

where n is the number of moles, R ≈ 8.314 J mol⁻¹ K⁻¹ is the universal gas constant, and μ is the number of moles (same symbol as n in many texts). On a PV diagram, each point (P, V) represents an equilibrium state, and a curve traced as the system changes is a **thermodynamic process**.

>> **Equilibrium only.** State variables are defined only when the system is in equilibrium — during a rapid explosion or free expansion, P and T may not be well defined at every instant.
      `,
    },
    {
      id: "processes",
      topic: "Isothermal and adiabatic processes",
      title: "Isothermal and adiabatic processes",
      body: `
## Isothermal process

In an **isothermal process** the temperature stays constant (T = constant, so ΔU = 0 for an ideal gas). From PV = nRT, at fixed T:

= PV = constant

This is Boyle's law. The work done by an ideal gas expanding isothermally from V₁ to V₂ is

{{deriv:isothermal-work}}

and since ΔU = 0, the heat absorbed equals the work done: Q = W.

## Adiabatic process

In an **adiabatic process** no heat enters or leaves the system (Q = 0). The first law gives ΔU = −W, so a gas doing work by expanding cools down (internal energy drops), and a gas being compressed heats up.

For an ideal gas undergoing a quasi-static adiabatic change:

= PV^γ = constant

where γ = C_p/C_v (> 1). Equivalent forms: TV^(γ−1) = constant and T^γ P^(1−γ) = constant.

{{figure:pv-diagram}}

Since γ > 1, an adiabat is steeper than an isotherm on a PV diagram.

>> **Quasi-static.** These relations assume the process is slow enough that the system passes through equilibrium states — sudden expansions or free expansions are not quasi-static and do not follow PV^γ = constant.
      `,
    },
    {
      id: "reversible-irreversible",
      topic: "Reversible and irreversible processes",
      title: "Reversible and irreversible processes",
      body: `
## Reversible process

A **reversible process** can be retraced in the opposite direction by infinitesimal changes, leaving no change in either the system or the surroundings. Conditions:
- The process must be quasi-static (system near equilibrium at every step).
- No dissipative forces (friction, viscosity, inelastic deformation).
- No heat transfer across a finite temperature difference.

No real process is perfectly reversible, but quasi-static processes approximate reversibility.

## Irreversible process

An **irreversible process** cannot be retraced without leaving changes somewhere. Examples:
- Free expansion of a gas into a vacuum (no work, no heat, but irreversible).
- Heat conduction from a hot body to a cold body (finite temperature difference).
- Friction, turbulence, uncontrolled chemical reactions.

Most natural processes are irreversible — this irreversibility is what gives time its direction in thermodynamics and limits engine efficiency.

>> **Reversible is an idealisation.** The Carnot engine is reversible and therefore the most efficient possible engine — real engines always have irreversibilities that lower their efficiency below the Carnot limit.
      `,
    },
    {
      id: "cyclic-processes",
      topic: "Cyclic processes",
      title: "Cyclic processes",
      body: `
## Cyclic process

A **cyclic process** returns the system to its initial state. Since internal energy is a state function, ΔU = 0 over a complete cycle. By the first law:

= Q_net = W_net

The net heat absorbed equals the net work done by the system over the cycle.

## PV diagram of a cycle

On a PV diagram, a cycle is a closed loop. The net work done by the system equals the area enclosed by the loop (positive if traversed clockwise — a heat engine; negative if anticlockwise — a refrigerator).

A heat engine cycle absorbs heat at high temperature, does work, rejects heat at low temperature. A refrigerator cycle uses work to pump heat from cold to hot.

>> **Every real cycle is irreversible** — friction, finite-temperature heat transfer and non-quasi-static steps make the actual work less than the ideal area enclosed, and real efficiency below the Carnot limit.
      `,
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · First law of thermodynamics
Q: 500 J of heat is supplied to a system and the system does 200 J of work on the surroundings. Find the change in internal energy.\nS: By the first law, ΔU = Q − W = 500 − 200 = 300 J.\nA: ΔU = +300 J — the internal energy increases by 300 J.\nC: W is positive because the system does work *on* the surroundings.\n\`\`\`\n\n\`\`\`ex\nExample 2 · Isothermal expansion work\nQ: 2 moles of an ideal gas expand isothermally at 300 K from 10 L to 20 L. Find the work done by the gas. Take R = 8.314 J mol⁻¹ K⁻¹.\nS: W = nRT ln(V₂/V₁) = 2 × 8.314 × 300 × ln(20/10) = 4988.4 × ln 2 ≈ 4988.4 × 0.693 ≈ 3457 J.\nA: W ≈ 3.46 kJ done by the gas.\nC: Since T is constant, ΔU = 0 and heat absorbed Q = W = 3.46 kJ.\n\`\`\`\n\n\`\`\`ex\nExample 3 · Adiabatic cooling\nQ: A monatomic ideal gas (γ = 5/3) expands adiabatically from 10 L at 300 K to 20 L. Find the final temperature.\nS: For an adiabatic process, T₁V₁^(γ−1) = T₂V₂^(γ−1), so T₂ = T₁(V₁/V₂)^(γ−1) = 300 × (10/20)^(2/3) = 300 × (0.5)^(0.667).\nS: (0.5)^(2/3) ≈ 0.630, so T₂ ≈ 300 × 0.630 ≈ 189 K.\nA: T₂ ≈ 189 K — the gas cools as it does work at the expense of internal energy.\nC: Q = 0 in an adiabatic process; the temperature drop measures the internal energy converted to work.\n\`\`\`\n\n\`\`\`ex\nExample 4 · Heat engine efficiency\nQ: A heat engine absorbs 8000 J of heat from a hot reservoir and rejects 6000 J to a cold reservoir per cycle. Find its efficiency and work output.\nS: W = Q₁ − Q₂ = 8000 − 6000 = 2000 J.\nS: η = W/Q₁ = 2000/8000 = 0.25.\nA: η = 25%; work output = 2000 J per cycle.\nC: Efficiency is always less than 100% because some heat must be rejected.\n\`\`\`\n\n\`\`\`ex\nExample 5 · Carnot engine efficiency\nQ: A Carnot engine operates between a hot reservoir at 500 K and a cold reservoir at 300 K. Find its maximum efficiency.\nS: η_Carnot = 1 − T₂/T₁ = 1 − 300/500 = 1 − 0.6 = 0.4.\nA: η = 40% — no engine operating between these temperatures can exceed this.\nC: Temperatures must be in kelvin; using °C gives the wrong result.\n\`\`\`\n\n\`\`\`ex\nExample 6 · Cyclic process net work\nQ: In a cyclic process, a gas absorbs 1500 J of heat in one part and rejects 900 J in another, with no other heat exchange. Find the net work done by the gas per cycle.\nS: Over a full cycle ΔU = 0, so Q_net = W_net.\nS: Q_net = 1500 − 900 = 600 J → W_net = 600 J.\nA: Net work done by the gas = 600 J per cycle.\nC: The net heat absorbed equals the net work done — the area enclosed on the PV diagram.\n\`\`\`\n\n\`\`\`ex\nExample 7 · Adiabatic compression\nQ: A diatomic gas (γ = 7/5) is compressed adiabatically from 4 atm, 10 L to 2.5 L. Find the final pressure.\nS: For an adiabatic process, P₁V₁^γ = P₂V₂^γ, so P₂ = P₁(V₁/V₂)^γ = 4 × (10/2.5)^(7/5) = 4 × 4^(1.4).\nS: 4^(1.4) ≈ 6.96, so P₂ ≈ 4 × 6.96 ≈ 27.8 atm.\nA: P₂ ≈ 27.8 atm — pressure rises more than in isothermal compression because the gas also heats up.\nC: γ > 1 makes the adiabat steeper than the isotherm on a PV diagram.\n\`\`\`\n\n\`\`\`ex\nExample 8 · Refrigerator coefficient\nQ: A refrigerator extracts 2000 J of heat from the cold compartment and consumes 500 J of work per cycle. Find the heat rejected to the room and the coefficient of performance.\nS: Heat rejected Q₂ = Q₁ + W = 2000 + 500 = 2500 J (energy conservation).\nS: COP = heat extracted / work input = 2000/500 = 4.\nA: Q_rejected = 2500 J; COP = 4.\nC: COP can exceed 1 — it is not an efficiency, so values above 100% are fine.\n\`\`\`\n      `,
    },
  ],

  formulas: [
    ["ΔQ = ΔU + ΔW", "First law of thermodynamics; W = work done by the system."],
    ["ΔU = Q − W", "First law rearranged; change in internal energy."],
    ["PV = nRT", "Ideal gas equation of state."],
    ["W = nRT ln(V₂/V₁)", "Work done in an isothermal process."],
    ["PV^γ = constant", "Adiabatic relation for an ideal gas."],
    ["TV^(γ−1) = constant", "Adiabatic relation in T and V."],
    ["γ = C_p/C_v", "Adiabatic index, ratio of molar heat capacities."],
    ["η = W/Q₁ = 1 − Q₂/Q₁", "Heat engine efficiency."],
    ["η_Carnot = 1 − T₂/T₁", "Carnot efficiency between reservoirs at T₁ and T₂."],
    ["COP = Q₂/W", "Refrigerator coefficient of performance."],
    ["T/K = t/°C + 273.15", "Celsius to kelvin conversion."],
    ["ΔU = 0 (cyclic)", "Internal energy change over a full cycle is zero."],
    ["Q_net = W_net", "Net heat equals net work over a cycle."]
  ],

  mistakes: [
    "Using °C instead of kelvin in the Carnot efficiency or gas laws — absolute temperature is required.",
    "Getting the sign of W wrong — be clear whether W is work done by or on the system.",
    "Thinking the first law lets heat flow from cold to hot — that is forbidden by the second law, not the first.",
    "Assuming a free expansion follows PV^γ = constant — it is not quasi-static, so adiabatic relations do not apply.",
    "Believing a heat engine can be 100% efficient — the second law caps efficiency at the Carnot limit.",
    "Confusing efficiency (≤ 1) with a refrigerator's COP (can exceed 1).",
    "Treating heat and internal energy as the same thing — heat is energy in transit; internal energy is stored.",
    "Forgetting that ΔU = 0 over any complete cycle, so Q_net = W_net.",
    "Using work done on the gas as positive when the chapter convention takes work done by the gas as positive.",
    "Assuming all natural processes are reversible — most are irreversible.",
  ],

  summary: [
    "Temperature is the property that determines thermal equilibrium; the zeroth law lets a thermometer measure it.",
    "Internal energy U is the stored molecular energy; heat Q and work W are energy in transit across the boundary.",
    "First law: ΔQ = ΔU + ΔW — energy conservation for thermodynamic systems.",
    "State variables P, V, T, U describe an equilibrium state; ideal gas: PV = nRT.",
    "Isothermal process: T constant, PV = constant, W = nRT ln(V₂/V₁), ΔU = 0.",
    "Adiabatic process: Q = 0, PV^γ = constant, γ = C_p/C_v; gas cools on expansion.",
    "Second law: heat flows hot→cold spontaneously; no engine converts heat wholly to work (Kelvin–Planck).",
    "Heat engine efficiency: η = W/Q₁ = 1 − Q₂/Q₁ < 1.",
    "Carnot efficiency: η = 1 − T₂/T₁ — the maximum possible between two reservoirs.",
    "Reversible processes are quasi-static with no dissipation; most natural processes are irreversible.",
    "Over a cycle ΔU = 0, so Q_net = W_net — net work equals the area enclosed on a PV diagram.",
  ],

  quiz: [
    {
      q: "The zeroth law of thermodynamics is the basis for defining",
      options: ["work", "heat", "temperature", "internal energy"],
      correct: 2,
      why: "The zeroth law lets us define temperature through thermal equilibrium with a thermometer."
    },
    {
      q: "In the first law ΔQ = ΔU + ΔW, W is taken as positive when it is work done",
      options: ["on the system", "by the system", "against friction", "by gravity"],
      correct: 1,
      why: "With this convention, W is work done by the system; work done on the system is negative."
    },
    {
      q: "For an isothermal change of an ideal gas, the change in internal energy is",
      options: ["positive", "negative", "zero", "equal to the work done"],
      correct: 2,
      why: "Internal energy of an ideal gas depends only on temperature, so ΔT = 0 means ΔU = 0."
    },
    {
      q: "No heat engine operating between two reservoirs can exceed the efficiency of a",
      options: ["steam engine", "diesel engine", "Carnot engine", "petrol engine"],
      correct: 2,
      why: "The Carnot engine is reversible and sets the maximum efficiency η = 1 − T₂/T₁."
    },
    {
      q: "Over a complete cyclic process, the change in internal energy is",
      options: ["positive", "negative", "zero", "equal to the net work"],
      correct: 2,
      why: "Internal energy is a state function, so it returns to its initial value — ΔU = 0 over a cycle."
    }
  ]
};
