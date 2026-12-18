---
id: sealed-enclosure-feedthrough
title: "Pick a connector for a sealed enclosure feedthrough"
description: "Pick a connector for a sealed enclosure feedthrough: 38999 jam-nut or flange, sealed M12 panel mounts — gaskets, panel thickness, torque, and IP traps."
slug: /decision-paths/sealed-enclosure-feedthrough
sidebar_label: Sealed enclosure feedthrough
---

# Pick a connector for a sealed enclosure feedthrough

Drilling a hole in a sealed box is easy. Getting power or signals through that hole without turning it into the leak path is the actual job. The panel cutout, gasket, mounting hardware, cable exit, and unmated condition all count.

## Use this when

- You need to get a circuit through a panel while keeping the box sealed.
- Panel sealing, gasket compression, and internal termination all matter.

## Avoid this when

- Pressure or sustained submersion exceeds the selected assembly's evidence — investigate a pressure-rated connector or penetrator with a documented depth, pressure differential, duration, medium, and mating state. Hermetic, potted, and elastomer-sealed subsea designs are different solutions; an IP label alone does not establish their pressure capability. [SubConn's pressure-rated elastomer-sealed products](https://www.macartney.com/connectivity/subconn/) illustrate why submersion does not universally require a hermetic construction. See [Underwater and Pressure-Rated Connectors](../engineering/topics/underwater-connectors.md) for how to write that requirement.

## Families to start with

- **[MIL-DTL-38999](../engineering/families/07-mil-dtl-38999.md) jam-nut or flange** panel receptacles for rugged sealed I/O.
- **[Sealed M12 panel](../engineering/families/08-m12.md)** receptacles for industrial sealed I/O.
- **Sealed-automotive flange receptacles** — DEUTSCH DT flange / HD30 bulkhead class — where budget field wiring passes a wall and nothing requires mil hardware. See the [DEUTSCH deep dive](../engineering/families/deutsch.md).
- **Hermetic / potted penetrator** where pressure or gas-tightness is required.

![Disassembled plastic cable gland showing the panel nut, threaded body, rubber sealing insert, washer, and compression nut](/img/photos/cable-gland-disassembled.webp)

*A cable gland is the fixed-cable alternative to a detachable connector. Its panel nut, body, elastomer insert, washer, and compression nut form one mechanical and sealing system; cable diameter and installation determine whether it works. Photo: [Leotard](https://commons.wikimedia.org/wiki/File:Cable_gland05.jpg), CC0 1.0, via Wikimedia Commons; resized and converted to WebP.*

See [Decision Examples](../engineering/guide/09-decision-examples.md).

## Search terms

- `38999 jam nut receptacle sealed panel mount`
- `M12 panel mount sealed receptacle`
- `hermetic connector feedthrough`

For a pressure or leak-tight boundary, also specify differential pressure/depth, duration, medium, temperature range, allowable leakage and its measurement method, and whether mating occurs wet, dry, or under pressure. Termination style is a separate choice.

## Specs to check

- **IP rating / depth** required, and for any IP68 claim the **manufacturer-stated depth and duration**.
- **Panel gasket / O-ring** and **panel thickness / cutout**.
- **Coupling and jam-nut torque**.
- **Internal termination** — how the circuit continues inside the box.
- **Wire seal** sizing and **unused-cavity plugs**.

![Separate generic sectional sketches identify the mating seal, rear-entry seal, and panel gasket, followed by an unmated face and possible environmental cap.](/img/diagrams/connector-sealing-boundaries.svg)

*These are separate boundaries to review, not evidence of an IP rating. Verify rear entries on both halves and the complete assembly’s tested mated, unmated, or capped configuration. An exposed face does not by itself establish a leak path through the enclosure.*

## Parts people forget

- The **panel gasket / O-ring**.
- A **cap** for the unmated exterior connector.
- Correct **wire-seal sizing** and **sealing plugs** for unused cavities.

See [What People Forget](../engineering/guide/what-people-forget.md).

## Common traps

- Confusing **IP67 with IP68** (IP67 ≈ 1 m / 30 min; IP68 = the manufacturer's stated depth/duration).
- Using a standard IP67 part where there is real pressure.
- Treating **RTV as "sealing"** instead of a rated gasket.
- No unmated cap; undersized wire seal defeating the whole connector's seal.

## Questions to ask a vendor/FAE

- Is the IP rating stated for the mated assembly, the unmated/capped connector, and the panel interface?
- For IP68, what exact depth and duration?
- What panel thickness range and cutout does the jam-nut/flange support?
- What gasket/O-ring and torque are specified?

## Example documentation bundle

- A [selection table](../tools/connector-comparison-matrix.md) row with the sealing target.
- A source-controlled **pinout** and the internal termination plan.
- A [cable drawing](../tools/cable-drawing-template.md) and [ICD entry](../tools/connector-icd-template.md) recording IP target, panel thickness, gasket, and torque.

Related: [Decision Examples](../engineering/guide/09-decision-examples.md) · [Connector Anatomy §5.5–5.6](../engineering/guide/05-connector-anatomy.md).
