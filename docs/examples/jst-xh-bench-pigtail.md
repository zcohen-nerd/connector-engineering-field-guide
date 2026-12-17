---
id: jst-xh-bench-pigtail
title: "Bench build: a two-position JST XH pigtail"
description: "Build a two-wire 5 V bench pigtail using JST XH, with an exact BOM, pin map, crimp setup, and acceptance record."
slug: /examples/jst-xh-bench-pigtail
sidebar_label: JST XH Bench Pigtail
---

# Bench build: a two-position JST XH pigtail

Build a 150 mm pigtail for a protected, dry, 5 V bench interface limited to 100 mA. Use a current-limited bench supply with power off while mating. The numbers below belong to this training assembly. Leave the wire ends insulated until connected to the test fixture.

**Evidence status:** The catalog pairing, conductor range, and tooling were checked on paper. The sample has yet to be built. Record actual measurements and results in the acceptance table.

## Wiring drawing and BOM

**Drawing XH-01, Rev A.** Net diagram with no implied left/right orientation. The dimensions are in mm. Cut both wires to **150 ± 5 mm before stripping**. Use JST's header drawing to find **No. 1 circuit** and mark its position on the board. Align the keyed shroud and housing. Confirm that P1 cavity 1 mates to J1 pin 1 before applying power.[^xh]

![Logical JST XH wiring drawing. J1 pin 1 mates to P1 cavity 1 for the red +5 V wire. J1 pin 2 mates to P1 cavity 2 for the black 0 V wire. Both wires are cut to 150 plus or minus 5 millimeters.](/img/diagrams/jst-xh-bench-wiring.svg)

| Port at PCB | Mating cavity | Net | Wire and free end | Cut length |
| --- | --- | --- | --- | --- |
| J1 pin 1, board-marked No. 1 circuit | P1 cavity 1 | +5 V | W1, red, label +5 V | 150 ± 5 mm |
| J1 pin 2 | P1 cavity 2 | 0 V return | W2, black, label 0 V | 150 ± 5 mm |

| Ref | Qty | Exact part or material | Assembly note |
| --- | --- | --- | --- |
| J1 | 1 | JST `B2B-XH-A(LF)(SN)` | Two-position 2.50 mm top-entry through-hole header. Use the recommended PCB layout for this header, including the pin 1 mark.[^xh] |
| P1 | 1 | JST `XHP-2` | Two-position wire housing.[^xh] |
| Contacts | 2 plus test coupons | JST `SXH-001T-P0.6` | Strip-feed female contacts, one per conductor. Order a contiguous strip for the selected tool.[^xh][^xhtool] |
| W1 / W2 | 1 each | Alpha Wire `3050`, red and black | 24 AWG stranded tinned copper, PVC. Nominal OD 1.42 mm with 1.37–1.47 mm equivalent tolerance range.[^wire] |
| End labels | 2 | +5 V and 0 V sleeve labels | Place on the free ends. Insulate exposed conductor when stored. |

The JST contact accepts **28–22 AWG and 0.9–1.9 mm insulation OD**. The selected 24 AWG wire fits both limits on paper. Measure actual insulation diameter before setup.[^xh][^wire]

**Rejected alternative:** JST PH has a 2.00 mm pitch. A two-position PH housing cannot replace XHP-2 on this 2.50 mm XH header.[^xh][^ph]

## Assemble and inspect

1. Cut and label the conductors. At the contact end, strip **2.0 mm** using the JST YRS-110 tool specification for its 24 AWG UL1007 application. Use the **24–22** tool position and follow the tool instructions for strip loading and crimping.[^xhtool][^wire]
2. Make separate pull-test coupons with the same stock, wire, and setup. Inspect the conductor and insulation crimps. Record peak pull force using the specified test setup. The JST minimum for this tool and 24 AWG UL1007 application is **29.4 N**.[^xhtool]
3. Insert each acceptable production crimp until it seats. Inspect for backout, stray strands, an insulation crimp on the jacket, and conductor strands captured by the conductor wings. Fit the housing without forcing it, and support the leads near the bench board so they cannot lever the connector.
4. With the assembly disconnected from all power and loads, measure at the header tails and labeled free ends. Subtract or zero the meter lead resistance for the continuity checks. Perform any powered check only after the unpowered pin map passes.

## Acceptance record

| Requirement | Acceptance evidence | Result |
| --- | --- | --- |
| A1. Correct parts, length, and orientation | Record part labels, cut lengths, OD, keyed fit, and pin 1 mark | Unperformed |
| A2. Crimp quality | Record inspection results and coupon pull force. Accept at 29.4 N minimum for the cited setup | Unperformed |
| A3. Both nets continuous through the mating pair | Record J1 pin 1 to W1 and J1 pin 2 to W2. Each must be ≤1 Ω after lead compensation. This is a bench wiring check | Unperformed |
| A4. No cross-connection | With the assembly isolated, meter must show open between W1 and W2. Check against the pin map with the mating pair installed | Unperformed |
| A5. Correct polarity on the bench | With the verified assembly connected to a 5 V current-limited fixture, record the signed voltage between W1 and W2. Expect +5 V nominal with the positive probe on W1 | Unperformed |

Record the build date, part lots, tool ID, tester and reviewer with the measurements. The continuity limit checks for an open or gross wiring fault. A design that depends on contact resistance needs its own measurement method and limits.

## Sources

[^xh]: JST, *XH Connector*, contact table and housing/header drawings, pp. 3–5. <https://www.jst-mfg.com/product/pdf/eng/eXH.pdf>

[^xhtool]: JST, *YRS-110 Tool Specification*, §3, distributor-hosted manufacturer document. Verify revision and match the tool marking before use. <https://media.digikey.com/pdf/Data%20Sheets/JST%20PDFs/YRS-110_spec.pdf>

[^wire]: Alpha Wire, *3050 Hook-Up Wire*, Construction and Applicable Specifications. 24 AWG stranded, 0.056 ± 0.002 in insulation OD, UL1007 among the applicable markings. <https://www.alphawire.com/products/wire/hook-up-wire/premium/3050?device=pdf>

[^ph]: JST, *PH Connector*, specifications and mating drawings. <https://www.jst-mfg.com/product/pdf/eng/ePH.pdf>
