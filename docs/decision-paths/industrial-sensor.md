---
id: industrial-sensor
title: "Pick a connector for an industrial sensor"
description: "Pick a connector for an industrial sensor: M12 A-coded and M8 starting points, the specs that decide it, common traps, and the documentation bundle."
slug: /decision-paths/industrial-sensor
sidebar_label: Industrial sensor
---

# Pick a connector for an industrial sensor

If somebody says “industrial sensor cable,” this is probably the lane they mean: a sealed DC sensor, actuator, or IO-Link connection on a machine. M8 and M12 dominate for good reasons, but coding, pinout, cable style, and sealing details still decide the actual part.

## Use this when

- You are wiring a DC sensor, actuator, or IO-Link device.
- The connection lives in a factory or field environment and needs sealing and a positive coupling.
- You want a standard, easily-sourced ecosystem with molded cordsets available.

## Avoid this when

- You need gigabit-class Ethernet — see [Rugged Ethernet](rugged-ethernet.md).
- You need real power delivery — see [High-current DC power](high-current-dc-power.md).
- The connection is internal to a PCB — see [Internal PCB harnessing](internal-pcb-harnessing.md).

## Families to start with

- **M12 A-coded** — 4-pin A-coded is common for basic DC sensors. For IO-Link, check the electrical port class and cordset wiring before selecting the position count.
- **M8** — for small sensors where an M12 is physically too large (less current, fewer pins, smaller cable). See [M8 — the smaller sibling](../engineering/families/08-m12.md#86-m8--the-smaller-sibling).
- **7/8-inch "mini-change"** — the larger US-heritage circular for sensor/actuator *power* distribution; you'll meet it on splitter boxes and older North American plants.
- **DIN 43650 valve connectors ("Form A/B/C")** — the standard rectangular interface on solenoid valves and pressure switches; frequently the *other* connector on the same machine as your M12s.

![A molded M12 plug on a green cable beside an M8 cordset and M12 and M8 panel-mount receptacles](/img/photos/m12-m8-family.jpg)

*The usual sensor-cabling scale choice: M12 cordset and panel hardware beside the smaller M8 system. Photo: [Riep.](https://commons.wikimedia.org/wiki/File:M12_-_A.jpg), CC BY-SA 4.0, via Wikimedia Commons.*

See the [M12 deep dive](../engineering/families/08-m12.md) for coding and pinout detail.

## Search terms

- `M12 A-coded 4-pin panel mount sealed sensor connector`
- `M8 sensor connector molded cordset`
- `7/8 inch mini-change power cordset`
- `DIN 43650 form A solenoid valve connector`

## Specs to check

- Exact **coding** and **pinout** — not all 4-pin M12 pinouts are the same.
- **Current** per contact — A-coded connectors are commonly in a low-single-digit-amp class, but the exact figure is connector/cable/temperature dependent; confirm the datasheet (see [M12 §8.1](../engineering/families/08-m12.md)).
- **IP rating** of the *complete, mated* assembly — and whether the unmated panel side is sealed only when capped.
- **Coupling torque** — an example value only; use the manufacturer's number and a torque tool.
- **IO-Link** — record master and device port classes, the use of pins 2 and 5, the auxiliary supply and return if required, and the actual cordset wiring. See [IO-Link port classes](../engineering/families/08-m12.md#io-link-port-classes). vs. the gland range, and **vibration** requirement.
- **Signal level** — a 24 V switched sensor line is forgiving; mV analog or high-resolution measurement lines need low-level performance evidence, a suitable plating system, stable mechanics, and a defined signal error budget ([low-level signal contacts](../engineering/topics/low-level-signal-contacts.md)).

## Parts people forget

- The **mating cordset / connector** (both halves).
- A **cap** for the unmated panel connector.
- The **torque spec and tool**.

See [What People Forget](../engineering/guide/what-people-forget.md) for the full list.

## Common traps

- Assuming all 4-pin M12 pinouts are identical (they aren't).
- Using an A-coded port where the application actually needs D-, X-, or a power coding.
- Assuming the IP rating applies while the connector is unmated.

## Questions to ask a vendor/FAE

- What is the exact mating part, and is it available as a molded cordset in the lengths I need?
- What is the cable OD range for the field-wireable version?
- Is the IP rating stated mated, unmated, capped, or panel-mounted?
- What coupling torque is specified?
- What alternate coding/keying options exist so adjacent cables can't be swapped?

## Example documentation bundle

- A [connector selection table](../tools/connector-comparison-matrix.md) row with the requirement, candidates, and choice.
- A source-controlled **pinout**.
- A [cable drawing](../tools/cable-drawing-template.md) and an [ICD entry](../tools/connector-icd-template.md).

Related: [Decision Examples](../engineering/guide/09-decision-examples.md) · [Selection Workflow](../engineering/guide/04-connector-selection-workflow.md).
