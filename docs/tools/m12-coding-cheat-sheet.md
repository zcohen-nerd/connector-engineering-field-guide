---
id: m12-coding-cheat-sheet
title: M12 Coding Cheat Sheet
description: "One-page M12 coding reference: A/B/D/X and the power codings, what each is for, the keyway faces, and what to record before committing to a part."
slug: /tools/m12-coding-cheat-sheet
sidebar_label: M12 Coding Cheat Sheet
---

# M12 Coding Cheat Sheet

This is the print-friendly version of [§8.1 in the M12 deep dive](../engineering/families/08-m12.md). Use it to get into the right neighborhood, then let the exact part's datasheet make the final call.

The keyway and insert geometry keep different codings from mating. Exact geometry comes from IEC 61076-2-101/-109/-111 and the manufacturer drawing. The standards make cross-vendor interoperability possible, not automatic: you still need to check code, pin count, gender, shielding, sealing, torque, and the full cable assembly.

## The codings

| Code | Pins | Primary use | Practical note |
|---|---|---|---|
| A | 3/4/5/8/12 common; 2 to 17 available | DC sensors, actuators, I/O, IO-Link, some CAN | 4-pin A-coded is extremely common for basic industrial sensors. Higher counts are usually signal-only at reduced voltage and current.[^iec101] For IO-Link, verify the electrical port class and wiring as well as A coding. Class B requires five wires.[^iolink] |
| B | 4 or 5 | PROFIBUS and similar fieldbus | Less common in new systems; keyed differently from A. Two-position variants also exist.[^m12coding] |
| D | 4 | 10/100BASE-TX industrial Ethernet | 4-pin; commonly used for 10/100 Mbps; not rated for GbE/10G |
| X | 8 | Gigabit / 10G-class industrial Ethernet | 8-pin, shielded; used for GbE/10G applications |
| L | 4 or 4+FE | Higher-current DC power (e.g. PROFINET power) | Four power contacts. Verify whether the assembly includes functional earth (FE). Binder 4+FE examples are 12 A/16 A at 63 V DC. Phoenix Contact 1425640 is a four-position example.[^m12lt][^m12l4] |
| T | 4 | DC power (dedicated) | 4 contacts per DIN EN 61076-2-111[^m12lt]; vendor example rating 12 A at 63 V DC — verify exact rating by catalog |
| S | 2+PE or 3+PE | AC power | Binder examples use two or three power contacts plus protective earth (PE). Verify the exact assembly, rating and pin assignments.[^m12s] |
| K | 4+PE | AC power | 4 power contacts + PE (protective earth); the 630 V AC class is an example configuration per IEC 61076-2-111[^m12k], not a universal M12 rating — verify exact current, voltage, and pinout by standard edition and catalog/application |
| Y | 8 (4 power + 4 data) | Hybrid power and 100 Mbit/s data in one connector | Covered by IEC 61076-2-113. HARTING's example is 6 A / 50 V on the power contacts with Cat 5 data contacts. Less common; verify that both devices support it.[^m12coding] |

![Schematic face views of M12 A, B, D, and X codings](/img/diagrams/m12-coding-faces.svg)

*Schematic face views of the four most common codings.*

## Which standard covers what

- **IEC 61076-2-101** — many common A/B/D signal/data codings.[^iec101]
- **IEC 61076-2-109** — X- (and H-) coded high-speed data.[^iec109]
- **IEC 61076-2-111** — power codings such as S/T/K/L.[^iec111]
- **IEC 61076-2-113** — the Y-coded hybrid power-and-data interface.[^m12coding]

## The two mix-ups this sheet exists to prevent

- **A-coded current:** many A-coded M12 connectors are in the ~4 A class within common standard/catalog scopes,[^iec101] but the exact rating depends on the connector, cable assembly, wire gauge, loaded contacts, and temperature. Use L-, T-, or other power codings where the exact datasheet supports the load.
- **D vs. X:** Match fixed equipment ports first. D-coded is a common choice for a designer-controlled 10/100BASE-TX link.[^iec101] X-coded supports GbE/10G-class links[^iec109] and may be required by equipment running at lower rates. Verify pair mapping, shielding, cable category and assembly rating.

## Record before you commit

- [ ] Coding and pin count, from the drawing (not the listing photo)
- [ ] Standard identifier **and edition/date checked**
- [ ] Manufacturer datasheet revision used for the design
- [ ] Exact current/voltage rating for the loaded configuration
- [ ] Gender, shielding, sealing (mated *and* unmated), and coupling torque per the exact datasheet
- [ ] For IO-Link, master and device port classes, pin 2/5 assignments, auxiliary supply and cordset wiring. A Class A device that uses pin 2 is incompatible with a Class B master port.[^iolink]

:::note

This is a working reference, not a standard. The datasheet, applicable standard, and customer/program requirements always win. Scenario walkthroughs: [Industrial sensor](../decision-paths/industrial-sensor.md) · [Rugged Ethernet](../decision-paths/rugged-ethernet.md).

:::

## Sources

[^iolink]: IO-Link Community, *IO-Link Interface and System Specification*, v1.1.4 (June 2024), §§5.4.2 and 5.5.1, Figure 25 — Class B uses five wires and supplies auxiliary power on pins 2 and 5. A Class A device using the fourth wire is incompatible with a Class B master. <https://io-link.com/fileadmin/user_upload/Downloads/Package_2024/IOL-Interface-Spec_10002_V114_Jun24.pdf>

[^iec101]: IEC 61076-2-101, *Connectors for electronic equipment — Product requirements — Part 2-101: Circular connectors — Detail specification for M12 connectors with screw-locking* (A/B/D coding): 2- to 17-way; data transmission up to 100 MHz; signal and power up to 250 V and up to 4 A per contact. <https://webstore.iec.ch/en/publication/77773>

[^iec109]: IEC 61076-2-109, *… Part 2-109: Circular connectors — Detail specification for connectors with M12 × 1 screw-locking, for data transmission frequencies up to 500 MHz* — covers the X- and H-coded variants; X-coding supports Cat 6A / up to 10 Gbit/s at IP65/IP67. <https://webstore.iec.ch/en/publication/4425>

[^iec111]: IEC 61076-2-111:2025, *Connectors for electrical and electronic equipment — Product requirements — Part 2-111: Circular connectors — Detail specification for power connectors with M12 screw-locking* — per the current edition's abstract: 4- to 6-way connectors "with current ratings 8, 12 or 16 A per contact and voltage ratings of 50 V AC / 60 V or 630 V according to their coding." Treat these as edition- and configuration-specific scope figures, not universal M12 power ratings. <https://webstore.iec.ch/en/publication/89862>

[^m12coding]: HARTING, *Circular coding* overview — B-coding in 2, 4 and 5 poles for PROFIBUS; A-coding from 3 to 12 poles; Y-coding as a hybrid mating face under IEC 61076-2-113 with eight poles (four power contacts at 6 A / 50 V and four Cat 5 data contacts). Manufacturer overview, checked 2026-12-18; the standard and the exact part's datasheet govern. <https://www.harting.com/en-US/circular-coding>

[^m12k]: binder, *M12 K-coded* product family — "K-coded connectors with screw locking according to DIN EN 61076-2-111 are designed for AC applications and have 4+PE contacts" (630 V class; vendor current ratings vary, e.g. 12 A — verify the datasheet). <https://www.binder-usa.com/us-en/products/automation-technology-voltage-and-power-supply/m12-k>

[^m12lt]: Binder, *M12 L-coded* and *M12 T-coded* product family pages — binder’s L-coded 4+FE examples are 12 A/16 A at 63 V DC. Its T-coded four-contact example is 12 A at 63 V DC. Verify the selected assembly. L-coded: <https://www.binder-usa.com/us-en/products/automation-technology-voltage-and-power-supply/m12-l> · T-coded: <https://www.binder-usa.com/us-en/products/automation-technology-voltage-and-power-supply/m12-t>

[^m12l4]: Phoenix Contact, *1425640*, four-position L-coded contact carrier. See the socket-side drawing. <https://www.phoenixcontact.com/us/products/1425640>

[^m12s]: Binder, S-coded cordset examples [77 0689 0000 50703-0200, 2+PE](https://www.binder-usa.com/us-en/products/datasheet-total-77-0689-0000-50703-0200-m12-s-male-cable-connector-2-pe-unshielded-moulded-on-the-cable-ip68-pur-black-3-x-150-mm2-2-m.pdf) and [77 0694 0000 50704-0500, 3+PE](https://www.binder-usa.com/us-en/products/datasheet-77-0694-0000-50704-0500-m12-s-female-angled-connector-3-pe-unshielded-moulded-on-the-cable-ip68-pur-black-4-x-150-mm2-5-m.pdf).
