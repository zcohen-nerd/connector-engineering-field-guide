---
id: underwater-connectors
title: "Underwater and Pressure-Rated Connectors"
description: "What changes when a connector has to work submerged: wet-mate and dry-mate families, pressure as the governing requirement, and the questions an IP code cannot answer."
slug: /underwater-connectors
sidebar_label: Underwater Connectors
---

# Underwater and Pressure-Rated Connectors

Below the waterline, the IP code stops being the requirement. Depth, duration, and what state the connector is in when it gets wet take over. This page is an orientation for engineers who know rugged topside connectors and now have an interface that will be submerged. It is not a subsea design guide.

:::warning

If the interface carries significant power, operates at depth, or protects a pressure hull, the connector manufacturer's application engineer and a subsea-experienced reviewer should own the selection. This page helps you frame the requirement and ask useful questions.

Apart from the one cited manufacturer description, the content here is engineering judgment and general industry vocabulary. No depth, pressure, or electrical rating is quoted, on purpose.

:::

## 1. Why IP68 is not the answer

[Quick-Reference A1](../../appendix/quick-reference-tables.md) notes that IP68 means continuous immersion at a depth and duration the manufacturer states. That statement is usually shallow and short compared with a deployment. An IP code also says nothing about pressure cycling, mating while wet, galvanic attack in seawater, or what happens to an unmated half. The [sealed enclosure feedthrough path](../../decision-paths/sealed-enclosure-feedthrough.md) draws the same line from the enclosure side.

The requirement to write instead:

| Field | Record |
|---|---|
| Depth or pressure differential | Maximum operating and test values |
| Duration and cycling | Continuous deployment time and number of pressure cycles |
| Medium | Seawater, fresh water, oil-filled housing |
| Mating state at the time of wetting | Mated dry then submerged, mated wet on deck, or mated underwater |
| Unmated exposure | Whether either half is ever submerged open, and with what cap |
| Open-face pressure | Whether a bulkhead half must hold pressure with nothing mated |
| Electrical state while mating | De-energized, or live |

## 2. Three families of solution

These terms are general industry vocabulary; confirm each manufacturer's own definitions.

| Family | What it means in practice | Typical use |
|---|---|---|
| Dry-mate | Mated in air, then submerged. Sealing depends on a clean, dry, correctly greased interface at mating | Instruments and vehicles recovered to the deck for servicing |
| Wet-mate, rubber-molded | Can be mated with water present; the elastomer body wipes and seals around each contact | General-purpose underwater equipment; the common low-cost choice |
| Underwater-mateable, pressure-balanced | Designed for connection at depth, often by a vehicle or diver, with oil-filled or pressure-compensated contact chambers | Seabed infrastructure and long-term installations; a different cost class |

A fixed alternative sits beside all three: the **penetrator**, a water-blocked cable entry with no mating interface. Where nothing needs to disconnect, it removes the failure point.

SubConn is the familiar example of the rubber-molded family. Its manufacturer describes it as a wet-mate system offered from shallow-water use to full-ocean-depth ratings, in circular, low-profile, metal-shell, power, data, and coax series, with locking sleeves and blank plugs as catalog accessories and water-blocked penetrators alongside the connectors.[^subconn] That breadth is typical of the family and is why the series name alone tells you little: depth rating, contact count, and voltage belong to the exact part.

## 3. What carries over from topside practice, and what does not

Carries over unchanged:

- The connector is a system. Locking sleeves, dummy plugs for unmated halves, and the cable termination are part of the pressure boundary and belong on the bill of materials. See [What People Forget](../guide/what-people-forget.md).
- Dissimilar metals. Seawater is the electrolyte that makes every material pairing matter. See [Corrosion, Shell Finish, and Dissimilar Metals](corrosion-and-plating.md).
- Not load-break. Treat every underwater connector as de-energized-mating-only unless the exact product documentation says otherwise. See the [energized-connector warning](../../decision-paths/high-current-dc-power.md).

Does not carry over:

- **Sealing by torque and gasket.** Rubber-molded connectors seal by elastomer interference and depend on the manufacturer's lubrication and handling instructions. Follow them exactly; improvised grease or a dry mate damages the seal surfaces.
- **The cable as an accessory.** Underwater, the cable jacket and the molded termination are part of the seal. A connector molded to one jacket material may not bond to another. Specify the cable and the termination together.
- **Unmated tolerance.** Many topside connectors tolerate being left open in a dry cabinet. An underwater half left open floods, corrodes, or, on a bulkhead, becomes a leak path into the housing.

## 4. Questions for the manufacturer

- What are the rated and tested depths, and for how long and how many cycles?
- Is the rating for the mated pair, and what is the open-face rating of the bulkhead half?
- What cable types and jacket materials can be molded or terminated, and by whom?
- What lubricant, cleaning, and mating procedure is required, and what is the mating-cycle life under it?
- What are the voltage and current ratings in water, and is any energized mating permitted?
- Which body material options exist, and what are they compatible with on my housing?

## What people get wrong

| Mistake | Consequence |
|---|---|
| Specifying "IP68" for a submerged interface | A part rated for a shallow, short test at depth and duration it was never tested to |
| No dummy plug on the unmated half | Flooded contacts and corrosion before the next dive |
| Mating dry or with the wrong lubricant | Torn or rolled seals; a leak that appears under pressure |
| Choosing the connector before the cable | A termination that cannot be molded to the required jacket |
| Unplugging under power | Arcing in a conductive medium; destroyed contacts |

Related: [Sealed enclosure feedthrough](../../decision-paths/sealed-enclosure-feedthrough.md) · [Corrosion, Shell Finish, and Dissimilar Metals](corrosion-and-plating.md) · [Wire and Cable Selection](wire-and-cable.md).

## Sources

[^subconn]: MacArtney, *SubConn* product overview — described as a wet-mate connectivity system for underwater technology, covering shallow-water use to full-ocean-depth rating; series including circular, micro circular, low profile, metal shell, power, data, coax, and penetrators; locking sleeves and blank plugs among the accessories. Manufacturer overview page; ratings are per part. Checked 2026-12-18. <https://www.macartney.com/connectivity/subconn/>
