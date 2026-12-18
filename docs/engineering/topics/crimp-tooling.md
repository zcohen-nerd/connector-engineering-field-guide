---
id: crimp-tooling
title: "Crimp Tooling for Machined Contacts"
description: "How to select and control crimp tooling for removable machined contacts: tool frame, positioner or turret, selector setting, gaging, and the records that make a crimp reviewable."
slug: /crimp-tooling
sidebar_label: Crimp Tooling
---

# Crimp Tooling for Machined Contacts

A crimp is qualified as a system: contact, wire, tool frame, positioner, and selector setting. Change any one and the crimp that looks identical is a different, untested joint. [Connector Anatomy §5.2](../guide/05-connector-anatomy.md#52-termination-types) makes the argument; this page covers how the tooling is actually chosen and controlled for the removable machined contacts used in mil-style circulars and DEUTSCH-class sealed connectors. Open-barrel stamped terminals are covered from the bench side in [Crimping](../../hobby/crimping.md).

:::note[Scope]

Tool identities and ranges are cited from the tool maker's public literature. The contact's own specification and the connector manufacturer's application document name the approved tool, positioner, and setting for a given contact and wire. This page does not reproduce those tables.

:::

## 1. The three-part answer

Asking "what crimper do I need?" has three parts, and all three go on the drawing.

| Part | What it is | Where the answer comes from |
|---|---|---|
| Tool frame | The indent crimper itself, sized for a wire range | The contact specification or application document |
| Positioner or turret | The locator that holds the contact at the right depth under the indenters | Same document; it is specific to the contact |
| Selector setting | The crimp depth for the wire gauge in use | The data plate on the positioner or the application document |

## 2. The two standard frames

Most removable mil-style contacts are crimped with one of two eight-impression indent hand tools.

| Military part number | Common commercial name | Wire range | Locator style |
|---|---|---|---|
| M22520/1-01 | DMC AF8 | 12 to 26 AWG | Turret heads and single positioners, plus an adjustable head for lab work[^af8] |
| M22520/2-01 | DMC AFM8 | 20 to 32 AWG | K-series positioners[^afm8] |

Both use a full-cycle ratchet, so the tool will not release until the crimp is complete.[^af8ergo] The specification family is moving from MIL-DTL-22520 to SAE AS22520; either designation may appear on a drawing.[^af8]

The ranges overlap from 20 to 26 AWG. Which frame applies there is set by the contact, not by preference: a small contact needs the smaller tool's positioner geometry even when the wire would fit the larger one.

DEUTSCH solid contacts use their own tool. The HDT-48-00 hand tool covers size 20, 16, and 12 solid contacts with a wire-size dial instead of a separate positioner, and its instruction sheet gives the strip lengths and inspection criteria.[^hdt48] Stamped-and-formed DEUTSCH contacts need different tooling entirely — see the [DEUTSCH deep dive](../families/deutsch.md#4-the-contact-system-trap-solid-vs-stamped-and-formed).

## 3. Gaging: prove the tool before the crimp

An indent crimper is a measuring instrument that wears. Each frame has a go/no-go gage check that is done with the tool closed at a stated selector setting: the "go" end must pass freely between the indenter tips, and the "no-go" end must not pass through.[^af8ergo] The standard gage for the two frames above is the M22520/3-1.[^afm8]

- Gage at the interval your quality system sets, and at minimum before a build and after any drop or suspected damage.
- Record the tool serial number and gage result with the build. A crimp with no tool traceability cannot be dispositioned later.
- Never crimp the gage.

## 4. A setup sequence

1. Identify the exact contact part number and the wire: gauge, stranding, plating, and insulation diameter. See [Wire and Cable Selection](wire-and-cable.md).
2. From the contact's specification or application document, read the tool frame, positioner or turret, and selector setting for that wire gauge.
3. Gage the tool.
4. Strip to the specified length. Inspect for nicked or missing strands.
5. Make sample crimps on the production wire and contact lot. Inspect them against the document's criteria; for many machined contacts that includes the conductor being visible in the inspection hole and the indent pattern sitting between the inspection hole and the barrel end.[^hdt48]
6. Pull-test samples to the requirement the program or the workmanship standard sets, and record the values.
7. Crimp production parts, then seat and tug-check each contact in the connector with the specified insertion tool.

## 5. What goes on the drawing

- Contact part number, wire specification, and gauge
- Tool frame, positioner or turret, and selector setting
- Strip length
- Inspection criteria and pull-test requirement, with the governing workmanship standard (see [Selection Workflow, Step 4](../guide/04-connector-selection-workflow.md))
- Insertion and extraction tool part numbers for the connector's retention system
- Gage type and check interval

## What people get wrong

| Mistake | Consequence |
|---|---|
| Right frame, wrong positioner | Indents land in the wrong place; the crimp passes a glance and fails in vibration |
| Selector left at the last job's setting | Over- or under-crimp; cracked barrel or loose conductor |
| Using an open-barrel or generic crimper on a machined contact | No qualified crimp at all |
| No gage check | A worn tool produces a production lot of marginal crimps |
| Solid-contact tool on stamped contacts | Plausible-looking crimps that do not meet specification |
| Tooling ordered after the connectors | The build waits on a tool with its own lead time |

Related: [Connector Anatomy §5.2](../guide/05-connector-anatomy.md#52-termination-types) · [Harness Inspection Checklist](../../tools/harness-inspection-checklist.md) · [What People Forget](../guide/what-people-forget.md).

## Sources

[^af8]: Daniels Manufacturing Corporation (DMC), *AF8 (M22520/1-01) Standard Adjustable Crimp Tool* data sheet — qualified to MIL-DTL-22520/1, wire range 12 through 26 AWG, turret heads and positioners listed under M22520/1-02 onward, adjustable head UH2-5, with a note that the change to SAE AS22520 is in process (manufacturer-authored, distributor-hosted copy). <https://www.farnell.com/datasheets/2607084.pdf>

[^afm8]: Daniels Manufacturing Corporation (DMC), *AFM8 (M22520/2-01) Miniature Adjustable Crimp Tools* data sheet — wire sizes 20 through 32 AWG, K-series positioners, eight-impression crimp, gaging with the M22520/3-1 go/no-go gage (manufacturer-authored, distributor-hosted copy). <https://mouser.com/catalog/additional/DMC_Tools_AFM8_Positioners.pdf>

[^af8ergo]: Daniels Manufacturing Corporation (DMC), *AF8-ERGO Instruction Manual* — crimp range 26 to 12 AWG for machined contacts, full-cycle ratchet, and the go/no-go gaging procedure with the tool fully closed (manufacturer-authored, distributor-hosted copy). <https://www.farnell.com/datasheets/4812471.pdf>

[^hdt48]: TE Connectivity DEUTSCH, *Crimp Tool HDT-48-00* instruction sheet, document 0425-071-0000 Rev D (15 January 2018) — size 20, 16, and 12 contacts with a wire-size dial; strip lengths; inspection criteria including strands visible through the inspection hole and the crimp centered between the barrel end and the inspection hole (manufacturer-authored, distributor-hosted copy). <https://www.deutschconnector.com/downloads/HDT-48-00%20Instructions.pdf>
