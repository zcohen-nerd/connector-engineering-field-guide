---
id: corrosion-and-plating
title: "Corrosion, Shell Finish, and Dissimilar Metals"
description: "How to choose a connector shell material and finish for corrosion life, shell conductivity, and compatibility with the panel and the mating half."
slug: /corrosion-and-plating
sidebar_label: Corrosion & Plating
---

# Corrosion, Shell Finish, and Dissimilar Metals

A connector shell is a structural part, an EMI bond, and a corrosion cell waiting for salt water. The finish letter in the part number decides all three, and it is usually picked last. This page gives the questions to settle before that letter gets copied from the previous drawing.

:::note[Scope]

The decision logic here is engineering judgment. The class descriptions and test figures are cited examples from public manufacturer and government documents, not a reproduction of any specification's finish table. The governing specification revision, the qualified-products listing, and your program's materials rules decide what you may actually use.

:::

## 1. Three jobs, one finish

| Job | What the finish has to do | How it fails |
|---|---|---|
| Corrosion protection | Survive the salt, humidity, and fluid exposure of the installed location for the service life | Pitting, blistering, seized coupling threads, loss of sealing surfaces |
| Electrical bond | Keep a low-resistance shell-to-shell and shell-to-panel path for shielding and bonding | A finish that starts conductive and builds resistive corrosion products over time |
| Compatibility | Sit next to the mating shell, the backshell, the panel, and the fasteners without driving galvanic attack | The connector survives and the panel around it does not, or the reverse |

The second row is the one people miss. A review of cadmium replacements for military connectors notes that some plated coatings, such as electroless nickel, meet conductivity requirements initially but lose effectiveness as corrosion products add resistance, while cadmium's corrosion products are generally non-insulating.[^tardec] A finish chosen only for salt-spray hours can therefore pass the corrosion requirement and fail the shielding one years later.

## 2. The MIL-DTL-38999 finish classes as a worked vocabulary

Most rugged circular families borrow this vocabulary, so it is worth learning once. The figures below are from one manufacturer's Series III catalog and a DLA Land and Maritime briefing on cadmium alternatives.[^amphenolcat][^dlacd]

| Class | Shell and finish | Published salt-spray figure | Notes |
|---|---|---|---|
| F | Aluminum, electroless nickel | 48 h | Conductive and common; the shortest corrosion figure on this list |
| W | Aluminum, olive-drab cadmium | 500 h | The long-time default; restricted on many programs |
| T | Aluminum, nickel-fluorocarbon polymer (Ni-PTFE) | 500 h dynamic | Cadmium alternative; conductive, non-reflective |
| Z | Aluminum, black zinc-nickel | 500 h dynamic | Cadmium alternative; conductive, non-reflective |
| P | Aluminum, pure dense electrodeposited aluminum | 500 h | Cadmium alternative |
| C | Aluminum, anodic coating | 500 h | Check shell conductivity requirements before choosing an anodic finish |
| K | Stainless steel, passivated | 500 h | Firewall class; heavier |
| J / M | Composite, with cadmium (J) or electroless nickel (M) | Per catalog | Weight and corrosion advantages; verify bonding and temperature limits |

Two readings of this table matter more than the numbers.

- **A class figure is not your program's requirement.** NASA documented a case where a program's corrosion requirement called for 168 hours of salt-spray exposure while the class F electroless-nickel connectors in the design were certified to 48 hours, and had to test connectors on their actual bracket to close the gap.[^nasaen] Compare the class figure with the requirement before the drawing is released, not at the design review.
- **Cadmium is the reason the list is long.** Class W was the default for decades. Cadmium restrictions drove the addition of the T, Z, and P alternatives to the military connector specifications from 2008 onward.[^dlacd] If you inherit a class W part number, confirm that your program and your customer still allow it.

## 3. Dissimilar metals: the connector does not corrode alone

Dissimilar metals in contact form a galvanic cell when an electrolyte bridges them, and the cell accelerates corrosion of one of them.[^amphenolgalv] On a real panel the list of metals is longer than people expect: connector shell finish, mating shell finish, backshell, panel alloy and its conversion coat, jam nut, lock wire, fasteners, and gasket filler.

- **Check the mated pair.** A plug in one finish mated to a receptacle in another is a dissimilar-metal joint. Manufacturers test specific combinations; one published study mated cadmium-plated 38999 shells to several other finishes through 500 hours of salt spray with shell-to-shell conductivity measured before, after, and after durability cycling.[^amphenolgalv] Ask for that kind of evidence for the pair you intend to field, especially when a legacy cadmium harness meets new non-cadmium equipment.
- **Check the panel joint.** The receptacle flange, its gasket, and the panel finish form the bond path and the galvanic joint at once. Decide which surface is meant to be conductive, which is meant to be sealed, and what keeps water out of the interface between them.
- **Do not judge compatibility from a potential chart alone.** The Navy's update to MIL-STD-889 moved away from ranking pairs by galvanic potential difference toward measured galvanic corrosion rate, because pairs with little potential difference can still corrode rapidly.[^milstd889] Use the current standard's method or documented test evidence for the exact pair.

## 4. A selection sequence

1. Write down the exposure: salt fog, immersion, washdown chemicals, fuel or hydraulic fluid, temperature.
2. Write down the electrical job of the shell: EMI bond, lightning or fault path, or none.
3. List every metal and finish at the interface, including the mating half you do not control.
4. Check what the program prohibits (cadmium and hexavalent chromium are the usual entries) and what the customer requires.
5. Choose the class, then confirm the same finish or a tested-compatible one is available for the backshell, caps, and jam nut. A corrosion-resistant shell with a mismatched accessory has just moved the problem.
6. Record the finish, the compatibility evidence, and the inspection interval in the [ICD](../../tools/connector-icd-template.md).

## What people get wrong

| Mistake | Consequence |
|---|---|
| Copying the finish letter from an old part number | Inherits a restricted finish or the wrong corrosion class for the new location |
| Choosing by salt-spray hours only | Loses the shell bond as corrosion products build |
| Ignoring the mating half's finish | Galvanic attack at the coupling interface |
| Mixing accessory finishes | Backshell or cap corrodes first and seizes the assembly |
| Treating an IP code as corrosion evidence | Ingress and corrosion are separate tests — see [Quick-Reference A1](../../appendix/quick-reference-tables.md) |

Related: [38999 service classes (§7.7)](../families/07-mil-dtl-38999.md#77-service-classes-and-keying) · [Shielding and grounding](shielding-and-grounding.md) · [Backshell selection](backshell-selection.md) · [Sealed enclosure feedthrough](../../decision-paths/sealed-enclosure-feedthrough.md).

## Sources

[^amphenolcat]: Amphenol (Interconnect India), *MIL-DTL-38999 Series III* catalog (AC38907, Rev 03/17), service-class listing — class C anodic, 500 h salt spray; class F electroless nickel, 48 h; class K passivated stainless, firewall, 500 h; class W olive-drab cadmium, 500 h; classes J and M composite. One manufacturer's catalog figures. Checked 2026-12-18. <https://amphenol-in.com/wp-content/uploads/2024/12/MIL-38999-Sr-III-AC38907-0317.pdf>

[^dlacd]: DLA Land and Maritime, *Cadmium plating for electrical and fiber-optic connectors* briefing — class T nickel-fluorocarbon polymer and class Z zinc-nickel (ASTM B841 Type D, black), each to withstand 500 hours of dynamic salt spray with a conductive, non-reflective finish; class P pure dense electrodeposited aluminum; alternatives added to the detail specifications between 2008 and 2012. Government briefing, not the specification text. Checked 2026-12-18. <https://www.dla.mil/Portals/104/Documents/LandAndMaritime/V/VA/PSMC/Oct12/LM_CdPlatingForElecAndFOConnectors_151030.pdf>

[^nasaen]: NASA Technical Reports Server, *Salt Spray Test to Determine Galvanic Corrosion Levels of Electroless Nickel Connectors Mounted on an Aluminum Bracket* (document 20140008725) — class F electroless-nickel MIL-DTL-38999 connectors certified to a 48-hour salt-spray test, evaluated against a 168-hour requirement on an alodined 6061-T6 bracket per ASTM B117. <https://ntrs.nasa.gov/citations/20140008725>

[^amphenolgalv]: Amphenol Aerospace, *Connector Hardware Compatibility of Cadmium and Dissimilar Metal Finishes* — galvanic-cell statement; cadmium-plated MIL-DTL-38999 shells mated to other finishes through 500 hours of salt spray (EIA-364-26) with shell-to-shell conductivity (EIA-364-83) measured before and after exposure and after 500 mating cycles. Manufacturer test summary for specific finishes. <https://amphenol-aerospace.com/Resources/Literature/View/Summary-of-Cadmium-s-Compatibility-with-Dissimilar-Metal-Finishes>

[^milstd889]: R. Black (NAVAIR), *MIL-STD-889 and the Impacts on Corrosion Prevention*, NATO STO-MP-AVT-373, paper 9 — earlier versions of MIL-STD-889 assessed compatibility by galvanic potential; the paper describes the move to galvanic corrosion rate because pairs with little potential difference can still corrode rapidly. <https://www.sto.nato.int/publications/STO%20Meeting%20Proceedings/STO-MP-AVT-373/MP-AVT-373-09.pdf>

[^tardec]: U.S. Army TARDEC, review of cadmium alternatives for connector finishes (DTIC ADA571800) — cadmium corrosion products are generally non-insulating; coatings such as electroless nickel meet the conductivity requirement initially but lose effectiveness as corrosion products add resistance. <https://apps.dtic.mil/sti/pdfs/ADA571800.pdf>
