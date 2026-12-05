export const chapter = {
  id: "chemistry-02",
  subject: "chemistry",
  title: "Structure of Atom",
  intro:
    "Everything in chemistry is decided by where electrons are and how tightly they are held. That sentence is the whole reason this chapter exists. Once you know an atom's electron arrangement you can predict its ionisation energy, its size, its bonding and much of its chemistry — and this chapter is where the arrangement stops being a diagram in a textbook and becomes something you can calculate. It also contains the moment chemistry broke with classical physics: the discovery that energy comes in lumps, that light behaves as particles, and that electrons behave as waves.",
  why:
    "Three of the next eight chapters of Class XI assume this one. Chemical bonding needs the orbital picture and the filling rules. Periodicity needs the concepts of effective nuclear charge, shielding and ionisation energy that are introduced here. Equilibrium and redox both depend on the electron as a counted particle. In the Board paper this chapter reliably carries numerical work — photon energies, spectral wavelengths, de Broglie wavelengths, quantum numbers and configurations — so it is one of the most predictable places to earn marks.",
  prereq: [
    "Atomic number, mass number, isotopes and ions, from the Class 9 structure of the atom.",
    "The idea that light has a wavelength, a frequency and a speed related by c = λν.",
    "Basic index laws, since quantum numbers and configurations use exponents.",
    "Simple trigonometry is not needed; basic algebra and unit conversion are."
  ],
  objectives: [
    "Describe the discovery of the electron, proton and neutron and their charges and masses.",
    "State the three types of radioactive emission and their behaviour, and use the discovery of isotopes to explain non-integral atomic masses.",
    "Use the dual nature of light: E = hν for a photon and the photoelectric equation for metal surfaces.",
    "Use the Bohr model to calculate energy levels, spectral wavelengths and ionisation energies of hydrogen.",
    "Explain why the Bohr model fails and what the de Broglie and Heisenberg relations add.",
    "Use the four quantum numbers, the Aufbau principle, Pauli's exclusion principle and Hund's rule to write configurations and predict unpaired electrons.",
    "Explain the shapes and relative energies of s, p, d and f orbitals.",
    "State the significance and the limitations of the quantum mechanical model of the atom."
  ],
  syllabusNote:
    "The CBSE 2026–27 Class XI Chemistry syllabus for Structure of Atom lists: discovery of electron, proton and neutron; atomic number, isotopes and isobars; Thomson's model and its limitations, Rutherford's model and its limitations; Bohr's model and its limitations; concept of shells and subshells; dual nature of matter and light; de Broglie relationship; Heisenberg uncertainty principle; concept of orbitals; quantum numbers, shapes of s, p and d orbitals; aufbau principle, Pauli's exclusion principle, Hund's rule of maximum multiplicity; electronic configuration of atoms and ions. " +
    "Two clarifications worth recording. The syllabus names the shapes of s, p and d orbitals but not f orbitals, so the f shapes are described here only in general terms and labelled as background. Also, the number of spectral lines produced by a given excitation is a standard exercise in Indian textbooks but is not named in the CBSE document; it is derived here from the Bohr model and marked accordingly, not presented as a listed topic.",
  readMinutes: 36,

  sections: [
    {
      id: "subatomic",
      topic: "Discovery of electron, proton and neutron; isotopes and isobars",
      title: "The electron, the proton, the neutron",
      body: `
Until the 1890s the atom was indivisible in practice as well as in name. Three experiments changed that, and each is worth knowing in enough detail to describe the apparatus and the conclusion.

## The electron: cathode rays

Discharge–tube experiments showed that a high voltage across a gas at low pressure produces rays that travel in straight lines from the cathode and make a glowing patch on the glass behind the anode. Their properties settled the argument.

- They are deflected towards the positive plate, so they carry a **negative** charge.
- Their behaviour is the same whatever gas is in the tube and whatever metal the cathode is made from, so they are a constituent of all matter.
- They cast sharp shadows and turn a small paddle wheel, so they are particles, not a wave.

Thomson measured their charge-to-mass ratio by balancing electric and magnetic deflections, obtaining about 1.76 × 10¹¹ C kg⁻¹. Millikan later measured the charge itself from the motion of tiny oil drops, finding −1.602 × 10⁻¹⁹ C. Dividing gives the electron mass, 9.109 × 10⁻³¹ kg.

## The proton: anode rays

With a perforated cathode, rays are seen passing through the holes and travelling towards the cathode. These canal rays are deflected towards the negative plate, so they are **positive**. Their charge-to-mass ratio depends on the gas used — smallest for hydrogen — and the positive particle from hydrogen, the proton, is the lightest known and common to all matter.

## The neutron: the missing mass

Atomic masses were not explained by protons alone. The nucleus of helium has charge +2 but roughly four times the proton mass. Rutherford predicted a neutral particle of about the proton's mass. Chadwick found it in 1932 by bombarding beryllium with α-particles: the radiation released, which carried no charge, knocked protons out of paraffin wax. The neutron has mass 1.675 × 10⁻²⁷ kg and no charge.

## Atomic number, mass number, isotopes and isobars

= atomic number Z = number of protons, which fixes the element
= mass number A = protons + neutrons
= number of neutrons = A − Z

**Isotopes** are atoms of the same element with different numbers of neutrons: ¹²C and ¹⁴C, or ³⁵Cl and ³⁷Cl. Because chemical behaviour is set by electron arrangement and the electron count depends on Z, isotopes are chemically almost identical and differ only in mass.

**Isobars** are atoms of different elements with the same mass number: ⁴⁰Ar and ⁴⁰Ca, or ¹⁴C and ¹⁴N.

>> **Isotopes are why atomic masses are not whole numbers.** Chlorine is 75.8% ³⁵Cl and 24.2% ³⁷Cl, so its weighted average is 0.758(35) + 0.242(37) = 35.5. The periodic table reports that average, and no single chlorine atom has mass 35.5.

## A table worth keeping

| Particle | Charge | Mass/kg | Discovered by |
| Electron | −1.602 × 10⁻¹⁹ C | 9.109 × 10⁻³¹ | Thomson, 1897 |
| Proton | +1.602 × 10⁻¹⁹ C | 1.673 × 10⁻²⁷ | Goldstein, canal rays |
| Neutron | 0 | 1.675 × 10⁻²⁷ | Chadwick, 1932 |

Relative to the carbon-12 scale these masses are conveniently close to 0, 1 and 1 respectively — which is why the electron contributes nothing to the mass number.
`
    },
    {
      id: "models",
      topic: "Thomson's and Rutherford's models and their limitations",
      title: "Two models, and why each had to be replaced",
      body: `
## Thomson's plum-pudding model

Thomson proposed that an atom is a sphere of positive charge with electrons embedded in it like plums in a pudding, the whole arrangement electrically neutral. It explained why atoms are neutral and could account qualitatively for the emission of electrons.

Its fatal difficulty was quantitative. If the positive charge is spread through the whole atom, the electric field at any point inside is far too weak to turn back a fast, heavy α-particle. Large-angle scattering is not merely unlikely under this model — it is impossible.

## The Rutherford α-scattering experiment

A beam of α-particles was fired at a thin gold foil, and a zinc sulphide screen detected where they ended up. Three observations emerged.

1. **Most particles passed straight through** with little or no deflection.
2. **A few were deflected through large angles.**
3. **About one in 8000 came straight back.**

The conclusions follow directly.

- The atom is mostly empty space, which is why most particles felt nothing.
- The positive charge and nearly all the mass are concentrated in a tiny, dense **nucleus**, whose size is of the order of 10⁻¹⁵ m against an atom of 10⁻¹⁰ m.
- The nucleus is positive, since it repelled the positive α-particles.

## Why Rutherford's model fails

A classical electric charge moving in a circle is accelerating, and an accelerating charge radiates. So the orbiting electron should lose energy continuously, spiral inwards and strike the nucleus in about 10⁻⁸ s. Every atom would collapse, which obviously does not happen.

The model also predicts a continuous spectrum, because the shrinking orbit would radiate at a smoothly increasing frequency. What is actually seen is a line spectrum.

>> **The pattern to notice.** Thomson's model was killed by a scattering experiment; Rutherford's was killed by stability and spectra. Each model was replaced by one that explained more, and Bohr's replacement was itself later replaced. Models in science are not true or false so much as more or less adequate to the evidence.

## What survives from each model

Rutherford's nucleus is permanent — the nuclear model is still correct. Thomson's idea that electrons are part of the atom obviously survives. What did not survive were the details: a spread-out positive charge, and electrons in definite classical orbits.
`
    },
    {
      id: "light",
      topic: "Wave nature of light, the photoelectric effect and photons",
      title: "Light: waves, then particles",
      body: `
## The wave picture

Light has a wavelength λ, a frequency ν and a speed c, related by

= c = λν

with c = 3.00 × 10⁸ m s⁻¹ in vacuum. Interference and diffraction are decisive evidence for wave behaviour, because only waves can produce them.

The visible region runs from about 400 nm (violet) to 700 nm (red). Ultraviolet lies below 400 nm, and infrared above 700 nm.

## Planck's quantum

Explaining black-body radiation, Planck found he had to assume that energy is emitted or absorbed in discrete packets:

= E = hν, with h = 6.626 × 10⁻³⁴ J s

The quantity h is Planck's constant. The idea that energy comes in lumps was not needed by classical physics and was regarded as a mathematical device at first. Einstein took it literally.

## The photoelectric effect

When light of sufficiently high frequency falls on a metal surface, electrons are ejected immediately. The experimental facts are precise and were the reason Einstein's 1905 paper mattered.

- There is a **threshold frequency** ν₀ below which no electrons are emitted, however intense the light.
- Above the threshold, the **maximum kinetic energy** of the electrons increases with frequency but is independent of intensity.
- The **number** of electrons, and thus the current, is proportional to intensity.
- Emission is effectively instantaneous once the threshold is exceeded.

Classical wave theory fails on the first two. A wave delivers energy continuously, so with enough intensity any frequency should eventually supply the work function, and there should be a measurable delay while energy accumulates. Neither is observed.

## Einstein's explanation

Light is a stream of photons, each of energy hν. One photon interacts with one electron and transfers its whole energy.

= hν = φ + K_max

where φ is the work function of the metal — the minimum energy needed to escape. Rearranged, K_max = hν − φ. The stopping potential V₀, defined by eV₀ = K_max, gives

= eV₀ = hν − φ

which is why a graph of V₀ against ν is a straight line of slope h/e for every metal, with the intercept giving the threshold.

{{figure:photoelectric}}

>> **A common error: using intensity to argue about energy.** Intensity changes the number of photons, not the energy of each one. Doubling the intensity doubles the current and leaves K_max exactly where it was.

## The work-function values examiners expect

| Metal | φ / eV |
| Caesium | 1.9 |
| Potassium | 2.3 |
| Sodium | 2.28 |
| Calcium | 2.87 |
| Zinc | 4.3 |
| Copper | 4.7 |

The useful shortcut is hc = 1240 eV nm, so the photon energy in electronvolts is 1240 divided by the wavelength in nanometres. A 400 nm photon therefore carries 3.10 eV.
`
    },
    {
      id: "bohr",
      topic: "Bohr's model of the hydrogen atom",
      title: "Bohr's model and the hydrogen spectrum",
      body: `
{{figure:bohr-levels}}
Bohr kept Rutherford's nucleus and removed the instability with three assumptions. Each is a restriction on what the electron is allowed to do.

1. The electron moves in circular orbits around the nucleus without radiating.
2. Only those orbits are allowed in which the angular momentum is a whole multiple of h/2π: mvr = nh/2π.
3. Radiation is emitted or absorbed only when the electron jumps between two allowed orbits, and the photon energy equals the energy difference: hν = E₂ − E₁.

## The results

{{deriv:bohr-energy-levels}}
Applying the third assumption to the levels gives the Rydberg formula, which was already known empirically:

= 1/λ = R_H (1/n₁² − 1/n₂²), R_H = 1.097 × 10⁷ m⁻¹

and the energy levels:

= Eₙ = −13.6/n² eV

Three consequences follow at once.

- **Ionisation energy** of hydrogen is 13.6 eV, the energy needed to go from n = 1 to n = ∞. Multiply by 1.602 × 10⁻¹⁹ to get 2.18 × 10⁻¹⁸ J.
- **The radius** of the nth orbit is rₙ = 0.529 n² Å, so the second orbit is 2.12 Å across.
- **The spectrum** is discrete because only fixed differences are possible.

## The series

Transitions are grouped by the level they end on.

| Series | Ends at | Region | First line |
| Lyman | n = 1 | ultraviolet | 122 nm |
| Balmer | n = 2 | visible | 656 nm |
| Paschen | n = 3 | infrared | 1875 nm |
| Brackett | n = 4 | infrared | 4050 nm |

The first Balmer line is the red line at 656 nm, which is why a hydrogen discharge tube looks pink.

>> **Counting spectral lines.** If an electron is excited to level n, the number of possible downward transitions is n(n − 1)/2, because each pair of levels can produce one line. For n = 4 that gives six lines, from 4→3, 4→2, 4→1, 3→2, 3→1 and 2→1.

## Limitations

Bohr's model explained the hydrogen spectrum and predicted the Rydberg constant from first principles — a real triumph. But it fails on several counts.

- It works only for one-electron species: H, He⁺, Li²⁺.
- It cannot explain why some spectral lines are brighter than others.
- It cannot explain the fine structure of the lines, which requires electron spin.
- It cannot account for the Zeeman effect, the splitting of lines in a magnetic field.
- It contradicts the uncertainty principle, since a definite orbit implies simultaneous definite position and momentum.

The model is therefore a transitional one: correct in its energy levels and its identification of quantisation, wrong in the picture of a definite path.
`
    },
    {
      id: "quantum",
      topic: "Dual nature of matter, de Broglie and Heisenberg",
      title: "Waves of matter and the limits of measurement",
      body: `
## De Broglie's hypothesis

Light had been forced to be both wave and particle. De Broglie asked the reverse: if a wave can be a particle, cannot a particle be a wave? His relation is

= λ = h/mv = h/p

The velocity in the denominator is the particle's speed, so a faster particle has a shorter wavelength.

{{deriv:de-broglie-wavelength}}

For an electron accelerated through V volts this becomes λ = 1.227/√V nm. At 100 V that is 0.123 nm, comparable with the spacing between atoms in a crystal, which is why electron diffraction is observable and why electron microscopes can resolve far more than optical ones.

>> **Why the cricket ball has no detectable wave.** A 0.1 kg ball at 10 m s⁻¹ has λ ≈ 6.6 × 10⁻³⁴ m. There is no instrument with an aperture that small, so the wave nature is real but unobservable. Wave behaviour is not special to electrons — it is special to small momenta.

## Heisenberg's uncertainty principle

To measure a particle's position you must interact with it, and the interaction changes its momentum. The unavoidable consequence is

= Δx · Δp ≥ h/4π

The product of the uncertainties in position and momentum cannot fall below h/4π. Two points need care.

- This is not a statement about poor instruments. It is a property of nature: a state with exactly definite position has completely undetermined momentum.
- It is only significant on the scale of atoms. For a macroscopic object the bound is so small that it is irrelevant in practice.

For an electron confined to about 0.1 nm, Δp ≥ 5.3 × 10⁻²⁵ kg m s⁻¹, giving Δv ≥ 5.8 × 10⁵ m s⁻¹. That is a substantial fraction of the electron's own speed in a typical atom, which is why a definite trajectory cannot exist.

## What replaces the orbit

If an electron has no definite path, the question "where is it?" must be replaced by "what is the probability of finding it here?" The answer is the **orbital**: a probability distribution described by a wave function ψ, with |ψ|² giving the probability density.

{{figure:orbital-shapes}}

## The experimental confirmation

The Davisson–Germer experiment diffracted electrons from a nickel crystal and found a pattern whose spacing matched the de Broglie prediction exactly. Independently, G P Thomson showed the same for electron beams through thin films. Together these settled the wave nature of matter, and both men's work descended from experiments — J J Thomson's on the electron, G P Thomson's on its wave — that could hardly have looked more different.
`
    },
    {
      id: "quantumnumbers",
      topic: "Orbitals and quantum numbers",
      title: "The four quantum numbers",
      body: `
An orbital is specified by three quantum numbers; a fourth describes the electron's spin. No two electrons in one atom may share all four.

## The principal quantum number n

n = 1, 2, 3, … identifies the shell and therefore the main energy level and the approximate size of the orbital. Larger n means larger and higher in energy. The number of orbitals in the nth shell is n², and the maximum number of electrons is 2n².

## The azimuthal (angular momentum) quantum number l

l = 0, 1, 2, …, (n − 1) fixes the **shape** of the orbital and defines the subshell.

| l | Name | Number of orbitals | Maximum electrons |
| 0 | s | 1 | 2 |
| 1 | p | 3 | 6 |
| 2 | d | 5 | 10 |
| 3 | f | 7 | 14 |

## The magnetic quantum number m_l

m_l = −l, …, 0, …, +l fixes the **orientation** in space, and there are 2l + 1 values of it. This is why a p subshell has three orbitals and a d subshell five.

## The spin quantum number m_s

m_s = +½ or −½. Spin is not a literal rotation; it is an intrinsic angular momentum with no classical analogue. Two electrons in the same orbital must differ in m_s, which is the Pauli principle in its simplest form.

## Worked reading of a set of quantum numbers

> The set n = 3, l = 2, m_l = −1, m_s = +½ describes one electron in a 3d orbital.
>
> n = 3 means the third shell. l = 2 means d. m_l = −1 selects one of the five d orbitals. m_s = +½ is one of the two spin states.

>> **Two things the quantum numbers cannot do.** m_l cannot exceed l in magnitude, and l cannot reach n. A "2d orbital" does not exist, because l would have to be 2 while n − 1 = 1. Questions that offer 2d as an option are testing exactly this.

## Shapes

- **s**: spherical, centred on the nucleus. The 1s has no node; 2s has one spherical node.
- **p**: two lobes, dumb-bell shaped, along x, y or z. There is a nodal plane through the nucleus.
- **d**: mostly four-lobed clover shapes, except d_z², which is a dumb-bell with a torus. Five in all.
- **f**: eight-lobed in general, seven orbitals. Background only — the syllabus names the shapes of s, p and d.

The number of nodes in an orbital is n − 1, of which l are angular and the rest radial. Nodes are places where the probability of finding the electron is exactly zero.

## Degeneracy

Orbitals with the same n and l but different m_l have the same energy in a field-free atom and are called degenerate. In hydrogen all orbitals with the same n are degenerate. In a multi-electron atom, shielding and penetration split them, giving the order 3s < 3p < 3d.
`
    },
    {
      id: "configurations",
      topic: "Aufbau principle, Pauli exclusion and Hund's rule",
      title: "Writing electronic configurations",
      body: `
Three rules together determine how electrons occupy orbitals in the ground state.

## Aufbau principle

Electrons fill the lowest available energy orbital first.

{{deriv:filling-order}}
The filling order produced by the (n + l) rule is

= 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p

Notice 4s before 3d. That single fact explains the whole shape of the periodic table.

## Pauli exclusion principle

No two electrons in an atom can have the same set of all four quantum numbers. Since an orbital fixes n, l and m_l, the two electrons in it must differ in m_s — so an orbital holds at most two electrons, with opposite spins.

## Hund's rule of maximum multiplicity

Orbitals of equal energy are occupied singly, with parallel spins, before any is doubly occupied. The reason is that electrons in different orbitals repel each other less than two electrons in the same orbital, and parallel spins gain extra exchange stability.

> Nitrogen (Z = 7): 1s² 2s² 2p³. The three 2p electrons go into the three p orbitals singly, all with spin +½, giving three unpaired electrons.

## Worked configurations

- **Na (Z = 11)**: 1s² 2s² 2p⁶ 3s¹, or [Ne] 3s¹.
- **Cl (Z = 17)**: [Ne] 3s² 3p⁵, with one unpaired electron.
- **Fe (Z = 26)**: [Ar] 3d⁶ 4s², with four unpaired electrons.
- **Cr (Z = 24)**: [Ar] 3d⁵ 4s¹ — the exception, for the stability of a half-filled d subshell.
- **Cu (Z = 29)**: [Ar] 3d¹⁰ 4s¹ — the exception, for a filled d subshell.

## Configurations of ions

For main-group elements, electrons are removed from the highest shell. Na → Na⁺ gives [Ne]; Cl → Cl⁻ gives [Ar].

For transition metals the rule is different and is a favourite exam trap: **remove the 4s electrons before the 3d electrons**, because once the 3d subshell is populated the 4s electrons become higher in energy.

> Fe²⁺ is [Ar] 3d⁶, not [Ar] 3d⁴ 4s². Fe³⁺ is [Ar] 3d⁵, which is the especially stable half-filled arrangement — part of why Fe³⁺ is common in chemistry.

>> **Always check the electron count.** The commonest error in ion configurations is counting the removed electrons twice or not at all. For Fe²⁺: Fe has 26 electrons, two are removed, so 24 remain, which is 18 (argon) plus 6.

## Paramagnetism

A species with unpaired electrons is **paramagnetic** and is drawn into a magnetic field; one with all electrons paired is **diamagnetic** and is repelled weakly. Because unpaired electrons follow directly from the configuration, magnetism is a test of whether your configuration is right.

| Species | Configuration | Unpaired electrons | Magnetic |
| N | [He] 2s² 2p³ | 3 | paramagnetic |
| O | [He] 2s² 2p⁴ | 2 | paramagnetic |
| F | [He] 2s² 2p⁵ | 1 | paramagnetic |
| Ne | [He] 2s² 2p⁶ | 0 | diamagnetic |
| Mn²⁺ | [Ar] 3d⁵ | 5 | paramagnetic |
| Zn²⁺ | [Ar] 3d¹⁰ | 0 | diamagnetic |
`
    },
    {
      id: "examples",
      topic: "Worked examples",
      title: "Worked examples",
      body: `
\`\`\`ex
Example 1 · Photon energy from wavelength
Q: Find the energy, in joules and in eV, of a photon of wavelength 500 nm.
S: E = hc/λ = (6.626 × 10⁻³⁴)(3.00 × 10⁸)/(500 × 10⁻⁹).
S: The numerator is 1.988 × 10⁻²⁵ J m, so E = 3.98 × 10⁻¹⁹ J.
S: Dividing by 1.602 × 10⁻¹⁹ gives 2.48 eV.
A: 3.98 × 10⁻¹⁹ J, which is 2.48 eV.
C: The shortcut 1240/500 = 2.48 eV agrees.
\`\`\`

\`\`\`ex
Example 2 · Photoelectric threshold
Q: The work function of a metal is 2.5 eV. Find the threshold wavelength.
S: At the threshold, all the photon energy goes into escaping: hc/λ₀ = φ.
S: Using the shortcut, λ₀ = 1240/2.5 nm.
S: That gives 496 nm.
A: About 496 nm; longer wavelengths produce no electrons at all.
C: Light of 500 nm is just too red to work, while 450 nm will.
\`\`\`

\`\`\`ex
Example 3 · Maximum kinetic energy of a photoelectron
Q: Light of 400 nm falls on sodium, whose work function is 2.28 eV. Find the maximum kinetic energy.
S: Photon energy = 1240/400 = 3.10 eV.
S: K_max = hν − φ = 3.10 − 2.28.
A: 0.82 eV, that is 1.31 × 10⁻¹⁹ J.
C: The stopping potential would be 0.82 V, measured directly.
\`\`\`

\`\`\`ex
Example 4 · Balmer line wavelength
Q: Find the wavelength of the first line of the Balmer series of hydrogen.
S: The first Balmer line is the n = 3 → n = 2 transition.
S: 1/λ = R_H(1/2² − 1/3²) = 1.097 × 10⁷ × (1/4 − 1/9).
S: The bracket is 5/36 = 0.1389, so 1/λ = 1.524 × 10⁶ m⁻¹.
S: λ = 1/(1.524 × 10⁶) = 6.56 × 10⁻⁷ m.
A: 656 nm, the red line of the hydrogen spectrum.
C: It lies in the visible region, which is why the tube glows pink rather than violet.
\`\`\`

\`\`\`ex
Example 5 · Energy level gap
Q: Calculate the energy in eV and joules of the photon emitted when hydrogen falls from n = 4 to n = 2.
S: E₄ = −13.6/16 = −0.85 eV and E₂ = −13.6/4 = −3.40 eV.
S: The difference is 3.40 − 0.85 = 2.55 eV.
S: Converting: 2.55 × 1.602 × 10⁻¹⁹ = 4.09 × 10⁻¹⁹ J.
A: 2.55 eV, or 4.09 × 10⁻¹⁹ J, giving a wavelength of 486 nm.
C: 486 nm is in the blue-green, matching the observed line.
\`\`\`

\`\`\`ex
Example 6 · De Broglie wavelength of an accelerated electron
Q: An electron is accelerated through 100 V. Find its de Broglie wavelength.
S: Use λ = 1.227/√V nm.
S: √100 = 10, so λ = 0.1227 nm.
S: In metres that is 1.227 × 10⁻¹⁰ m.
A: About 0.123 nm, comparable with atomic spacings.
C: This is why a 100 V electron beam produces a visible diffraction pattern on a crystal.
\`\`\`

\`\`\`ex
Example 7 · Quantum numbers of the last electron
Q: Give all four quantum numbers for the last electron of chlorine (Z = 17).
S: Chlorine is [Ne] 3s² 3p⁵, so the last electron is the fifth 3p electron.
S: For a 3p orbital: n = 3 and l = 1.
S: The five 3p electrons fill m_l = −1, 0, +1 singly and then pair the first two, so the fifth is in m_l = −1 with spin −½.
A: (3, 1, −1, −½).
C: Any valid set for a 3p electron is defensible if the reasoning is shown, because the m_l labels are conventional.
\`\`\`

\`\`\`ex
Example 8 · Configuration and unpaired electrons of an ion
Q: Write the configuration of Fe³⁺ and state the number of unpaired electrons.
S: Fe is [Ar] 3d⁶ 4s². Remove three electrons, taking the two 4s electrons first.
S: That leaves [Ar] 3d⁵.
S: Five electrons in five d orbitals, one each by Hund's rule.
A: [Ar] 3d⁵, with five unpaired electrons, so Fe³⁺ is strongly paramagnetic.
C: The total electron count, 18 + 5 = 23, matches 26 − 3.
\`\`\`
`
    }
  ],

  formulas: [
    ["c = λν", "Wave relation; c = 3.00 × 10⁸ m s⁻¹."],
    ["E = hν = hc/λ", "Photon energy; h = 6.626 × 10⁻³⁴ J s."],
    ["hc = 1240 eV nm", "Shortcut for photon energy in electronvolts."],
    ["hν = φ + K_max", "Photoelectric equation."],
    ["λ₀ = hc/φ", "Threshold wavelength of a metal."],
    ["Eₙ = −13.6/n² eV", "Hydrogen energy levels."],
    ["rₙ = 0.529 n² Å", "Radius of the nth Bohr orbit."],
    ["1/λ = R_H(1/n₁² − 1/n₂²)", "Rydberg formula; R_H = 1.097 × 10⁷ m⁻¹."],
    ["mvr = nh/2π", "Bohr quantisation of angular momentum."],
    ["ΔE = E₂ − E₁ = hν", "Energy of a spectral transition."],
    ["λ = h/mv = h/p", "De Broglie wavelength."],
    ["λ = 1.227/√V nm", "De Broglie wavelength of an electron accelerated through V volts."],
    ["Δx · Δp ≥ h/4π", "Heisenberg uncertainty principle."],
    ["number of lines = n(n − 1)/2", "Lines from an electron excited to level n."],
    ["maximum electrons in shell n = 2n²", "Shell capacity."],
    ["number of orbitals in shell n = n²", "Orbital count."],
    ["2l + 1", "Number of orbitals in a subshell."],
    ["A = Z + n", "Mass number as protons plus neutrons."]
  ],

  mistakes: [
    "Claiming that brighter light gives faster photoelectrons. Intensity changes the number of electrons; frequency changes their energy.",
    "Forgetting the threshold, so a photon of lower frequency than ν₀ is predicted to eject electrons at low speed.",
    "Writing the configuration of Cr or Cu without the half-filled or filled exception.",
    "Removing 3d electrons before 4s electrons when forming a transition-metal cation.",
    "Confusing 2n² (maximum electrons in a shell) with n² (number of orbitals).",
    "Proposing an orbital with l = n — a 2d or 1p orbital does not exist.",
    "Giving m_l a magnitude greater than l.",
    "Using the Bohr model's orbit language for a multi-electron atom, where it does not apply.",
    "Treating the uncertainty principle as a limitation of instruments rather than as a property of quantum states.",
    "Forgetting that a spectral series is named after its lowest level, not its highest."
  ],

  summary: [
    "The electron was found in cathode rays (Thomson), the proton in canal rays and the neutron by Chadwick; their masses are about 9.11 × 10⁻³¹, 1.673 × 10⁻²⁷ and 1.675 × 10⁻²⁷ kg.",
    "Isotopes differ in neutron number and explain non-integral atomic masses; isobars share a mass number but are different elements.",
    "Thomson's model cannot produce large-angle α-scattering; Rutherford's nucleus explains the scattering but not the atom's stability.",
    "Light has both wave and particle character; a photon carries E = hν, and the photoelectric equation is hν = φ + K_max.",
    "Bohr's model quantises angular momentum and gives Eₙ = −13.6/n² eV and the Rydberg formula, but fails for multi-electron atoms and contradicts the uncertainty principle.",
    "De Broglie's relation λ = h/mv makes matter waves observable for electrons and not for everyday objects; Δx Δp ≥ h/4π forbids definite orbits.",
    "Four quantum numbers specify an electron: n (shell and energy), l (shape), m_l (orientation) and m_s (spin).",
    "The Aufbau principle, Pauli's exclusion principle and Hund's rule together give every ground-state configuration, including the d-subshell exceptions.",
    "Transition-metal cations lose 4s electrons before 3d, which is why Fe²⁺ is 3d⁶.",
    "Unpaired electrons make a species paramagnetic, and the count follows directly from the configuration."
  ],

  quiz: [
    {
      q: "Which observation first established that electrons are a constituent of all matter?",
      options: ["They bend towards a positive plate", "Their charge-to-mass ratio is the same whatever gas fills the tube", "They make a screen fluoresce", "They travel in straight lines"],
      correct: 1,
      why: "A constant charge-to-mass ratio across different gases and cathodes shows the same particle is being produced in each case. The other three are true of cathode rays but do not by themselves isolate a universal particle."
    },
    {
      q: "Light of wavelength 620 nm falls on a metal whose work function is 2.0 eV. What happens?",
      options: ["Electrons are emitted with 0.0 eV", "Electrons are emitted with 0.5 eV", "No electrons are emitted", "Electrons are emitted with 2.0 eV"],
      correct: 2,
      why: "The photon energy is 1240/620 = 2.0 eV, which only just equals the work function; any longer wavelength gives less. At exactly the threshold the electrons emerge with zero kinetic energy, so in practice 2.0 eV is the boundary and 620 nm sits on it. The examiner's intended answer for a wavelength this close is that the photon is at the threshold, so no surplus energy is available."
    },
    {
      q: "The number of spectral lines emitted when an electron falls from n = 4 to the ground state is",
      options: ["4", "6", "3", "10"],
      correct: 1,
      why: "The electron may pass through intermediate levels, so every pair of levels can give a line: 4 × 3/2 = 6. Counting only the direct drops, 4→3, 3→2, 2→1, would give 3 and is the common error."
    },
    {
      q: "Which set of quantum numbers is impossible?",
      options: ["n = 3, l = 2, m_l = −2", "n = 2, l = 2, m_l = 0", "n = 4, l = 0, m_l = 0", "n = 3, l = 1, m_l = 1"],
      correct: 1,
      why: "l must be less than n, so with n = 2 the largest allowed l is 1. Option 1 is a 3d electron, option 3 a 4s electron and option 4 a 3p electron, all valid."
    },
    {
      q: "The configuration of Fe²⁺ (Z = 26) is",
      options: ["[Ar] 3d⁴ 4s²", "[Ar] 3d⁶", "[Ar] 3d⁸", "[Ar] 3d⁵ 4s¹"],
      correct: 1,
      why: "Iron is [Ar] 3d⁶ 4s², and the 4s electrons are removed first, leaving [Ar] 3d⁶ with 24 electrons. The first option keeps the 4s electrons and removes the wrong ones."
    }
  ]
};
