---
id: rc-battery-connectors
title: "The RC Battery Connector Landscape"
description: "Identify the battery connector you're holding — Deans/T-plug, EC3/EC5, Traxxas, Tamiya-style, bullets, MR/MT trios, Anderson Powerpole — and the traps of a mixed-connector fleet."
slug: /hobby/rc-battery-connectors
sidebar_label: RC Battery Connectors
---

# The RC Battery Connector Landscape

The [XT page](xt-connectors.md) covers the XT30/60/90 ecosystem in depth. This page answers the question that comes right before it: **"what connector is on this battery?"** RC packs, chargers, ESCs, and vehicles ship with half a dozen incompatible power-connector ecosystems, most of them clone-heavy, and the fleet you inherit is usually mixed. Identify first; then standardize deliberately.

:::warning[Current claims on this page]

Apart from the sourced Anderson Powerpole example below, **this page gives no current ratings**. Deans-style, EC-style, Traxxas-style, Tamiya-style, and bullet connectors are mostly sold as clones with marketing numbers attached. Treat every amp figure as unverified until you find the manufacturer document for the exact part in your hand. The [XT page](xt-connectors.md) shows what a sourced rating looks like—and how much the test conditions matter.

:::

## The identification table

| You're holding | ID marks | Where you meet it | Watch out |
|---|---|---|---|
| **Deans-style / "T-plug"** | Two flat blades in a T, red shell | Older LiPo packs, park flyers; the genuine article is the W.S. Deans "Ultra Plug" — the original T-plug[^deans] | "T-plug" listings are clones of varying blade thickness and spring force; a loose mate heats at max current |
| **EC3 / EC5 (and IC3 / IC5)** | Blue/black shell molded over 3.5 mm / 5 mm bullets | Horizon Hobby ecosystem (E-flite, Spektrum); IC-series are the newer Smart-telemetry versions marketed as EC-mateable | Shell is the polarization; the bullets inside are the contacts. Verify IC↔EC mating claims against Horizon's own documentation before mixing |
| **Traxxas-style** | Flat high-current blades in a keyed shell with a latch tab | Traxxas vehicles and packs | Proprietary ecosystem; clone "Traxxas-compatible" quality varies widely |
| **Tamiya-style** | White nylon 2-pin shell, one chamfered corner | Older NiMH packs, budget chargers, toy-grade vehicles | The classic upgrade-me connector: high-resistance reputation, loose fits, and polarity that must be verified per pack — the shell keying does not guarantee the wires inside |
| **Bare bullet trios (2–8 mm)** | Individual gold barrel connectors under heat-shrink, usually ×3 | Motor↔ESC three-wire connections; big packs use 6–8 mm singles (anti-spark AS150-style on large aircraft) | No housing means no polarization — motor leads are swappable by design, but battery leads are not; insulate every joint fully |
| **MR30 / MT30 / MT60-style trios** | Keyed three-pin housings over bullet contacts | Motor↔ESC where builders want keyed, one-action disconnects; same AMASS-originated ecosystem as XT[^amass] | Same clone caveats as XT; digits in the name are not verified ratings |
| **Anderson Powerpole (PP15/45)** | Genderless single-pole housings that dovetail side-by-side, contact visible in the face | Bench supplies, amateur radio, combat robotics, power distribution | Now has a [full deep dive](anderson-powerpole.md) — the system, the family ladder, and the orientation discipline that stands in for polarization |
| **JST-RCY (red pair)** | Small red 2-pin latched pair | Light loads, small packs | Not a high-current connector — see the [families capsule](families.md) and [JST Is Not One Connector](jst-is-not-one-connector.md) |
| **XT30 / XT60 / XT90** | Yellow keyed shell, 2 bullet contacts, size steps | The de-facto standard for modern LiPo packs | The digits are *momentary* current per AMASS — the [XT page](xt-connectors.md) has the sourced table |

![Line diagram of six RC battery connector silhouettes: Deans T-blades, EC-style bullet shell, Traxxas-style, Tamiya-style, bare bullet, and Powerpole](/img/diagrams/hobby-rc-battery-id.svg)

*Face-on ID silhouettes — shape and blade/bullet geometry are the fastest tell. Schematic only; sizes not to scale between connectors.*

## The one sourced row: Anderson Powerpole

Anderson Power Products' PP15/45 Powerpole family is the documented outlier in this landscape: it offers **genderless, dovetail housings and multiple contact barrels**, covering #20 through #10 AWG across the contact lineup, with the series rated up to 55 A per pole per Anderson's product specifications — and housings dovetail together so you build multi-pole connectors from single poles.[^pp1545] That's why bench supplies and radio shacks standardize on it. The trap is the flip side of genderless: the **assembly convention** (the agreed red/black stacking arrangement) sets polarity. Check the exact housing style first. Standard and finger-proof PP15/45 housings cannot mate. The full system — the family ladder above 45 A, the standardized orientation, assembly discipline, and the extra checks needed for signal duty — now has its own page: the [Anderson Powerpole deep dive](anderson-powerpole.md).

## Before changing a battery connector

Prefer a correctly specified factory lead or adapter when practical. Disconnect the pack from the charger and load; the battery-side conductors **remain live**.

- Follow the pack and connector manufacturers' retermination instructions. If retermination is permitted, expose and finish **one conductor at a time**, fully insulating it before exposing the other. Never cut both battery leads together.
- Keep tools and loose strands from bridging terminals. Use an insulated work area and cover adjacent live contacts.
- Confirm polarity with a suitably rated meter and insulated probe tips before connecting the finished lead. Do not use continuity/resistance mode on an energized pack.
- For balance leads, avoid bridging adjacent cell taps; see the [XH page](jst-xh.md).

This controls the short-circuit hazard during connector work; it does not make a damaged pack suitable for repair.

## Traps

- **The adapter drawer.** A mixed fleet breeds adapters, and every adapter is two more connections, more resistance, and a hiding place for a bad joint — right in the highest-current path you own. Standardize the fleet on one ecosystem (calculated against your loads) and re-terminate; keep adapters for the charger bench, not the vehicle.
- **Unplugging under load.** Battery DC arcs. Same rule as everywhere in both guides: remove load current before disconnecting. An anti-spark/precharge feature limits connection inrush; it is not a load-break rating. See [power vs signal](power-vs-signal.md) and the [energized-connector warning](../decision-paths/high-current-dc-power.md).
- **Solder joints are the connector.** Most of these families use solder tabs or cups. A cold joint or wicked-stiff wire at the tab fails before the connector does — strain-relieve with heat-shrink past the joint, every time.
- **Polarity is your job.** Tamiya-style shells and bare bullets carry no trustworthy polarity convention, and even keyed shells only guarantee *orientation*, not that the pack was wired correctly. Meter the pack before its first connection to anything expensive.
- **Clone roulette, again.** Blade thickness, bullet spring force, plating, and shell fit vary between clones of every family here. Buy matched pairs from one source and inspect the mate.

## When to move to the engineering track

Fielded vehicles, bigger packs, or anything where load-break, touch safety, and fault current need documented answers: the [high-current DC path](../decision-paths/high-current-dc-power.md) (where Powerpole's bigger sibling, the Anderson SB family, lives), [rugged on a budget](../decision-paths/rugged-on-a-budget.md) for sealed vehicle wiring, and [When Hobby Connectors Are Not Enough](when-hobby-is-not-enough.md).

## Source status

Anderson PP15/45 figures are cited to Anderson's own product specifications,[^pp1545] the Deans/T-plug originator claim to W.S. Deans' own site,[^deans] and the MR/MT ecosystem attribution follows the AMASS sourcing on the [XT page](xt-connectors.md).[^amass] Everything else on this page is identification-level and deliberately rating-free — EC/IC (Horizon Hobby) and Traxxas publish limited public spec documentation, and clones dominate the market; source targets are tracked in [Hobby Source Notes](hobby-source-notes.md).

## Sources

[^pp1545]: Anderson Power Products, *Powerpole® PP15/45 Series* product specification — the smallest Powerpole housings; check standard versus finger-proof housings and the wire range for each contact; the lineup spans #20 through #10 AWG; rated up to 55 A per pole; genderless housings with dovetails for stacking multi-pole arrangements. Contact plating and mating-cycle ratings are configuration-specific; see the [Powerpole deep dive](anderson-powerpole.md). <https://p1.aprimocdn.net/idealindustries/5d665ad6-38c3-4088-98b6-b3f0007370ef/ap-web_product-assets_default_data-sheets_DS-PP1545_Original%20file.pdf>

[^amass]: Amass Connectors — official manufacturer site of Changzhou Amass Electronics (originator of the XT series; its catalog also covers the MR/MT motor-trio ecosystem). Ratings for genuine AMASS XT parts are sourced on the [XT page](xt-connectors.md). <https://www.amassconnectors.com/>

[^deans]: W. S. Deans Company — official manufacturer site: "home to the Ultra Plug®, the original T Plug," low-resistance power connectors from 2- to 8-pin, in production since 1955. Attribution claim only; no ratings are quoted from it. <https://www.wsdeans.com/>
