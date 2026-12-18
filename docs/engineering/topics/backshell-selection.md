---
id: backshell-selection
title: "Backshell Selection"
description: "How to choose a circular-connector backshell by function, angle, shield termination, and connector interface, and what to record so the right one gets ordered."
slug: /backshell-selection
sidebar_label: Backshell Selection
---

# Backshell Selection

The backshell is where a connector's promises about strain relief, sealing, and shielding either get kept or quietly dropped. [Connector Anatomy §5.7](../guide/05-connector-anatomy.md#57-emi-shielding-and-bonding) explains what the rear hardware does. This page is about picking one.

:::note[Scope]

Selection logic is engineering judgment. Category names and slash-sheet examples are cited from public manufacturer guides to SAE AS85049, the accessory specification for military circular connectors. The connector's own specification and the accessory manufacturer's interface tables decide what fits.

:::

## 1. Start from the function, not the catalog photo

Manufacturers organize backshells by what they do. Glenair's functional grouping is a usable checklist:[^glenairfn]

| Function | What it provides | Choose it when |
|---|---|---|
| Strain relief, non-environmental | A clamp that carries cable load into the shell | Protected interior, unshielded or separately terminated cable |
| Environmental | Strain relief plus a rear seal on the cable jacket | The rear of the connector is exposed to water or dust and the wire grommet alone is not the sealing plan |
| EMI/RFI, non-environmental | A 360° termination for the cable shield | Shielded cable in a protected space |
| EMI/RFI, environmental | Shield termination and rear sealing together | Shielded cable in an exposed location — the common rugged external case |
| Shrink boot adapter | A lip for a heat-shrink boot | Molded or booted harnesses where the boot provides strain relief and sealing |
| Banding or crimp-ring adapter | A platform to band or crimp a braid | Overbraided harnesses and repairable shield terminations |

Answer two questions before opening a catalog: does the cable have a shield that must bond to the shell, and is the rear of the connector exposed? Those two answers pick the row.

## 2. Then choose the geometry

- **Angle.** Straight, 45°, and 90° versions exist for most functions.[^glenairidx] Pick the angle from the cable route and the mating clearance, then check that the connector can still be coupled and torqued with the backshell installed.
- **Entry size.** The clamp or seal has a cable-diameter range. Measure the actual jacketed bundle, including any overbraid or boot.
- **Material and finish.** Match the connector shell's finish or use a tested-compatible one — see [Corrosion, Shell Finish, and Dissimilar Metals](corrosion-and-plating.md). Composite backshells exist where weight matters.[^glenairidx]
- **Coupling.** Self-locking and non-self-locking coupling nuts both exist; vibration environments usually want the self-locking version and a stated torque.

## 3. The interface is a connector-family property

A backshell threads onto the connector's accessory thread, and that thread and its anti-rotation teeth belong to the connector family and shell size. One AS85049 slash sheet commonly serves several families through a connector designator: Glenair's cross-reference lists a single environmental backshell designator covering AS50151, MIL-DTL-26482 Series 2, AS81703 Series 3, and MIL-DTL-83723 Series III connectors.[^glenairxref] The practical rules:

- Order by **connector family, series, and shell size**, not by shell size alone.
- Do not assume a 38999 backshell fits a 26482 shell of similar diameter, or the reverse.
- When a vendor's proprietary part number is used, record the AS85049 equivalent if one exists, so a second source can be found.

Slash-sheet examples, to show how the specification is organized:[^glenairidx]

| AS85049 slash sheet | Description |
|---|---|
| /19 | Straight environmental backshell |
| /18 | Straight RFI/EMI environmental backshell |
| /21 | Straight non-environmental strain relief |
| /23, /24 | 45° and 90° RFI/EMI non-environmental backshells |
| /26 | Adapter and crimp ring |
| /59, /60 | Straight shrink boot adapters |

## 4. Shield termination style

The backshell decides how the shield reaches the shell. The trade is between electrical quality, repairability, and assembly skill.

| Style | Strength | Cost |
|---|---|---|
| Band over a banding porch | Repeatable 360° bond, inspectable, common tooling | Needs the banding tool and the right band |
| Crimp ring | Compact, good bond | Single-use; rework means cutting it off |
| Conical ring or spring clamp inside an EMI backshell | Reworkable, no special tool | More parts; depends on correct stack-up |
| Individual shield pigtails to a ground ring | Handles many inner shields | The pigtail problem in [§5.7](../guide/05-connector-anatomy.md#57-emi-shielding-and-bonding) — keep them short and justify the choice |

Which ends bond and why is a system decision covered in [Cable Shielding, Grounding, and Bonding](shielding-and-grounding.md).

## 5. Record it

Put these on the cable drawing and in the [ICD](../../tools/connector-icd-template.md): backshell part number and specification equivalent, angle and clocking, entry size against measured cable diameter, shield termination method and tool, coupling torque, finish, and whether the rear seal is part of the ingress claim.

## What people get wrong

| Mistake | Consequence |
|---|---|
| Leaving the backshell off the BOM | No strain relief or shield bond; the contacts carry cable load |
| Ordering by shell size only | Wrong accessory thread; the part does not fit |
| Environmental backshell on a cable outside its diameter range | Rear seal leaks or crushes the cable |
| 90° backshell with no clocking called out | Cable exits the wrong direction; rework at installation |
| Different finish from the shell | Galvanic attack at the accessory thread |

Related: [Connector Anatomy](../guide/05-connector-anatomy.md) · [38999 deep dive](../families/07-mil-dtl-38999.md) · [What People Forget](../guide/what-people-forget.md).

## Sources

[^glenairfn]: Glenair, *Connector Backshells and Accessories* presentation — backshells by function: shrink boot adapters, non-environmental strain reliefs, environmental strain reliefs, non-environmental EMI/RFI backshells, environmental EMI/RFI backshells, and banding and crimp-ring adapters. Manufacturer overview, unversioned. <https://connect.glenair.com/presentations/pdf/connector-backshells-and-accessories.pdf>

[^glenairidx]: Glenair, *AS85049 Qualified Backshells and Connector Accessories* index — slash-sheet descriptions including /18, /19, /21, /23, /24, /26, /59, and /60; straight, 45°, and 90° configurations; composite versions. Manufacturer index to the specification, not the specification text. Checked 2026-12-18. <https://www.glenair.com/mil-spec/as85049-qualified-backshells-and-connector-accessories/pdf/index.pdf>

[^glenairxref]: Glenair, *MIL-DTL-85049 to Glenair commercial cross-reference* — connector designator A covering AS50151, MIL-DTL-26482 Series 2, AS81703 Series 3, and MIL-DTL-83723 Series III for the listed backshells. <https://www.glenair.com/mil-spec/pdf/mil-dtl-85049-to-glenair-commercial-cross-reference.pdf>
