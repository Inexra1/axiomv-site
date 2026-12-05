export const chapter = {
  id: "physics-10",
  subject: "physics",
  title: "Thermal Properties of Matter",
  intro:
    "Heat is energy on the move, and temperature is how we measure a body's tendency to give it up or take it in. This chapter leaves mechanics behind and looks at what happens when bodies get hotter or colder: solids expand on heating, water behaves oddly near freezing, ice melts and water boils without changing temperature, and heat travels by conduction, convection and radiation. The Sun reaches us across empty space by radiation alone — a reminder that not everything needs a medium.",
  why:
    "Thermal properties is one of the most application-rich chapters in Class XI physics: expansion joints in bridges, mercury thermometers, specific heat and calorimetry, latent heat in refrigeration, conduction in cooking utensils, convection in weather, radiation from the Sun and stars. The Board paper mixes definition questions, short derivations (linear expansion, heat conduction rate, Newton's law of cooling, Wien's and Stefan's laws) and numericals. The trickiest part is keeping the assumptions straight — calorimetry assumes no heat loss to surroundings; Wien's and Stefan's laws apply to blackbodies; Newton's law of cooling needs a small temperature difference.",
  prereq: [
    "Temperature and heat as concepts from earlier science classes (no formal prior exposure assumed).",
    "Work, energy and conservation of energy from Chapter 5 — calorimetry is energy conservation with heat.",
    "Basic graphs and the meaning of a slope (for cooling curves and expansion graphs).",
    "Comfort with powers of ten and scientific notation (specific heats and Stefan's constant span wide ranges)."
  ],
  objectives: [
    "Distinguish heat from temperature and relate temperature to the average kinetic energy of molecules.",
    "Define linear, area and volume expansion coefficients and compute expansion of solids and liquids.",
    "Explain the anomalous expansion of water and its consequences (ice floats, lakes freeze from the top).",
    "Define specific heat capacity and molar heat capacities C_p and C_v, and use calorimetry (heat lost = heat gained).",
    "Define latent heat of fusion and vaporisation and compute heat involved in change of state.",
    "Describe conduction, convection and radiation, and give everyday examples of each.",
    "Use the rate of heat conduction H = kA(θ₁ − θ₂)/d and define thermal conductivity.",
    "Explain blackbody radiation qualitatively and use Wien's displacement law and Stefan's law.",
    "Apply Newton's law of cooling for small temperature differences."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Physics syllabus for Thermal Properties of Matter lists: heat and temperature; thermal expansion of solids, liquids and gases; anomalous expansion of water; specific heat capacity; C_p and C_v; calorimetry; change of state and latent heat; heat transfer — conduction, convection and radiation; thermal conductivity; blackbody radiation (qualitative); Wien's displacement law and Stefan's law. All nine topics below follow the syllabus order; derivations are marked where expected, and the validity limits (small ΔT for cooling, blackbody for Wien/Stefan, no heat loss for calorimetry) are stated explicitly.",
  readMinutes: 36,

  sections: [
    {
      id: "heat-temperature",
      topic: "Heat and temperature",
      title: "Heat and temperature",
      body: `
## Heat and temperature are different

**Heat** is energy transferred between bodies because of a temperature difference — it is energy in transit, measured in joules. **Temperature** is the degree of hotness or coldness of a body, measured in kelvin (K) or °C, and it determines the direction of heat flow: heat flows from higher temperature to lower temperature.

Microscopically, temperature measures the average kinetic energy of the molecules of a body. Two bodies at the same temperature have molecules with the same average kinetic energy, even if one is a cup of water and the other is an ocean — the ocean has far more heat energy because it has far more molecules.

## Thermal equilibrium

If two bodies at different temperatures are brought into contact, heat flows from the hotter to the colder until both reach the same temperature. They are then in **thermal equilibrium**, and the zeroth law of thermodynamics says: if two bodies are each in thermal equilibrium with a third body, they are in thermal equilibrium with each other. That is why a thermometer works — it reaches equilibrium with the body whose temperature we measure.

## Thermometers

A thermometer uses some temperature-dependent property: the expansion of mercury or alcohol, the change in electrical resistance, or the pressure of a gas at constant volume. The Celsius scale defines 0 °C as the ice point and 100 °C as the steam point of water at standard pressure, divided into 100 equal degrees. The kelvin scale is T/K = t/°C + 273.15, with absolute zero (0 K = −273.15 °C) as its zero — the temperature at which molecular motion would cease.

>> **Heat is not "contained" in a body.** A body contains internal energy; heat is what crosses its boundary when the temperature differs from the surroundings. Saying "a body contains heat" is like saying a bank account contains a transfer.
`
    },
    {
      id: "thermal-expansion",
      topic: "Thermal expansion of solids, liquids and gases",
      title: "Thermal expansion",
      body: `
## Expansion of solids

When a solid is heated, its atoms vibrate more strongly and settle slightly further apart on average, so the body expands. For a small temperature rise ΔT, the fractional increase in length is proportional to ΔT:

= ΔL/L₀ = αΔT

where α is the **coefficient of linear expansion**. The new length is

= L = L₀(1 + αΔT)

{{deriv:linear-expansion}}

Area expansion is approximately ΔA/A₀ = 2αΔT and volume expansion ΔV/V₀ = 3αΔT, since each linear dimension expands by αΔT. Typical values: steel α ≈ 1.2 × 10⁻⁵ K⁻¹, copper ≈ 1.7 × 10⁻⁵ K⁻¹, aluminium ≈ 2.4 × 10⁻⁵ K⁻¹, invar ≈ 1 × 10⁻⁶ K⁻¹ (almost no expansion — used in pendulums and measuring tapes).

{{figure:linear-expansion}}

## Liquids and gases

Liquids expand more than solids for the same temperature rise, and their volume expansion coefficient γ is defined by ΔV/V₀ = γΔT. Gases expand much more — and crucially, a gas's expansion depends on whether pressure or volume is held constant, which leads to C_p and C_v later.

>> **Expansion joints.** Rails, bridges and pipelines are built with gaps because a 30 m steel rail heated by 30 K expands by about 0.36 mm — small, but enough to buckle without gaps. A steel tape measure that reads correctly at 20 °C will read too short on a hot day (the tape itself expanded).
`
    },
    {
      id: "anomalous-water",
      topic: "Anomalous expansion of water",
      title: "Anomalous expansion of water",
      body: `
## Water behaves differently

Most substances expand on heating and contract on cooling. Water is anomalous: it contracts on heating from 0 °C to 4 °C, reaching maximum density at about 4 °C, and expands only above 4 °C. Below 4 °C, cooling water becomes denser and sinks; above 4 °C, cooling water becomes less dense and stays on top.

## Consequences

- **Ice floats:** as water cools below 4 °C it expands, so ice is less dense than liquid water and floats. If ice sank, bodies of water would freeze from the bottom up.
- **Lakes freeze from the top:** in winter, the surface water cools to 4 °C and sinks until the whole lake is at 4 °C; further cooling makes the surface colder (and less dense), so it stays on top and freezes, while the water below stays at about 4 °C — fish survive the winter.

>> **The anomaly is why water pipes burst in winter:** freezing water expands as it turns to ice, and the expansion pressure can split the pipe.
`
    },
    {
      id: "specific-heat-calorimetry",
      topic: "Specific heat capacity and calorimetry",
      title: "Specific heat capacity and calorimetry",
      body: `
## Specific heat capacity

The **specific heat capacity** c of a substance is the heat needed to raise the temperature of unit mass by one degree:

= Q = mcΔT

or c = Q/(mΔT), with units J kg⁻¹ K⁻¹. Water has an unusually large c ≈ 4186 J kg⁻¹ K⁻¹ — it takes a lot of heat to warm water, which is why coastal climates are mild and why water is a good coolant.

## Molar heat capacities: C_p and C_v

For gases, the heat needed depends on whether the gas expands freely or is confined:

- **C_v** — molar heat capacity at constant volume: all heat goes into internal energy.
- **C_p** — molar heat capacity at constant pressure: some heat does expansion work, so C_p > C_v.

For an ideal gas, C_p − C_v = R (Mayer's relation). For a monatomic ideal gas, C_v = 3R/2 and C_p = 5R/2.

## Calorimetry

When two bodies at different temperatures are mixed in an insulated container, heat lost by the hot body equals heat gained by the cold body:

= heat lost = heat gained

assuming no heat is exchanged with the surroundings. If a change of state occurs, latent heat must be included (next section).

> A 0.2 kg copper block (c = 385 J kg⁻¹ K⁻¹) at 100 °C is dropped into 0.5 kg water (c = 4186 J kg⁻¹ K⁻¹) at 20 °C in an insulated cup. Final temperature T:
>
> Heat lost by copper = heat gained by water:
> 0.2 × 385 × (100 − T) = 0.5 × 4186 × (T − 20)
> 77(100 − T) = 2093(T − 20)
> 7700 − 77T = 2093T − 41860
> 49560 = 2170T → T ≈ 22.8 °C.

The water barely warms because of its large heat capacity — this is why adding a small hot object to a large body of water changes its temperature little.

>> **Calorimetry assumes a perfect insulator.** Any heat lost to the container or surroundings makes the experimental specific heat appear too large; a correction (water equivalent) is needed in real experiments.
`
    },
    {
      id: "change-of-state",
      topic: "Change of state and latent heat",
      title: "Change of state and latent heat",
      body: `
## Change of state

When a solid melts or a liquid boils, heat is supplied but the temperature does not change during the transition — the heat goes into breaking intermolecular bonds rather than raising molecular kinetic energy. This heat is called **latent heat** ("hidden heat").

## Latent heat

= Q = mL

where L is the latent heat per unit mass:

- **Latent heat of fusion** L_f: solid → liquid (ice → water at 0 °C): L_f ≈ 3.36 × 10⁵ J kg⁻¹ for ice.
- **Latent heat of vaporisation** L_v: liquid → vapour (water → steam at 100 °C): L_v ≈ 2.26 × 10⁶ J kg⁻¹ for water — about seven times larger than L_f, because separating molecules into a gas requires much more work against atmospheric pressure.

Latent heat is why burns from steam are worse than burns from boiling water at the same temperature: steam releases its latent heat as it condenses on the skin.

## Cooling curves

A graph of temperature against time during cooling shows plateaus at the melting and boiling points, where temperature stays constant while latent heat is lost. The length of the plateau measures the mass and latent heat.

>> **Evaporation vs boiling.** Evaporation occurs at the surface at any temperature; boiling occurs throughout the liquid at the boiling point when vapour pressure equals atmospheric pressure. Boiling needs latent heat supplied continuously.
`
    },
    {
      id: "heat-transfer-modes",
      topic: "Conduction, convection and radiation",
      title: "Conduction, convection and radiation",
      body: `
## Three modes of heat transfer

Heat travels in three ways:

- **Conduction:** heat passes through a material by molecular collisions, without any bulk motion of the material. Metals conduct well; wood and air conduct poorly. A spoon handle gets hot in a hot soup — conduction.
- **Convection:** heat is carried by the bulk motion of a fluid — hot fluid rises, cold fluid sinks, setting up convection currents. Room heated by a radiator, sea breeze, convection in the atmosphere — convection.
- **Radiation:** heat travels as electromagnetic waves and needs no medium — it crosses the vacuum of space. The Sun warming the Earth, a fire warming your hands — radiation.

{{figure:heat-transfer}}

## Newton's law of cooling

For a body cooling in surroundings at constant temperature θ₀, when the temperature difference (θ − θ₀) is small, the rate of cooling is proportional to the temperature difference:

= dθ/dt = −k(θ − θ₀)

Integrating gives θ − θ₀ = (θ_initial − θ₀)e^(−kt): the temperature difference decays exponentially. A body cools faster when it is much hotter than its surroundings and slower as it approaches room temperature.

>> **Small difference only.** Newton's law of cooling is an approximation valid for small temperature differences (roughly below 30 °C) and still air. For large differences, radiation dominates and the law fails.
`
    },
    {
      id: "thermal-conductivity",
      topic: "Thermal conductivity",
      title: "Thermal conductivity",
      body: `
## Rate of heat conduction

For a slab of area A, thickness d, with faces at θ₁ and θ₂, the steady rate of heat flow is

= H = dQ/dt = kA(θ₁ − θ₂)/d

{{deriv:thermal-conduction}}

where k is the **thermal conductivity**, units W m⁻¹ K⁻¹. Good conductors: copper ≈ 400, aluminium ≈ 200, steel ≈ 50. Poor conductors (insulators): wood ≈ 0.1, glass ≈ 1, air ≈ 0.024, wool ≈ 0.04.

## Thermal resistance

= R = d/(kA), and H = (θ₁ − θ₂)/R

exactly like electric current I = V/R. Layers in series add their resistances — that is why double glazing works: two glass panes with a trapped air layer (low k) give much higher resistance than a single pane.

## Conductors vs insulators

Cooking utensils are metal (high k) to spread heat quickly; handles are wood or plastic (low k) to stay cool; houses use insulation (low k) to cut heating bills; a woollen blanket keeps you warm because trapped air in the fibres has very low k.

>> **Steady state matters.** H = kA(θ₁ − θ₂)/d applies only after temperatures at every point have settled and no longer change with time. While the slab is still warming up, the rate changes.
`
    },
    {
      id: "radiation",
      topic: "Blackbody radiation and thermal radiation laws",
      title: "Blackbody radiation",
      body: `
## Blackbody radiation

A **blackbody** absorbs all radiation falling on it and, at temperature T, emits a spectrum depending only on T — not on its material. Real bodies are approximated by blackbodies with an emissivity e (0 < e < 1): actual power = e × blackbody power.

The emitted spectrum rises to a peak at wavelength λ_max and falls on either side. As T rises, the whole spectrum shifts to shorter wavelengths and grows enormously — a hot object first glows dull red, then bright red, then white.

{{figure:blackbody}}

## Qualitative picture

- Low temperature: mostly infrared (felt as heat, not seen).
- ~1000 K: dull red glow.
- ~3000 K: yellow-white (incandescent bulb filament).
- ~6000 K (Sun): peak in the visible, bluish-white.

A good absorber is a good emitter at the same temperature — a blackened surface radiates and absorbs better than a shiny one. That is why radiators are often painted black and why a shiny thermos flask radiates poorly.

>> **Blackbody radiation is qualitative in this syllabus.** The spectrum shape (Planck's law) is not required — only Wien's displacement law and Stefan's law quantitatively (next section).
`
    },
    {
      id: "wien-stefan",
      topic: "Wien's displacement law and Stefan's law",
      title: "Wien's and Stefan's laws",
      body: `
## Wien's displacement law

The wavelength at which the blackbody spectrum peaks is inversely proportional to temperature:

= λ_max T = b

with b ≈ 2.9 × 10⁻³ m K. As T rises, λ_max falls — hotter bodies peak at shorter (bluer) wavelengths.

## Stefan's law

The total power radiated per unit area of a blackbody is proportional to the fourth power of its absolute temperature:

= P = σT⁴

with σ ≈ 5.67 × 10⁻⁸ W m⁻² K⁻⁴. For a real body: P = eσAT⁴ where e is emissivity and A is surface area.

{{deriv:wien-stefan}}

## Consequences

- Doubling T increases radiated power per unit area by 2⁴ = 16 times — small temperature changes matter enormously.
- The Sun (T ≈ 5800 K) radiates about 6.3 × 10⁷ W m⁻²; Earth (T ≈ 288 K) radiates only about 390 W m⁻² — Earth loses energy far more slowly, which is why it does not cool to space overnight.
- A clear night cools the ground faster than a cloudy night: clouds absorb and re-radiate infrared back to the ground (high effective emissivity of the cloudy sky).

>> **Absolute temperature.** Stefan's law uses T in kelvin — using °C gives nonsense (and negative "power" below 0 °C).
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Linear expansion of a steel rail
Q: A steel rail of length 10 m at 20 °C is heated to 45 °C. Take α_steel = 1.2 × 10⁻⁵ K⁻¹. Find the expansion and the new length.
S: ΔT = 45 − 20 = 25 K.
S: ΔL = αL₀ΔT = 1.2 × 10⁻⁵ × 10 × 25 = 3.0 × 10⁻³ m.
A: Expansion = 3.0 mm; new length = 10.003 m.
C: Small in absolute terms, but rails need expansion gaps to avoid buckling.
\`\`\`

\`\`\`ex
Example 2 · Specific heat and calorimetry
Q: A 0.3 kg iron block (c = 470 J kg⁻¹ K⁻¹) at 150 °C is dropped into 0.4 kg water (c = 4186 J kg⁻¹ K⁻¹) at 25 °C in an insulated container. Find the final temperature.
S: Heat lost by iron = heat gained by water: 0.3 × 470 × (150 − T) = 0.4 × 4186 × (T − 25).
S: 141(150 − T) = 1674.4(T − 25) → 21150 − 141T = 1674.4T − 41860.
S: 63010 = 1815.4T → T ≈ 34.7 °C.
A: Final temperature ≈ 34.7 °C — the water warms only ~10 °C because of its large heat capacity.
C: The container's heat capacity is neglected (ideal calorimetry).
\`\`\`

\`\`\`ex
Example 3 · Latent heat of steam
Q: Steam at 100 °C is passed into 0.5 kg water at 20 °C until the water reaches 40 °C. Find the mass of steam condensed. Take L_v = 2.26 × 10⁶ J kg⁻¹, c_water = 4186 J kg⁻¹ K⁻¹.
S: Heat gained by water = 0.5 × 4186 × (40 − 20) = 41860 J.
S: Heat released by steam = mL_v + mc(100 − 40) = m(2.26 × 10⁶ + 4186 × 60).
S: m(2.26 × 10⁶ + 2.51 × 10⁵) = 41860 → m × 2.51 × 10⁶ ≈ 41860 → m ≈ 0.0167 kg.
A: About 17 g of steam condensed.
C: Most of the heat released is the latent heat (cooling the condensed water from 100 to 40 contributes little).
\`\`\`

\`\`\`ex
Example 4 · Heat conduction through a wall
Q: A wall of area 20 m² and thickness 0.2 m has inner surface at 25 °C and outer at 5 °C. Take k = 0.8 W m⁻¹ K⁻¹ (brick). Find the rate of heat loss.
S: H = kA(θ₁ − θ₂)/d = 0.8 × 20 × (25 − 5)/0.2 = 0.8 × 20 × 100 = 1600 W.
A: Heat loss = 1.6 kW.
C: Doubling the thickness halves the heat loss — insulation works.
\`\`\`

\`\`\`ex
Example 5 · Newton's law of cooling
Q: A body cools from 70 °C to 50 °C in 10 minutes in surroundings at 20 °C. Estimate the time to cool from 50 °C to 30 °C.
S: Approximate using average excess temperature. First interval: average excess = ((70 − 20) + (50 − 20))/2 = 40 °C, drop 20 °C in 10 min → k ≈ 20/(10 × 40) = 0.05 min⁻¹.
S: Second interval: average excess = ((50 − 20) + (30 − 20))/2 = 25 °C, drop 20 °C → t = 20/(0.05 × 25) = 16 min.
A: About 16 minutes — longer, because the temperature difference driving the cooling is smaller.
C: Newton's law applies only for small temperature differences; this is an estimate.
\`\`\`

\`\`\`ex
Example 6 · Wien's displacement law
Q: The Sun's surface temperature is about 5800 K. Find the wavelength at which its spectrum peaks. Take b = 2.9 × 10⁻³ m K.
S: λ_max = b/T = 2.9 × 10⁻³/5800 ≈ 5.0 × 10⁻⁷ m = 500 nm.
A: λ_max ≈ 500 nm — in the green part of the visible spectrum.
C: The Sun looks white because it emits across the visible range, not just at the peak.
\`\`\`

\`\`\`ex
Example 7 · Stefan's law
Q: A blackbody at 1000 K radiates per unit area at what rate? Take σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴. How does this change at 2000 K?
S: P = σT⁴ = 5.67 × 10⁻⁸ × (1000)⁴ = 5.67 × 10⁴ W m⁻².
S: At 2000 K, P = σ(2000)⁴ = 16 × 5.67 × 10⁴ = 9.1 × 10⁵ W m⁻².
A: 5.67 × 10⁴ W m⁻² at 1000 K; 16 times larger at 2000 K.
C: The T⁴ dependence makes radiative losses dominate at high temperatures.
\`\`\`

\`\`\`ex
Example 8 · Radiative power of a real body
Q: A blackened metal sphere of radius 5 cm is at 500 K with emissivity e = 0.9. Find its total radiated power. Take σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.
S: Area A = 4πr² = 4π(0.05)² = 3.14 × 10⁻² m².
S: P = eσAT⁴ = 0.9 × 5.67 × 10⁻⁸ × 3.14 × 10⁻² × (500)⁴.
S: (500)⁴ = 6.25 × 10¹⁰, so P ≈ 0.9 × 5.67 × 10⁻⁸ × 3.14 × 10⁻² × 6.25 × 10¹⁰ ≈ 100 W.
A: About 100 W.
C: The small area limits the power even at 500 K — radiative cooling of small objects is slow.
\`\`\`
`
    }
  ],

  formulas: [
    ["Q = mcΔT", "Heat needed to raise temperature; c = specific heat capacity."],
    ["C_p − C_v = R", "Mayer's relation for an ideal gas."],
    ["Q = mL", "Latent heat for change of state."],
    ["L_f(ice) ≈ 3.36 × 10⁵ J kg⁻¹", "Latent heat of fusion of ice."],
    ["L_v(water) ≈ 2.26 × 10⁶ J kg⁻¹", "Latent heat of vaporisation of water."],
    ["ΔL = αL₀ΔT", "Linear expansion; α = coefficient of linear expansion."],
    ["ΔV/V₀ = γΔT", "Volume expansion of liquids and gases."],
    ["H = kA(θ₁ − θ₂)/d", "Rate of heat conduction; k = thermal conductivity."],
    ["R = d/(kA)", "Thermal resistance; H = (θ₁ − θ₂)/R."],
    ["dθ/dt = −k(θ − θ₀)", "Newton's law of cooling, small temperature difference."],
    ["λ_max T = b", "Wien's displacement law; b ≈ 2.9 × 10⁻³ m K."],
    ["P = σT⁴", "Stefan's law; σ ≈ 5.67 × 10⁻⁸ W m⁻² K⁻⁴."],
    ["P = eσAT⁴", "Radiated power of a real body."],
    ["T/K = t/°C + 273.15", "Celsius to kelvin conversion."]
  ],

  mistakes: [
    "Confusing heat (joules, energy in transit) with temperature (kelvin, degree of hotness).",
    "Using °C instead of K in Stefan's law or Wien's law — absolute temperature is required.",
    "Forgetting latent heat when a change of state occurs in calorimetry.",
    "Assuming heat lost = heat gained without checking that the container is insulated (no heat loss to surroundings).",
    "Using diameter instead of radius in the area of a radiating sphere, P = eσ(4πr²)T⁴.",
    "Applying Newton's law of cooling for large temperature differences where radiation dominates.",
    "Believing water contracts on cooling all the way to 0 °C — it expands below 4 °C.",
    "Mixing up C_p and C_v for gases — C_p is larger because expansion work is done at constant pressure.",
    "Using thermal conductivity formula H = kA(θ₁ − θ₂)/d before the steady state is reached.",
    "Thinking conduction needs bulk motion of the material — that is convection; conduction is molecular."
  ],

  summary: [
    "Heat is energy transferred due to a temperature difference; temperature measures the average molecular kinetic energy.",
    "Two bodies in thermal contact reach the same temperature — thermal equilibrium — and a thermometer measures this.",
    "Solids expand on heating: ΔL = αL₀ΔT; liquids expand more (volume expansion γ); gases most of all.",
    "Water is anomalous: maximum density at about 4 °C, so ice floats and lakes freeze from the top.",
    "Specific heat capacity c: Q = mcΔT; water's c is large (4186 J kg⁻¹ K⁻¹), so it warms and cools slowly.",
    "For gases, C_p > C_v because expansion work is done at constant pressure; C_p − C_v = R.",
    "Calorimetry: heat lost = heat gained, assuming no heat loss to surroundings.",
    "Latent heat Q = mL is absorbed or released during change of state with no temperature change.",
    "Heat transfers by conduction (through solids), convection (fluid motion) and radiation (electromagnetic waves, no medium).",
    "Conduction rate H = kA(θ₁ − θ₂)/d; Newton's cooling dθ/dt = −k(θ − θ₀) for small differences.",
    "Wien's law λ_maxT = b; Stefan's law P = σT⁴ — radiated power grows as T⁴.",
    "A good absorber is a good emitter; emissivity e < 1 for real bodies."
  ],

  quiz: [
    {
      q: "Heat flows from a body at higher temperature to one at lower temperature until they reach",
      options: ["the same pressure", "thermal equilibrium", "the same volume", "absolute zero"],
      correct: 1,
      why: "Heat flow stops when both bodies are at the same temperature — thermal equilibrium."
    },
    {
      q: "Water has maximum density at about",
      options: ["0 °C", "4 °C", "10 °C", "100 °C"],
      correct: 1,
      why: "Water contracts on heating from 0 °C to 4 °C, so its density is greatest at about 4 °C."
    },
    {
      q: "During melting, the temperature of a crystalline solid",
      options: ["rises steadily", "falls steadily", "stays constant", "rises then falls"],
      correct: 2,
      why: "The supplied heat becomes latent heat of fusion; temperature stays constant during the change of state."
    },
    {
      q: "If a body's absolute temperature doubles, the power it radiates per unit area (Stefan's law) becomes",
      options: ["twice", "four times", "eight times", "sixteen times"],
      correct: 3,
      why: "P = σT⁴, so doubling T multiplies P by 2⁴ = 16."
    },
    {
      q: "Which mode of heat transfer needs no material medium?",
      options: ["conduction", "convection", "radiation", "all three"],
      correct: 2,
      why: "Radiation travels as electromagnetic waves and crosses the vacuum of space — conduction and convection need a medium."
    }
  ]
};
