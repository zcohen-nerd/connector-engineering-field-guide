---
id: deutsch-dt-sealed-pigtail
title: "Closed example: a sealed DEUTSCH DT four-way disconnect"
description: "Build a sealed four-way DEUTSCH DT inline disconnect with exact housings, contacts, wedgelocks, sealing plugs, wire, tooling, and an acceptance record."
slug: /examples/deutsch-dt-sealed-pigtail
sidebar_label: DEUTSCH DT Sealed Disconnect
---

# Closed example: a sealed DEUTSCH DT four-way disconnect

Build a mating pair of 300 mm pigtails that form a sealed inline disconnect for a 12 V sensor on a vehicle or field robot: three circuits used, one cavity sealed as a spare. Each circuit is fused at 2 A upstream, far below the contact rating, and the connector is mated and unmated with power off. Every part below is a real, orderable part number, and the example exists to show the one check that most DT builds skip: **wire insulation diameter against the rear seal.**

**Evidence status:** Part pairing, wire range, seal fit, and tooling were checked on paper against the cited documents by automated review. The sample has not been built, and no person has yet verified the part numbers against the current TE datasheet. Do that before ordering, and record actual measurements in the acceptance table.

## The decision that sets the part numbers

The wire is 16 AWG SAE AS22759/34, chosen for its temperature and fluid resistance. Its finished diameter is 0.077 ± 0.003 in, or 1.88 to 2.03 mm.[^wire]

| Rear seal option | Insulation diameter range | 16 AWG /34 wire at 1.88–2.03 mm |
|---|---|---|
| N-seal | 2.23–3.68 mm | **Too small. The cavity would not seal.** |
| E-seal | 1.35–3.05 mm | Fits |

So the housings are the E-seal versions.[^dtds] A builder who ordered the ordinary N-seal housing would crimp, assemble, and pass a continuity test, and ship a connector that leaks along every wire. See [Wire and Cable Selection](../engineering/topics/wire-and-cable.md) for the general check.

The conductor is 16 AWG, inside the 16 to 20 AWG range of the standard size-16 solid contacts.[^contacts]

## Pin map and bill of materials

**Drawing DT-01, Rev A.** Cavity numbers are molded into the housings; confirm them on the parts. J1 is the receptacle on the equipment side. P1 is the plug on the harness side.

| J1 cavity (pin) | P1 cavity (socket) | Net | Wire label, both pigtails |
| --- | --- | --- | --- |
| 1 | 1 | +12 V sensor supply, fused 2 A | `+12V` |
| 2 | 2 | 0 V return | `0V` |
| 3 | 3 | Sensor signal | `SIG` |
| 4 | 4 | Spare — sealing plug installed in both halves | — |

| Ref | Qty | Exact part | Note |
| --- | --- | --- | --- |
| J1 | 1 | TE `1-2448112-1` (DEUTSCH `DT04-4P-TE09`) | Four-way receptacle, E-seal, brown. Takes **pin** contacts.[^dtds] |
| P1 | 1 | TE `1-2448104-1` (DEUTSCH `DT06-4S-TE09`) | Four-way plug, E-seal, brown. Takes **socket** contacts.[^dtds] |
| J1 wedgelock | 1 | DEUTSCH `W4P` | Sold separately from the housing.[^dtds] |
| P1 wedgelock | 1 | DEUTSCH `W4S-P012` | Sold separately from the housing.[^dtds] |
| Pins | 3 plus test coupons | DEUTSCH `0460-202-16141` | Size 16 solid pin, nickel, 16–20 AWG.[^contacts] |
| Sockets | 3 plus test coupons | DEUTSCH `0462-201-16141` | Size 16 solid socket, nickel, 16–20 AWG.[^contacts] |
| Sealing plugs | 2 | DEUTSCH `114017` | Size 12 and 16 cavities. One per unused cavity, per half.[^contacts] |
| Wire | 6 × 300 mm | `M22759/34-16-9` | 16 AWG cross-linked ETFE, tin-coated copper, white; finished diameter 0.077 ± 0.003 in.[^wire] |
| Labels | 6 | Sleeve labels `+12V`, `0V`, `SIG` | One per wire at the free end. All wires are white; the label is the identification. |
| Crimp tool | — | DEUTSCH `HDT-48-00` | Hand tool for size 20, 16, and 12 solid contacts.[^tool] |

Both halves use nickel-plated contacts, so the mated pair has one plating system. Both halves use solid contacts, so one crimp tool covers the build. Those are the two checks from the [DEUTSCH deep dive](../engineering/families/deutsch.md#4-the-contact-system-trap-solid-vs-stamped-and-formed).

**Rejected alternatives.** The N-seal housings (`2-2448104-1`, `2-2448112-1`) fail the seal check above. The 14 AWG contact variants (`0460-215-16141`, `0462-209-16141`) are the wrong barrel for 16 AWG wire.[^contacts] Stamped-and-formed contacts would need different tooling.

## Assemble and inspect

1. Cut six wires to 300 ± 5 mm and label the free ends. Measure the insulation diameter of the actual wire lot and confirm it is inside the E-seal range.
2. Strip the contact end to **0.250–0.312 in (6.4–7.9 mm)**, the tool instruction sheet's length for size 16 contacts. Check for nicked or missing strands.[^tool]
3. Set the tool's dial to 16. Make test crimps on spare contacts and wire from the same lots and adjust the locator until they meet the instruction sheet's criteria: all strands inside the barrel and visible through the inspection hole, the crimp centered between the barrel end and the inspection hole, and a 0.025–0.100 in (0.63–2.54 mm) gap between the contact and the insulation.[^tool]
4. Pull-test the coupons. The tool instruction sheet gives no tensile value, so take the requirement from your workmanship standard or TE's contact application specification, and record the standard and the measured values.
5. Crimp the production contacts: pins for J1, sockets for P1.
6. Insert each contact from the rear of its housing, through the grommet, until the locking finger engages. Tug each wire lightly to confirm retention. Follow TE's assembly instructions for the housing.[^assembly]
7. Push a sealing plug into cavity 4 of **each** housing from the rear.
8. Install the wedgelock in each half from the mating face. A half without its wedgelock is not finished.
9. With power off, mate the pair until the latch engages.

## Acceptance record

| Requirement | Acceptance evidence | Result |
| --- | --- | --- |
| A1. Correct parts | Record housing, wedgelock, contact, and plug part numbers and lots. Confirm E-seal housings | Unperformed |
| A2. Wire fits the seal | Record measured insulation diameter. Accept inside 1.35–3.05 mm | Unperformed |
| A3. Crimp quality | Record inspection against the three instruction-sheet criteria and coupon pull values against the stated standard | Unperformed |
| A4. Contacts retained | Record a tug check on all six contacts, and wedgelocks seated in both halves | Unperformed |
| A5. Unused cavities sealed | Confirm a sealing plug in cavity 4 of each half | Unperformed |
| A6. Continuity through the mated pair | Measure each net end to end. Each must be ≤ 1 Ω after lead compensation. This is a wiring check, not a contact-resistance measurement | Unperformed |
| A7. No cross-connection | With the pair mated and isolated, the meter must show open between every pair of nets | Unperformed |

Record the build date, tool serial number, tester, and reviewer with the measurements. This record shows that the assembly was built as drawn. It does not demonstrate the ingress rating, vibration performance, or life of the assembly; those need the test evidence described in the [qualification plan template](../tools/connector-qualification-template.md).

## What this example deliberately leaves out

Strain relief or a boot at the cable exit, a mounting clip, a mating-cycle budget against the family's durability figure, and the keyed wedgelock options that stop two identical four-way connectors from being cross-mated. Each is a real design decision covered in the [DEUTSCH deep dive](../engineering/families/deutsch.md); none changes the part numbers above.

## Sources

[^dtds]: TE Connectivity, *DEUTSCH DT* connector datasheet (ict-deutsch-ds-a4-en-0224, published August 2024) — sealing ranges, p. 2: N-seal 0.088–0.145 in (2.23–3.68 mm), E-seal 0.053–0.120 in (1.35–3.05 mm), conductor range 14–20 AWG, 13 A; four-position E-seal part numbers, p. 3: plug `1-2448104-1` / `DT06-4S-TE09` and receptacle `1-2448112-1` / `DT04-4P-TE09`, with N-seal equivalents `2-2448104-1` / `2-2448112-1`; wedgelocks `W4S-P012` and `W4P`, p. 5, with the statement that secondary wedgelocks are sold separately. Checked 2026-12-18. <https://www.te.com/content/dam/te-com/documents/industrial-and-commercial-transportation/global/ict-deutsch-DT-ds-a4-en-0224.pdf>

[^contacts]: DEUTSCH solid contact part numbers and wire ranges — DigiKey TechForum, *Common Contacts for TE ICT Deutsch Housings* (distributor technical reference): `0460-202-16141` nickel, 16–20 AWG; `0460-215-16141` nickel, 14 AWG <https://forum.digikey.com/t/common-contacts-for-te-ict-deutsch-housings/466>. TE product page for `0462-209-16141`: socket, 14 AWG, nickel, DEUTSCH common contact <https://www.te.com/global-en/product-0462-209-16141.html>. Distributor listings for `0462-201-16141` (solid socket, size 16, 16–20 AWG, nickel) and sealing plug `114017` (size 12 and 16), identification only <https://www.wirecare.com/product-lines/dt-series-connector>. Confirm against TE's current contact documentation before ordering.

[^wire]: NASA Parts Selection List, *AS22759/34* — ETFE insulated, 600 V, normal weight, tin-coated copper, 150 °C; `M22759/34-16`: 19 × 29 stranding, finished wire diameter 0.077 ± 0.003 in. <https://nepp.nasa.gov/npsl/wire/22759/22759_34.htm>

[^tool]: TE Connectivity DEUTSCH, *Crimp Tool HDT-48-00* instruction sheet, document 0425-071-0000 Rev D (15 January 2018) — size 16 contacts with 16, 18, or 20 AWG wire; strip length 0.250–0.312 in for size 16; dial set to wire size; inspection criteria (manufacturer-authored, distributor-hosted copy). <https://www.deutschconnector.com/downloads/HDT-48-00%20Instructions.pdf>

[^assembly]: TE/DEUTSCH, *Industrial Product Catalog*, DT/DTM/DTP assembly and removal instructions, printed pp. 10–11 (manufacturer-authored, distributor-hosted copy). <https://asset.conrad.com/media10/add/160267/c1/-/en/000737864IN01/information-737864-te-connectivity-1011-026-0205-rundstecker-halteclip-serie-rundsteckverbinder-dt-1-st.pdf>
