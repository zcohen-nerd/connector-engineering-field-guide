---
id: m12-sensor-interface
title: "Worked Example: M12 Sensor Interface"
description: "A worked M12 selection for a sensor + industrial-Ethernet interface — A-coded and X-coded reasoning, candidates and rejections, pinout discipline, and the documentation bundle."
slug: /examples/m12-sensor-interface
sidebar_label: M12 Sensor Interface
---

# Worked Example: M12 Sensor Interface

“The sensors need to plug in somewhere” is not an interface definition, so this example keeps going until it has a documented M12 architecture. It applies the [Industrial sensor](../decision-paths/industrial-sensor.md) and [Rugged Ethernet](../decision-paths/rugged-ethernet.md) paths to one real machine layout, with the [M12 deep dive](../engineering/families/08-m12.md) supplying the technical detail.

:::info[Illustrative composite — not a case report]

The scenario below is an illustrative composite, informed by a sanitized real-world A-coded/X-coded selection but not a report of any single project. The *reasoning* is the point, and the deep dive, decision paths and example equipment documentation carry the sources.

:::

![A group of M12 and M8 industrial cordsets and panel receptacles in several body and cable-exit styles](/img/photos/m12-m8-family.jpg)

*The worked example standardizes on M12, but the physical ecosystem still contains panel receptacles, molded cordsets, field-wireable bodies, and different cable exits. The exact device, coding, mounting, and service plan choose among them. Photo: [Riep.](https://commons.wikimedia.org/wiki/File:M12_-_A.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via Wikimedia Commons.*

:::warning[Read this as reasoning, not a shopping list]

Like the [Selection Packet](connector-selection-packet.md), this example teaches *how to decide and document*. Part numbers, counts, and lengths marked `J-` or `TBD` are placeholders. A real project replaces every one with an exact, datasheet-verified value. Don't reuse a rating from this page just because it looks close.

:::

## Release status

This is an architecture study. Exact receptacle/cordset part numbers, complete pin-view drawings, load and environmental limits, wrong-port checks, and acceptance/qualification evidence remain to be selected and reviewed. A documented family choice is not a released cable or interface.

## Scenario

A small automated assembly-and-test cell on a factory floor: a machine frame carrying part-presence sensors (inductive proximity and photoelectric), one IO-Link distance sensor on the test station, and a machine-vision camera on the inspection station whose Ethernet run goes back to the cell controller. The cell sits near a washdown area — the frame sees splash and hose mist, not submersion — and it lives on casters: it gets rolled out for maintenance, which means cables get unplugged and replugged by whoever is on shift, not by the people who built the cell.

That last sentence is most of the connector requirement. The sensors themselves are ordinary; what needs engineering is a *sealed, keyed, serviceable, documented* way for a rotating cast of technicians to disconnect and reconnect the cell without creating wiring faults.

## 1. Requirements summary

| # | Requirement | Value | Source | Status |
|---|---|---|---|---|
| R1 | Environment | Splash/mist zone; target sealed-when-mated (IP class TBD from plant spec); indoor temperature range TBD | Plant washdown spec TBD | TBD |
| R2 | Sensor circuits | *n* × discrete DC sensors (TBD count) + 1 × IO-Link device | Cell I/O list TBD | TBD |
| R3 | Data | One Ethernet run, camera → controller; verify required PHY rate, both port interfaces and PoE. Example camera port below is fixed X-coded. | Camera and controller datasheets | Open pending equipment selection |
| R4 | Power | Sensor power over the sensor cordsets; per-circuit current TBD vs. exact part ratings | Device datasheets TBD | TBD |
| R5 | Service model | Shift technicians must be able to disconnect and reconnect at the frame without tools. Physically prevent every prohibited cable/port swap. | Maintenance plan TBD | **Open** — verify coupling and cross-mating |

## 2. Candidates considered

**For the sensor circuits**, per the [Industrial sensor path's](../decision-paths/industrial-sensor.md) families-to-start-with:

- **M12 A-coded** — the common industrial default for DC sensors and I/O, and a candidate for IO-Link after the master and device class check ([§8.1](../engineering/families/08-m12.md)). **Provisional pending R5.**
- **M8** — viable for the compact sensors, and worth considering where space is tight. Rejected here as a *standardization* decision, not a technical one: keeping one shell size can simplify spares, but stock and installation instructions still depend on the exact connectors. Keep M8 available if a different shell size helps physically block a prohibited swap.
- **Hardwired cable glands into a junction box** — cheapest on day one, rejected on the service model (R5): every sensor swap becomes a wiring job inside a sealed box, done by whoever is on shift — the unplug-to-service model the [Industrial sensor path](../decision-paths/industrial-sensor.md) is built around, inverted.
- **Sealed automotive families ([DT-style](../engineering/families/deutsch.md))** — good connectors in their own lane ([rugged on a budget](../decision-paths/rugged-on-a-budget.md)), rejected because the sensor ecosystem ships M12/M8 cordsets off the shelf; fighting the ecosystem means custom pigtails everywhere.

**For the Ethernet run**, per the [Rugged Ethernet path](../decision-paths/rugged-ethernet.md):

- **M12 X-coded** — use the mate specified for the fixed camera port. For example, Basler’s a2A5328-4gmIP67 has an eight-position X-coded female Ethernet port and supports 100/1000 Mbit/s. The camera end takes the specified X-coded male even at 100 Mbit/s. The controller-end termination follows its own port.[^basler]
- **M12 D-coded** — a candidate for a designer-controlled 10/100BASE-TX interface. It cannot mate directly with the example X-coded camera port. Evaluate pair mapping and the complete channel before introducing any transition.
- **Sealed/rugged RJ45** — workable, rejected on the path's own checklist concerns (latch protection and sealing at a frequently-unplugged interface) plus the standardization argument: the cell already speaks M12.

## 3. Decision matrix

Structure per the [comparison matrix template](../tools/connector-comparison-matrix.md); scores are illustrative of the reasoning above, not measurements.

| Criterion | M12 A-coded (sensors) | Hardwired glands | Notes |
|---|---|---|---|
| Environment / sealing | Sealed when mated and torqued — verify the exact assembly ([§8.3](../engineering/families/08-m12.md)) | Sealed but service-hostile | mated *and* unmated states both matter |
| Electrical fit | Verify per-circuit current vs. exact part rating | n/a | family figures are not part ratings |
| Ecosystem / sourcing | Off-the-shelf cordsets, multiple vendors | custom every time | R5 favors replaceable cordsets |
| Service model | Replaceable cordsets. Screw-lock torque and identical A-coded ports leave R5 open. | Wiring job per swap | Check the coupling procedure and every prohibited mate. |

## 4. Provisional architecture

| Ref | Interface | Family/coding | Why |
|---|---|---|---|
| J-1…J-*n* | Discrete sensor circuits | M12 A-coded, 4-pin, panel receptacles on the frame's junction blocks | [Industrial sensor path](../decision-paths/industrial-sensor.md) + R2. R5 remains open. |
| J-*io* | IO-Link distance sensor | M12 A-coded candidate. Verify Class A or B against both devices and specify the wired contacts. | R2. Check [port class and pin mapping](../engineering/families/08-m12.md#io-link-port-classes). |
| J-*cam* | Camera Ethernet | X-coded at the example camera. Controller-end connector TBD. Shielded run. | R3 + [Rugged Ethernet path](../decision-paths/rugged-ethernet.md) |

Record count, placement and panel-vs-inline decisions per run in the cable drawings.

### R5 service and cross-mating review

**Tool-free service remains open.** For screw-lock M12, obtain the coupling instructions for the exact pair and check the tools and torque needed after every reconnect. If a torque tool is required, the pair fails R5 as written. To retain screw-lock, obtain an approved change to the service requirement and document the procedure. If R5 must remain tool-free, evaluate a documented tool-free coupling supported by both mating halves and confirm its sealing and retention in the required service conditions.

The provisional layout below screens cable classes against ports. Expand it to every cable and port after assigning exact parts, as in the [control-box cross-mating review](rugged-control-box.md#port-to-cable-mating-review).

| Cable → port | Intended discrete port | Other discrete ports | IO-Link port | Camera port |
|---|---|---|---|---|
| Each discrete sensor cordset at the frame end | Intended pair, verify | Fits identical interfaces if used. Fails R5 for any prohibited swap. | Check exact interfaces | Candidate block by different coding |
| IO-Link cordset at the frame end | Check exact interfaces | Check exact interfaces | Intended pair, verify mechanical fit and port class | Candidate block by different coding |
| Camera cordset at the frame end | Candidate block by different coding | Candidate block by different coding | Candidate block by different coding | Intended pair, verify |

Include the reverse direction for each substitution and assess any interchangeable cable ends. For every prohibited pair, use the drawings to select a physical exclusion such as a distinct key, connector family or captive routing that prevents the cable from reaching the wrong port. Verify each exclusion on representative hardware. Labels and pin-count differences alone cannot close R5. Record the result before approving the architecture.

## 5. Pinout and wiring discipline

Standing rules from the deep dive govern every assignment:

- Pin assignments come from the device datasheet and go into the ICD — wire-color conventions (e.g. the common A-coded brown/white/blue/black scheme) are **example-only, never design authority** ([Source Notes](../appendix/source-notes.md)).
- Verify the channel end to end. Check both endpoint pin maps, PHY rate, cable category, pair mapping, PoE role and power path if used, shield bonding, and the environmental rating of each mated assembly.
- Every value verifies against the exact part per [§8](../engineering/families/08-m12.md); record standard edition and datasheet revision in the ICD.

## 6. Molded vs. field-wireable

Decision made with [§8.2's table](../engineering/families/08-m12.md): **molded cordsets** for every production run — best sealing and repeatability, and the unplug-to-move service model consumes *cordsets*, not terminations. Stock the lengths the cell actually needs, plus spares. A small **field-wireable kit** lives in the maintenance crib for emergency repair only, with the explicit rule that any field-terminated cable is a temporary article: log it, and replace it with the molded part at the next planned stop.

## 7. Documentation bundle

What "done" looks like for this interface, tying the [templates](../tools/index.md) together:

- [ ] Requirements table (above) with sources filled in
- [ ] [Comparison matrix](../tools/connector-comparison-matrix.md) with the real scoring
- [ ] Pinout + [cable drawing](../tools/cable-drawing-template.md) per run
- [ ] [ICD entries](../tools/connector-icd-template.md) — coding, torque, keying, mating-part references
- [ ] [M12 coding cheat sheet](../tools/m12-coding-cheat-sheet.md) checklist: standard edition + datasheet revision recorded
- [ ] R5 evidence for the selected coupling procedure and physical exclusion of every prohibited cable/port pair
- [ ] [Harness inspection checklist](../tools/harness-inspection-checklist.md) run on the built cables

### Requirements and evidence at review

| Requirement | Evidence in this example | Result | Remaining evidence |
| --- | --- | --- | --- |
| R1. Environment | Sealing comparison and capped-state checks | Open | Plant environment limits and complete assembly ratings |
| R2. Sensor circuits | Provisional ports and IO-Link class check | Allocated | Device I/O list, master/device port classes and cordset pin maps |
| R3. Camera data | Basler example pins down the camera-end interface | Partial | Exact selected endpoints, link rate, PoE and channel verification |
| R4. Sensor power | Per-circuit current check in the requirements and matrix | Open | Supply/load budget, loaded-contact and cable ratings |
| R5. Tool-free service and physical mis-mating prevention | Coupling and cross-mating review | Open | Exact coupling instructions and a recorded result for each prohibited swap |

## 8. What would change if…

- **R3 comes back 10/100** — keep X coding at the fixed X-coded camera and verify the whole channel at the required rate. If both ports are designer-controlled, compare D and X against rate, PoE, installed spares and future upgrades.
- **A circuit outgrew the A-coded current class** — move that circuit to a power coding (L/T/S/K) per [§8.1](../engineering/families/08-m12.md), not to "probably fine."
- **The cell moved into the direct washdown zone** — re-verify every mated *and unmated* rating against the plant spec ([§8.3](../engineering/families/08-m12.md)), add caps to every unmated receptacle, and re-run the [sealed enclosure feedthrough path](../decision-paths/sealed-enclosure-feedthrough.md) for the junction-block panels.
- **Someone proposes "just use one big multipole"** — that's the [removable machine module path's](../decision-paths/removable-machine-module.md) problem statement; run it honestly before deciding.

:::note

These examples illustrate *structure and process*, not a released design. The datasheet, applicable standard, and program requirements decide the actual values.

:::

## Sources

[^basler]: Basler, *a2A5328-4gmIP67*, Camera Connectors / Ethernet Connector. The 100/1000 Mbit/s camera uses an eight-pin female X-coded port and specifies a male X-coded mate. <https://docs.baslerweb.com/a2a5328-4gmip67>
