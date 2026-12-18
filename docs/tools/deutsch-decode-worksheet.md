---
id: deutsch-decode-worksheet
title: DEUTSCH Decode & Tooling Worksheet
description: "A fill-in worksheet for decoding a DEUTSCH DT-family part number and picking the matching contact line and crimp tooling — with the worked example from the deep dive."
slug: /tools/deutsch-decode-worksheet
sidebar_label: DEUTSCH Decode Worksheet
---

# DEUTSCH Decode & Tooling Worksheet

The DEUTSCH deep dive explains [how to decode the part number](../engineering/families/deutsch.md#7-decoding-a-part-number-worked-example) and [why the contact line changes the tooling](../engineering/families/deutsch.md#4-the-contact-system-trap-solid-vs-stamped-and-formed). This page turns that into a worksheet for *your* part number and TE's current literature.

:::warning[Read this before decoding]

Plug/receptacle does **not** tell you pin/socket — a DT06 *plug* carries *sockets*. Trailing suffix codes are **housing modifications** (color, enhanced seal retention, shrouds and boot adapters, molded-in resistors, keying) that change the part meaningfully — decode them against TE literature, never by pattern-matching a lookalike listing. Amphenol Sine's AT/ATM/ATP lines are marketed as intermateable equivalents, and anonymous marketplace "Deutsch-style" kits exist — treat every cross-vendor or unbranded part as a compatibility claim to verify.[^dtds][^atseries]

:::

## The worksheet — DT family

Example column decoded per the TE literature cited on the [deep dive](../engineering/families/deutsch.md)[^dtds] — verify each field against the catalog you are actually buying from, and record the document + revision at the bottom.

| Field | Example: `DT06-3S` + `W3S` | Meaning in the example | **Your part number** | **Meaning per your catalog** |
|---|---|---|---|---|
| Series | `DT` | DT family (DTM, DTP, DTHD, DRC follow the same logic) | | |
| Shell half | `06` | **DT06 = plug** (takes **socket** contacts); **DT04 = receptacle** (takes **pin** contacts) | | |
| Cavity count | `3` | Three cavities | | |
| Contact gender accepted | `S` | S = sockets, P = pins | | |
| Modification suffix | *(none)* | Housing variant codes (e.g. `-E008`, `-P006`, `-CE05`-style) — color, seal, shroud, resistor, keying; decode per TE literature | | |
| Wedgelock | `W3S` | W + cavity count + half (S = plug side, P = receptacle side) — a separate line item. DTM uses a `WM-` prefix and DTP a `WP-` prefix (`WM-2S`, `WP-2S`).[^wedgepn] | | |

**The heavy circulars follow their own prefix logic:** **HD34** = HD30-series receptacle, **HD36** = HD30-series plug; **HDP24 / HDP26** = the HDP20-series equivalents; then shell size and insert arrangement (an 18-shell 14-cavity arrangement reads `18-14`).[^hd30]

## The tooling selector — which contact line do you hold?

The same housings accept two contact lines that **do not share crimp tooling**. Identify the line before you order the tool.[^dtool]

| You have… | Part-number series | Correct tooling class |
|---|---|---|
| Solid (machined-barrel) contacts | 0460 (pins) / 0462 (sockets) | Solid-barrel indent tool — e.g. the HDT-48-00 hand tool, sizes 20/16/12 **only** |
| Stamped-and-formed contacts (often on carrier strip) | 1060 (pins) / 1062 (sockets) | Stamped-contact tooling — the solid-barrel tool does **not** produce a valid crimp |

## Record with the decode

- [ ] TE catalog/datasheet document used, **with revision/date**
- [ ] Contacts for **both halves** (pins *and* sockets), from **one** contact line, with plating matched across the interface
- [ ] The correct **crimp tool for that contact line**, with the manufacturer's crimp inspection criterion
- [ ] **Wedgelock per half** (W-series part numbers) — on the BOM, not assumed in the bag
- [ ] **Sealing plugs** counted for every unused cavity
- [ ] **Seal range vs. wire insulation OD** checked per cavity (thin-insulation wire defeats the seal)
- [ ] **Keying** on same-size neighbors, documented in the [ICD](connector-icd-template.md)
- [ ] For second-source (AT-series) or mixed-vendor interfaces: compatibility verified against **both** manufacturers' documentation

:::note

This is a working tool, not a standard. TE's current literature, the exact datasheet, and program requirements always win.

:::

## Sources

[^dtds]: TE Connectivity, *DEUTSCH DT* datasheet (ICT series literature) — DT04/DT06 receptacle/plug and W-series wedgelock part-number structure, with suffix codes for housing modifications. <https://www.te.com/content/dam/te-com/documents/industrial-and-commercial-transportation/global/ict-deutsch-DT-ds-a4-en-0224.pdf>

[^hd30]: TE Connectivity, *DEUTSCH HD30 & HDP20 Connectors* catalog — HD34/HD36 and HDP24/HDP26 receptacle/plug part-number prefixes; shell sizes 18 and 24 with insert arrangements from 2 to 47 cavities. <https://www.te.com/content/dam/te-com/documents/industrial-and-commercial-transportation/global/ict-hd30-hdp20-cat-a4-en.pdf>

[^dtool]: DEUTSCH contact lines and tooling, per TE-authored documents — TE Application Specification 114-151004, *DEUTSCH Size 4, 8, 12, 16, 20 Solid Contacts Pin and Socket* (the solid 0460 pin / 0462 socket line) <https://www.te.com/commerce/DocumentDelivery/DDEController?Action=showdoc&DocId=Specification+Or+Standard%7F114-151004%7FB2%7Fpdf%7FEnglish%7FENG_SS_114-151004_B2.pdf%7FN-A>; and the TE HDT-48-00 instruction sheet — an 8-indent hand tool for 12–20 AWG **solid** contacts (DT/DTM/DTP/DTHD), explicitly *not* for stamped-and-formed contacts (TE-authored, distributor-hosted copy) <https://www.deutschconnector.com/downloads/HDT-48-00%20Instructions.pdf>. Stamped-and-formed contacts carry the 1060 (pin) / 1062 (socket) series.

[^wedgepn]: Wedgelock part-number prefixes by series, from distributor listings of TE Connectivity DEUTSCH parts (part-number identification only, not design authority): `W2S` listed for the DT series 2-way plug, `WM-2S` for the DTM series plug, `WP-2S` for the DTP series plug. Confirm the wedgelock for the exact housing in TE's current literature. Checked 2026-12-18. <https://uk.rs-online.com/web/p/automotive-connector-accessories/1878698>, <https://uk.rs-online.com/web/p/automotive-connector-accessories/7242311>, <https://uk.rs-online.com/web/p/automotive-connector-accessories/0304910>

[^atseries]: Amphenol Sine Systems AT / ATM / ATP series — marketed as intermateable, interchangeable equivalents of DEUTSCH DT / DTM / DTP; verify compatibility for any mixed-vendor interface against both manufacturers' documentation. <https://www.amphenol-sine.com/atm-series>
