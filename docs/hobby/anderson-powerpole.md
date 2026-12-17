---
id: anderson-powerpole
title: "Anderson Powerpole: The Genderless Power System"
description: "The Powerpole deep dive: one housing with three contacts, the family ladder to 350 A, dovetail stacking, the ARES orientation standard, assembly details — and what to verify before using it for signals."
slug: /hobby/anderson-powerpole
sidebar_label: Anderson Powerpole
---

# Anderson Powerpole: The Genderless Power System

The Powerpole is what a power connector looks like when it's designed as a *system* instead of a plug: genderless single-pole housings you stack into whatever arrangement you need, tin- or silver-plated wiping contacts selected for the duty, and one housing that accepts three different current classes of contact. It's the standard on ham radio benches, combat robots, and DC power distribution for good reasons — and it comes with three disciplines (orientation, current-class, and contact finish) that this page makes explicit. It is also, per the section below, **a power connector whose ratings do not by themselves establish signal performance**.

![Anderson Powerpole housings and contacts on a workbench beside a wire spool and crimp tool](/img/photos/anderson-powerpole-bench.jpg)

*Housings, loose contacts, wire, and the crimper — the genderless quick-disconnect workflow in one frame. Photo: [4dtext](https://commons.wikimedia.org/wiki/File:Powerpole_stuff.jpg), CC BY-SA 3.0, via Wikimedia Commons.*

## 1. The system: housing and contact options {#1-the-system-one-housing-three-contacts}

PP15/45 is a genderless, single-pole interface with multiple housing and contact options. The wire-contact lineup spans #20 through #10 AWG across different barrels. Anderson rates specific configurations up to **55 A per pole**. Select the exact contact, conductor and termination from the manufacturer’s tables. Tin and silver finishes have different published mating-cycle ratings.[^pp1545][^ppcontacts]

Three system-level facts to internalize:

- **Housing geometry determines which halves mate.** Color identifies polarity or circuit function within a compatible standard-housing geometry. A standard red housing can mate with a standard black housing. PP15/45 finger-proof housings require matching finger-proof housings.[^pp1545] Verify exact housing and key before choosing a color convention.
- **Housings dovetail.** Single poles slide together side-by-side and top-to-bottom into blocks; a **roll pin (or retention clip) through the dovetail** locks a pair into a permanent assembly. This is how "a Powerpole" becomes a 2-pole, 4-pole, or any-pole connector.
- **Contacts are removable.** The detent-spring retention that clicks a contact home also lets you extract and re-terminate — Powerpole assemblies are serviceable, not disposable.

## 2. PP15/45 in detail — the numbers everyone using it should know

The rest of the ladder is context; this is the connector on your bench. The figures and contact examples come from Anderson’s PP15/45 product and crimp specifications.[^pp1545][^ppcrimp]

| Spec | Value | What it means in practice |
|---|---|---|
| **Mating cycles, wire-to-wire, no load — tin contacts** | **1,500** | Suitable for substantial service, but not the same durability class as silver |
| **Mating cycles, wire-to-wire, no load — silver contacts** | **10,000** | The high-cycle choice for daily connect/disconnect service; plating is part of the part-number decision |
| **Voltage class** | 600 V (UL) | An insulation class, not an invitation — DC arcing behavior on disconnect is governed by the load, not the label |
| **Current** | up to 55 A per pole | With the 45 A contact and matching wire, per the published conditions |
| **1332, closed barrel** | #20–#16 AWG | Verify the approved crimp setup for the conductor.[^ppcrimp] |
| **1331, closed barrel** | #16–#12 AWG | The #10 AWG wire needs a different contact.[^ppcrimp] |
| **261G3, open barrel** | #14–#10 AWG per Anderson’s class K note | At #10 AWG, verify stranding and fit. Anderson lists 200G3L for high-strand-count Super Flex wire.[^pp1545][^ppcrimp] |
| **Low-detent contacts** | ~3 lbf mating force | A catalog variant most people don't know exists — for interfaces mated constantly, or by hands that can't fight the standard detent |
| **Finger-proof housings** | touch-safe variant | Verify the required touch protection and select the matching finger-proof half |

The principles that organize the whole table: **the contact matches the wire, and the plating matches the duty.** Choose the barrel for the wire gauge and strand class, confirm the terminal fits the housing, and use the rating for that combination and its service conditions. Then choose tin or silver from the required cycle life and switching duty. Undersized wire in an oversized barrel is also a bad crimp waiting to happen, which is the same [crimp-integrity story](crimping.md) as everywhere else.

The cycle figures above are the datasheet's **no-load wire-to-wire** values. The same document separately reports 5,000 cycles under IEC 60512 Test 9a for its stated PP45 configuration; do not combine a plating-table value, an IEC qualification result, and hot-plug capability into one universal family rating.[^ppcontacts]

Two variant notes worth knowing at order time: the **low-detent** contacts trade retention force for mating ease — a deliberate spec choice, not a defect — and the **finger-proof** housings are the answer when a Powerpole faces the outside of a panel. Both are ordinary catalog items; both are invisible if you only ever buy the standard kit.

## 3. The family ladder

| Family | Wire range | Current class | Notes |
|---|---|---|---|
| **PP15/45** | #20–#10 AWG | 15/30/45 A contacts; up to 55 A per pole[^pp1545] | The standard: bench, ham, robotics |
| **PP75** | #16–#6 AWG | up to ~120 A per pole class[^ppfam] | Same philosophy, bigger copper; dovetails with its own size only |
| **PP120 / PP180** | up to 3/0 AWG (PP180) | hundreds of amps per pole; PP180 to a ~350 A / 600 V class per Anderson's product specifications[^ppfam] | The heavy end of the same genderless idea |
| **Anderson SB family** | battery-class | per series | Single-housing multipole battery connectors with mechanical keys. Verify the key for the exact series and housing part number.[^sb50] See the [high-current DC path](../decision-paths/high-current-dc-power.md) |

PP15/45 and PP75 are separate mating sizes. Within the SB family, color often identifies the mechanical key, but some colors share a key. **Black and gray SB 50 housings intermate.** For example, SB 50 parts 992G2 and 992 can be connected to each other, so using one color for each voltage cannot prevent a wrong connection.[^sb50]

## 4. Genderless discipline: the orientation IS the polarity

A genderless connector has no built-in polarity protection — **your assembly convention is the only thing preventing a reverse connection**. The amateur-radio emergency services solved this by standardizing one arrangement, and it's worth adopting even if you never key a radio:

**The ARES/RACES standard: red on the right, tongue on top, viewed from the contact side** — "Red Right, Tongue Top."[^ares] Of the four ways you can dovetail a red/black pair, two won't mate with a standard-built pair at all — and **one mates perfectly with reversed polarity**. That last arrangement is the whole argument for building every pair in your fleet to one convention, pinning it, and never freelancing.

![Line diagram of the Powerpole system: an exploded single pole, a dovetailed red-black pair with roll pin, and the ARES standard orientation with the reversed-mate warning](/img/diagrams/hobby-powerpole-system.svg)

*The system in one card: contact clicks into housing, housings dovetail into pairs (pin the dovetail), and the pair gets built to one orientation — because the wrong arrangement can still mate, reversed.*

## 5. Assembly details nobody documents

- **Crimp, then click.** Crimp the contact to the wire (a proper Powerpole crimper, with the same [inspection seriousness as always](crimping.md)), then insert until the detent spring clicks over the contact. Solder is possible on these contacts but crimping is the repeatable, inspectable path.
- **The seating failure.** A contact pushed in at the wrong depth — or with the contact tip riding over the spring instead of under it — will look assembled and then push back or mis-mate under insertion force. Tug-test every pole after the click.
- **Pin the pairs.** An unpinned red/black pair can shear apart in a drawer and get reassembled wrong — the roll pin turns a convention into a mechanical fact.
- **Dress the wire.** Poles accept the wire straight in with no built-in strain relief; anchor cables near the connector, especially on anything that moves.
- **Fuse near the source.** The Powerpole habit of building distribution networks means the battery side deserves a fuse before the first splice — [power vs signal](power-vs-signal.md) rules apply to the whole tree.

## 6. Power ratings do not qualify signal duty

Before using spare Powerpole poles for data or sense lines, check what the proposed interface needs:

- **Scale.** One housing per circuit may be bulky compared with a multipole signal connector.
- **Low-level evidence.** The cited PP15/45 power and durability data do not establish performance for every dry-circuit application. Ask for relevant low-level results or qualify the exact contact system. Tin or silver plating alone does not prove suitability or failure.
- **Retention, polarization, and shielding.** Verify the assembled housing arrangement and any retention accessories; ordinary unshielded poles do not provide a controlled shielding path or pair geometry.
- **Circuit requirements.** A low-current accessory feed needs a verified power path; an analog sensor or data pair also needs its own error-budget and signal-integrity checks.

[Low-Level Signals and Contact Design](../engineering/topics/low-level-signal-contacts.md) gives the evidence test. A keyed, latched signal family may be the simpler choice, but the decision follows the requirements.

## 7. Mounting and distribution

The system extends past the cable: **panel-mount frames** put Powerpole pairs through an enclosure wall, **retention clips** hold pairs in racks, and the ham ecosystem is full of fused **distribution strips** built around the standard pair (RIGrunner-style, from several vendors). That ecosystem is *the* argument for adopting the ARES orientation — every commercial accessory assumes it.[^ares]

## 8. The rules that never change

- **Not load-break.** Like every family in both guides: don't unplug under load unless the exact datasheet says so — battery DC arcs. De-energize first.
- **Genuine parts.** Powerpole clones exist and the contact spring is precisely the part a clone gets wrong. Same rule as [everywhere](connector-kits.md): known distributor, genuine Anderson, matched contacts.
- **When you outgrow it:** SB-class for battery packs, sealed automotive for the field — the [high-current path](../decision-paths/high-current-dc-power.md) and [When Hobby Connectors Are Not Enough](when-hobby-is-not-enough.md) take it from here.

## Source status

PP15/45 housing, wire-range, current, voltage-class, plating, and configuration-specific cycle figures are cited to Anderson's current PP15/45 datasheet;[^pp1545][^ppcontacts] the family-ladder figures for PP75/PP180 to Anderson product specifications with a distributor listing labeled as such;[^ppfam] and the ARES/RACES orientation convention to emergency-service training references (a convention claim, not a rating).[^ares] Assembly guidance is process-level. Tracked in [Hobby Source Notes](hobby-source-notes.md).

## Sources

[^pp1545]: Anderson Power Products, *PP15/45 Series Datasheet*, pp. 1–2 — standard and finger-proof housing compatibility, open- and closed-barrel contact part numbers and wire ranges, low-detent variants, and configuration-specific current ratings up to 55 A per pole. <https://www.andersonpower.com/content/dam/app/ecommerce/product-pdfs/PP-Pak/ds-pp1545.pdf>

[^ppcrimp]: Anderson Power Products, *Crimp Specification for Powerpole 15–45 Series Contacts* — contact series, AWG, crimp dimensions and pull-force criteria. <https://www.andersonpower.com/content/dam/app/ecommerce/product-pdfs/PP15_45_crimp_specs.pdf>

[^sb50]: Anderson Power Products, *SB 50 Connectors*, p. 1 — housing ordering table and note identifying identical keying on black and gray housings. <https://www.andersonpower.com/content/dam/ideal-anderson-power-dotcom/product-assets/default/data-sheets/ds-sb50.pdf>

[^ppcontacts]: Anderson Power Products, *Powerpole® PP15/45 Series* product specification — contact base material is copper alloy with tin or silver plating; no-load wire-to-wire durability is 1,500 cycles for tin and 10,000 for silver. The datasheet separately reports a 5,000-cycle IEC 60512 Test 9a result for the stated PP45 configuration and lists the switching/breaking-capacity test independently. These are configuration- and test-regime-specific figures, not a universal housing rating. <https://p1.aprimocdn.net/idealindustries/5d665ad6-38c3-4088-98b6-b3f0007370ef/ap-web_product-assets_default_data-sheets_DS-PP1545_Original%20file.pdf>

[^ppfam]: Powerpole family ladder — PP75: Anderson product page <https://www.andersonpower.com/product/powerpole-pp75-standard-housings-blue-bk/>; wire range #16–#6 AWG and the up-to-~120 A-per-pole class per Anderson's PP75 literature as carried by its authorized distributor listing (PEI-Genesis, labeled as distributor-hosted) <https://www.peigenesis.com/en/anderson-power/powerpole-stackable-connectors/pp75-powerpoler-connector.html>. PP180: Anderson product specification — wire sizes 10 AWG to 3/0 AWG, ~350 A / 600 V class. <https://www.andersonpower.com/product/powerpole-180-housings/>

[^ares]: ARES/RACES Anderson Powerpole convention — red positive / black negative, assembled "Red Right, Tongue Top" viewed from the contact side; of the four possible red/black arrangements, two will not mate with a standard pair and one mates with reversed polarity. Emergency-service training references (convention documentation, not ratings): Arapahoe County ARES assembly instructions <https://www.arapahoeares.org/training/21-training-information/how-to/62-powerpole-general-assembly-instructions>; K0TFU, "Getting Started With Anderson Powerpoles" <https://www.k0tfu.org/deep-dives/getting-started-with-anderson-powerpoles>
