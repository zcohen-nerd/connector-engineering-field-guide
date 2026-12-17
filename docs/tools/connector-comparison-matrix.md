---
id: connector-comparison-matrix
title: Connector Comparison Matrix
description: "A worked connector comparison matrix — 38999, 26482, M12, DEUTSCH, D-sub, Micro-D, Han, Micro-Fit — filled with sourced, representative figures for each family."
slug: /tools/connector-comparison-matrix
sidebar_label: Comparison Matrix
---

# Connector Comparison Matrix

This is the worked version of the matrix from [Exercise 2](../engineering/guide/13-hands-on-exercises.md). The numbers come from the manufacturer documents and standards cited in the cells. For your own trade study, copy the table, blank it out, and make every candidate earn its score.

:::warning[Read the numbers as orientation, not specification]

Every figure below is a *typical or example* value for the **family**, not a rating for an exact part. Current especially depends on the contact, wire gauge, loaded-contact count, temperature, and derating curve (see [Selection Workflow §2](../engineering/guide/04-connector-selection-workflow.md)). Use the table to screen families. For released hardware, go back to the current datasheet, applicable standard, QPL, application specification, and program/customer requirements. If this table and a datasheet disagree, the datasheet wins. No committee meeting required.

:::

[Download the connector comparison worksheet (CSV)](@site/static/worksheets/connector-comparison-worksheet.csv) to record exact candidates and their evidence. On a narrow screen or in print, each family appears with its own set of labeled fields.

| Family | Environment | Pin count | Current (per contact) | Sealing | Tooling | Cost | Lead time | Serviceability | Common mistakes | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **[MIL-DTL-38999 Series III](../engineering/families/07-mil-dtl-38999.md)** | Harsh aero/defense; wide temp range | Shells 9–25; ~2 to 100+ contacts[^d38999] | Size- and construction-dependent; application current requires exact contact and derating data[^d38999cur] | Mated environmental performance per exact configuration and applicable test. Verify any IP claim separately.[^d38999] | AS39029 crimp; positioner + insert/extract tools | High | Often long | Rear-release removable crimp; ~500 cycles[^d38999] | Wrong crimp tool; omitted backshell; keying/gender errors | Threaded Tri-Start, scoop-proof; hybrid inserts (coax/twinax/power) |
| **[MIL-DTL-26482 (Series 2)](../engineering/families/mil-dtl-26482.md)** | Rugged mil/industrial; bayonet | Multiple shells; contact sizes 20/16/12[^m26482] | Size-dependent (20/16/12) — verify per catalog[^m26482] | Environmental when mated; IP-rated variants | M39029 crimp + insert/extract tools | Med–High | Moderate–long | Removable crimp. Minimum 250 cycles (MS3475 RFI) or 500 (MS3476 standard).[^m26482] | Assuming bayonet suits every vibration profile; wrong contacts | 3-point bayonet. Suggested sea-level operation at 600 V AC rms (rating I) or 1,000 V AC rms (rating II).[^m26482] |
| **[M12 A-coded](../engineering/families/08-m12.md)** | Industrial sensors, actuators, I/O | 3/4/5/8-pin (2–17 way)[^m12a] | ≤ 4 A[^m12a] | Verify exact assembly. Turck RK 4.5T-5 example: IP68/IP69K when coupled.[^m12seal] | Molded cordsets or field-wireable | Low–Med | Short (COTS) | Field-wireable variants; screw-lock | Assuming all 4-pin pinouts are alike; IP applies while unmated | IEC 61076-2-101; ≤ 250 V, ≤ 100 MHz[^m12a] |
| **[M12 X-coded](../engineering/families/08-m12.md)** | Industrial Ethernet | 8-pin[^m12x] | Signal/data level — verify per datasheet | IP67 mated[^m12x] | Molded cordsets or field-wireable | Med | Short–Med | Field-wireable variants | Unshielded cable on X-coded; using D-coded for GbE | IEC 61076-2-109; up to 10 Gbit/s, Cat 6A (≤ 500 MHz)[^m12x] |
| **DEUTSCH DT family / HD30 / DRC** | Sealed automotive/off-road field wiring | DT family 1–12 cavities; HD30/HDP20 to 47; DRC to 80[^deutschdt] | Size-dependent: ~7.5 A (size 20) to ~100 A (size 4) — family classes[^deutschdt] | IP68 / IP6K9K (DT family, correctly assembled)[^deutschdt] | Solid or stamped contact lines — **different crimp tools**; hand-tool friendly | Low–Med | Short (COTS) | DT/DTM/DTP: front-actuated release, rear withdrawal; other series per instructions; field-service cycle class (e.g. 100 cycles, DRC)[^deutschdt] | Missing wedgelock/sealing plugs; wrong contact line for the tool | No EMI backshell ecosystem or QPL — not a 38999 substitute. See the [DEUTSCH Deep Dive](../engineering/families/deutsch.md) |
| **D-sub (MIL-DTL-24308)** | Non-environmental; racks, panels, test gear[^dsub] | 9/15/25/37/50; up to 104 (size 22D)[^dsub] | Size 20 & 22D contacts; low-current signal/control — verify[^dsub] | Non-environmental (standard); ruggedized variants exist[^dsub] | M39029 crimp or solder cup; insert/extract tools[^dsub] | Low–Med | Short | Removable-crimp variants; 500 cycles[^dsub] | Assuming "mil-spec" = sealed; jackscrews left loose | Polarized shell, rack & panel; −55 to +125 °C[^dsub] |
| **Micro-D (MIL-DTL-83513)** | Compact high-reliability; internal / protected | 9 to 100 (standard layouts)[^microdlay] | 3.0 A[^microd] | Not sealed on its own (interfacial-seal option); treat as internal | twist-pin (or stamped-and-formed) crimp, or PCB/solder; assembly-intensive | High | Moderate–long | 500 cycles; delicate[^microd] | Using it for high current or dirty field service; handling damage | Working voltage: verify exact part and application. .050 in (1.27 mm) centers.[^microd] |
| **Industrial rectangular / Han-style** | Machinery, panels, removable modules | Modular inserts; Han E 6–48 contacts/insert[^hane] | 16 A (Han E); higher-current inserts available (e.g. Han HC)[^hane] | Hood-dependent (IP65–IP69K options) | Crimp or screw/cage-clamp; insert tooling | Med–High | Moderate | Modular, serviceable inserts; 500 cycles (Han HMC higher)[^hane] | Wrong insert/hood combination; sealing assumed without a rated hood | 500 V (Han E); mixed power/signal/data in one housing[^hane] |
| **[Molex Micro-Fit 3.0](../engineering/families/micro-fit.md)** | Internal, non-sealed; −40 to +105 °C[^microfit] | 2–24 circuits[^microfit] | ≤ 8.5 A, terminal-dependent (a 10.0 A RMF terminal is offered — verify exact terminal P/N)[^microfit] | Non-sealed[^microfit] | Crimp terminals; hand or applicator tooling | Low | Short (COTS) | Crimp; ~30 cycles (250 with lubricated RMF)[^microfit] | Exceeding the rating; no TPA/keying in volume production | 3.00 mm pitch; 600 V; positive latch, TPA, polarization[^microfit] |

Contact sizes, insert arrangements, and exact ratings vary by manufacturer and part number — always pull the specific datasheet and, where qualification matters, the QPL.

**When you reuse this matrix for your own trade study, add evidence columns** so it stays reviewable: *Rating source (document + rev/date)*, *Requirement type (customer / standard / manufacturer / internal / assumption)*, *Verification status (verified / assumed / example / TBD)*, and *Derating curve checked (yes / no / n-a)*. The rows above are **example-only** family orientation, sourced per the footnotes — not release values.

## Sources

[^m12seal]: Turck, *RK 4.5T-5* A-coded M12 cordset datasheet, p. 1 — IP68 and IP69K in the coupled state. Follow the specified tightening torque and check the mating connector limit. <https://www.turck.us/datasheet/_us/edb_U2188-94_eng_us.pdf>

[^d38999]: Amphenol Aerospace, *MIL-DTL-38999 Series III* — Series III family construction and configurations, durability commonly evaluated at 500 mating cycles, shell sizes 9–25, AS39029 removable crimp contacts (sizes 22D/20/16/12/8). <https://amphenol-aerospace.com/products/mil-dtl-38999-series-iii-tv>

[^d38999cur]: Glenair's contact-performance sheet separates crimp and hermetic current ratings and labels the resistance-test table H/N/Y. Do not use the hermetic test values as removable-crimp ampacity. See [38999 §7.5](../engineering/families/07-mil-dtl-38999.md#75-contact-sizes-and-current) for the source and application checks.

[^m26482]: Aero-Electric, *MIL-DTL-26482 Series 2* catalog, printed p. 127 — 250 mating cycles minimum for MS3475 RFI plugs and 500 minimum for MS3476 standard plugs. Suggested sea-level AC rms operating voltage is 600 V (service rating I) or 1,000 V (service rating II). DC guidance and dielectric test voltages have separate columns. <https://www.aero-electric.com/PDF/MIL-DTL-26482%20Series%202.pdf#page=2>

[^m12a]: IEC 61076-2-101 (M12 circular connectors with screw-locking, A/B/D coding) — 2- to 17-way; data transmission up to 100 MHz; signal and power up to 250 V and up to 4 A per contact. <https://webstore.iec.ch/en/publication/77773>

[^m12x]: IEC 61076-2-109 (M12 X- and H-coding, data up to 500 MHz) and manufacturer datasheet — 8-way X-coded, up to 10 Gbit/s, Cat 6A, IP67 when mated. <https://media.metz-connect.com/files/171/Data_sheet_MNF881A315-0001.PDF>

[^deutschdt]: TE Connectivity DEUTSCH family literature — DT/DTM/DTP sealed to IP68 (DT also rated IP6K9K) with ~7.5 / 13 / 25 A contact classes (sizes 20/16/12); DTHD single-cavity to ~100 A (size 4); HD30/HDP20 shell sizes 18/24 with 2–47-cavity arrangements, contact sizes 4–20; DRC arrangements 24–80 cavities, durability evaluated at 100 engagement cycles. Family-level orientation values — see the [DEUTSCH Deep Dive](../engineering/families/deutsch.md) for the per-series citations. <https://www.te.com/en/products/connectors/automotive-connectors/intersection/deutsch-dt-series-connectors.html>, <https://www.te.com/content/dam/te-com/documents/industrial-and-commercial-transportation/global/ict-hd30-hdp20-cat-a4-en.pdf>

[^dsub]: *MIL-DTL-24308K w/Amendment 1* (DLA detail specification, 5 December 2022) — nonenvironmental, polarized-shell, rack-and-panel; −55 to +125 °C (scope §1.1); 500 mating/unmating cycles (requirement §3.5.16, test §4.5.18); contact sizes 20 (standard density) and 22D (high density); insert arrangements 9/15/25/37/50 (size 20) and up to 104 (size 22D) per appendix Table A-I. Verified against Rev K w/Amendment 1 via DLA ASSIST QuickSearch (audit 2026-08). <https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=17161>

[^microd]: Glenair, *Micro-D Performance Specifications*, §§3.1.2, 3.1.5 and 3.2.8 — 3.0 A continuous per contact from −55 to +150 °C and 500 mating cycles under the stated test conditions. The 600 V AC rms (sea level) and 150 V AC rms (70,000 ft) figures are dielectric withstand test levels at 60 Hz under EIA-364-20. Verify working voltage for the exact part and application. <https://www.glenair.com/micro-d/pdf/micro-d-specifications.pdf#page=2>

[^microdlay]: Micro-D standard shell layouts (9, 15, 21, 25, 31, 37, 51, 100 contacts) — ConnectorSupplier / Bishop & Associates, "What are MIL-DTL-83513 connectors?" <https://connectorsupplier.com/what-are-mil-dtl-83513-connectors/>

[^hane]: HARTING's own product page for the Han E 16-pole insert (09330162601) states 16 A, 500 V, 500 mating cycles. <https://www.harting.com/en-US/p/Han-E-16-Pos-M-Insert-Screw-09330162601> The 6–48 contacts-per-insert span is a family-range figure from distributor listings — verify the HARTING catalog for your exact insert (TME family listing: <https://www.tme.com/us/en-us/details/09330162601/harting-connectors/harting/>). The Han family also offers higher-current inserts (e.g. Han HC) and high-mating-cycle variants (Han HMC).

[^microfit]: Molex, *Micro-Fit 3.0 Connector System Product Family* (document 987650-5984, Rev. 5) — states an "8.5A maximum current rating," with current "determined by terminal used" (600 V, 3.00 mm pitch, 2–24 circuits, −40 to +105 °C, non-sealed; durability typically 30 cycles, up to 250 with factory-applied lubricant on RMF terminals). The same document offers a "10.0A RMF terminal"; its ordering table lists RMF terminals in 20–30 AWG (series 46235) and 18 AWG (series 203951). RMF primarily means *Reduced Mating Force* — current is set by the exact terminal P/N and wire gauge, not by the RMF designation itself. <https://www.content.molex.com/dxdam/literature/987650-5984.pdf>
