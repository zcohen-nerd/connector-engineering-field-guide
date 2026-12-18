---
id: wire-and-cable
title: "Wire and Cable Selection for Connector Design"
description: "How wire insulation diameter, conductor size, and cable construction drive contact choice, seal fit, and backshell entry, with worked diameter checks."
slug: /wire-and-cable
sidebar_label: Wire & Cable
---

# Wire and Cable Selection for Connector Design

The connector is chosen against the wire, whether or not anyone says so. The conductor has to fit the crimp barrel, the insulation has to fit the wire seal, and the finished cable has to fit the backshell. Pick the connector first and the wire second, and one of those three fits is usually wrong.

:::note[Scope]

The fit logic is engineering judgment. Wire constructions and diameters are cited examples from public summaries of SAE AS22759 and MIL-DTL-27500. The controlling specification sheet and the wire manufacturer's data give the dimensions you release against.

:::

## 1. Three fits to check

| Fit | Wire property | Connector property | What happens when it is wrong |
|---|---|---|---|
| Conductor to barrel | Gauge, stranding, plating | Contact wire range and crimp setting | Loose or over-compressed crimp |
| Insulation to seal | Finished wire outside diameter | Wire-seal or grommet diameter range | Leak path along the wire, or a seal that tears on insertion |
| Cable to rear hardware | Jacketed bundle diameter | Backshell or gland entry range | No strain relief, or a crushed cable |

The second row is the one that surprises people, because two wires of the same gauge can differ in diameter by 15 percent or more.

## 2. Same gauge, different diameter

SAE AS22759 (formerly MIL-W-22759) is the common fluoropolymer-insulated hook-up wire family in aerospace and defense harnessing. Its slash sheets differ in insulation material, wall thickness, conductor plating, and temperature rating. Four that come up constantly:[^npsl22759]

| Slash sheet | Insulation | Conductor | Rating |
|---|---|---|---|
| /16 | Extruded ETFE, medium weight | Tin-coated copper | 600 V, 150 °C |
| /18 | Extruded ETFE, light weight | Tin-coated copper | 600 V, 150 °C |
| /32 | Cross-linked ETFE, light weight | Tin-coated copper | 600 V, 150 °C |
| /34 | Cross-linked ETFE, normal weight | Tin-coated copper | 600 V, 150 °C |

Light-weight and normal-weight walls give different finished diameters at the same gauge:[^m2275932][^npsl2275934]

| Gauge | /32 finished diameter | /34 finished diameter |
|---|---|---|
| 20 AWG | 0.050 in (1.27 mm) | 0.058 in (1.47 mm) |
| 16 AWG | 0.068 in (1.73 mm) | 0.077 in (1.96 mm) |
| 14 AWG | 0.085 in (2.16 mm) | 0.094 in (2.39 mm) |

## 3. Worked check: wire into a sealed connector

Take a DEUTSCH DT housing. TE publishes two rear-seal options for it: the N-seal accepts insulation from 2.23 to 3.68 mm, and the E-seal accepts 1.35 to 3.05 mm.[^dtseal]

- 16 AWG /34 wire at 1.96 mm is **below** the N-seal's 2.23 mm minimum. It crimps correctly into a size-16 contact, the connector assembles, and the cavity leaks. The E-seal housing is required.
- 14 AWG /34 wire at 2.39 mm fits the N-seal, but needs the 14 AWG contact variant, not the 16 to 20 AWG one.

Neither problem is visible on a schematic. The [DEUTSCH DT sealed pigtail example](../../examples/deutsch-dt-sealed-pigtail.md) carries this check through to a bill of materials.

The same check applies to mil circulars. The connector catalog's wire table gives a finished-wire diameter range per contact size alongside the gauge range — in one Series III catalog, 0.040 to 0.083 in for size 20 contacts and 0.030 to 0.054 in for size 22D[^amphenolwire] — and the grommet seals only inside that diameter range. Thin-wall wire at the bottom of a contact's gauge range is where the diameter check most often fails.

## 4. Cable construction

Once several wires share a jacket, the cable has its own part number and its own diameter. MIL-DTL-27500 builds shielded and jacketed cables from basic wires such as AS22759, and its part number encodes the construction: identification method and shield coverage, conductor size, a symbol for the basic wire type, the number of wires, the shield material, and the jacket.[^npsl27500][^seawire] The basic-wire symbol is what ties the cable back to the wire data above — for example, the symbol for /32 wire differs from the symbol for /34.

For connector design, the cable construction settles four things:

- **Jacketed diameter**, which sets the backshell or gland entry size. See [Backshell Selection](backshell-selection.md).
- **Shield type**, which sets the termination method. See [Cable Shielding, Grounding, and Bonding](shielding-and-grounding.md).
- **Bend radius and flex life**, which set the strain-relief geometry and service loop.
- **Jacket material**, which has to survive the same fluids and temperatures as the connector seals.

## 5. A selection sequence

1. Size the conductor for current and voltage drop over the run, then check it against the contact's wire range.
2. Choose the insulation system for temperature, fluids, and abrasion. Note the wall weight.
3. Read the finished diameter from the wire specification sheet. Check it against the connector's seal range for that contact size.
4. If the fit fails, change the seal option, the contact variant, or the wire — in that order of preference — and record why.
5. Build up the cable. Check the jacketed diameter against the backshell entry.
6. Put the wire specification, gauge, and finished diameter on the cable drawing next to the contact part number. See the [cable drawing template](../../tools/cable-drawing-template.md).

## What people get wrong

| Mistake | Consequence |
|---|---|
| Specifying wire by gauge only | The shop substitutes a thinner-wall wire that defeats the seal |
| Checking gauge against the contact but not diameter against the seal | A sealed connector that leaks at every cavity |
| Choosing the connector before the cable | Backshell entry does not fit the cable that the system needed |
| Mixing wall weights in one connector | Some cavities seal and some do not |
| Tinned wire in a high-temperature location | The conductor plating, not the insulation, sets the limit — check both |

Related: [Connector Anatomy §5.5](../guide/05-connector-anatomy.md#55-wire-seals--the-silent-ip-rating-killer) · [Crimp Tooling](crimp-tooling.md) · [DEUTSCH deep dive](../families/deutsch.md).

## Sources

[^npsl22759]: NASA Parts Selection List, *AS22759 part number ordering information* — slash-sheet descriptions: /16 extruded ETFE, tin coated, 600 V, 150 °C, medium weight; /18 light weight; /32 cross-linked ETFE, tin coated, 600 V, 150 °C, light weight; /34 normal weight. Summary of the specification, not the specification text. <https://nepp.nasa.gov/npsl/wire/22759/22759pn.htm>

[^m2275932]: SAE AS22759/32 wire data sheet (supplier document, distributor-hosted) — finished wire diameters including 0.050 ± 0.002 in at 20 AWG, 0.068 ± 0.002 in at 16 AWG, and 0.085 ± 0.006 in at 14 AWG. <https://docs.rs-online.com/6cee/0900766b814ddd69.pdf>

[^npsl2275934]: NASA Parts Selection List, *AS22759/34* — ETFE insulated, 600 V, normal weight, tin-coated copper, 150 °C; finished wire diameters including 0.058 ± 0.002 in at 20 AWG, 0.077 ± 0.003 in at 16 AWG, and 0.094 ± 0.003 in at 14 AWG. <https://nepp.nasa.gov/npsl/wire/22759/22759_34.htm>

[^dtseal]: TE Connectivity, *DEUTSCH DT* connector datasheet (ict-deutsch-ds-a4-en-0224, published August 2024), p. 2 — conductor range 14 to 20 AWG; N-seal insulation diameter 0.088 to 0.145 in (2.23 to 3.68 mm); E-seal 0.053 to 0.120 in (1.35 to 3.05 mm). <https://www.te.com/content/dam/te-com/documents/industrial-and-commercial-transportation/global/ict-deutsch-DT-ds-a4-en-0224.pdf>

[^amphenolwire]: Amphenol (Interconnect India), *MIL-DTL-38999 Series III* catalog (AC38907, Rev 03/17), wire table — finished wire diameter 0.030–0.054 in for size 22D contacts and 0.040–0.083 in for size 20. Checked 2026-12-18. <https://amphenol-in.com/wp-content/uploads/2024/12/MIL-38999-Sr-III-AC38907-0317.pdf>

[^npsl27500]: NASA Parts Selection List, *MIL-C-27500 part number ordering information* and application notes — part-number fields for shield coverage, wire size, basic wire type, number of wires, shield, and jacket. <https://nepp.nasa.gov/npsl/wire/27500/27500pn.htm>

[^seawire]: Sea Wire and Cable, *M27500* overview — cable built from M22759, M81044, M81381, and M25038 basic wires; basic-wire symbols including SB for M22759/32 and SD for M22759/34 (distributor reference, identification only). <https://www.sea-wire.com/m27500/>
