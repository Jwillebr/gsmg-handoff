# Bingo grid / rabbit artwork — independent research track

**Established:** 2026-12-19 (owner-directed). **Status:** open; evidence review only.  
**Scope:** original visual composition, color, geometry, rabbit imagery and creator-attributed clues. Keep this track logically separate from the S162 prime-bit selector family. Do not treat a resemblance or a successful reconstruction as a decoded instruction.

## 1. Preserved work and provenance

The owner previously extracted 25 colored squares, retained their original positions, assembled a 5 × 5 working grid row-major, and explored a left-facing rabbit arrangement using the off-white square for the eye. The preserved source/working assets in the owner's saved files include `GSMG-25-squares.png` and `GSMG-25-squares-transparent.png`. Preserve the original-position version separately from any rearrangement. These filenames and the rabbit concept come from prior discussion; this checkpoint has not reopened the files, confirmed their crop/coordinates, or authenticated their pixel values.

The rearranged rabbit is an **owner-led visual hypothesis**, not an authenticated creator image. Do not silently identify the extracted 5 × 5 grid with the full 14 × 14 original artwork, nor label a rearranged cell as a native source pixel. Preserve a before/after comparison and a change map when available; do not overwrite the source. Future comparison should name the exact source crop, orientation, native pixel coordinates, colors and any transformations.

## 2. Existing source-backed evidence (inherited audit records)

| Observation | Evidence / scope |
|---|---|
| Creator-hosted 350 × 350 original grid | S3: [original PNG](https://gsmg.io/img/follow_the_white_rabbit.png), retrieved 2026-11-27, SHA-256 `5e8d84b88f8f829428df5d2a8bf36c7268346f169b799ac7570b6223990d204f`. Full artwork is 14 × 14 coarse cells of 25 × 25 pixels. |
| Color layout and known route | S3: coarse-cell reading reproduces the known public URL; the 24 blue/yellow markers align with byte parity, 15 blue and 9 yellow. Coarse reading does not explain all fine art. |
| Near-white anomaly | S6: one native cell, one-based row 8 / column 5, exact RGB FEFEFE, 25 × 25 pixels. S51 independently measures the corresponding 75 × 75 rectangle in the larger creator poster, preserving the exact color. The images may share a source; this is no proof of intent. |
| Fine rabbit detail | S25: all 4,900 native 5 × 5 pixel blocks are uniform. Against an assumed coarse background, 37 such blocks (925 pixels) differ within x=160..229, y=150..214. The difference mask is not necessarily the complete rabbit silhouette. A fixed direct-byte reading of this residual did not establish an instruction. |
| Creator hint context | S23: creator-attributed #1710 (Roses/Yellow/Blue/rabbit door), solver #4101 directly replies asking about initial/zero piece; creator-attributed adjacent #4102 and #4105 support the initial-piece reading, but have no explicit reply links. This does not confirm the later first-hint referent or a specific rearrangement. |
| Rabbit-phase hint | S152: creator-attributed #28961 references a small Slack music-channel hint for the rabbit phase (2019-04-22); it supplies no media identifier and does not confirm the 5 × 5 interpretation. |

References: [original poster](https://gsmg.io/puzzle); [frozen public chat export](https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json); [research checkpoint as of S162](https://github.com/Jwillebr/gsmg-handoff/blob/9f02ea2be3fb36bb6b42dfe4a8044513865cf2f2/RESEARCH.md) (S3, S6, S23, S25, S51, S152); local repository artifacts `grid-palette-2026-11-28.json`, `grid-residual-S25.json`, `poster-offwhite-S51.json`. These findings are reported by earlier audits, not newly reproduced in this checkpoint.

## 3. Evaluation protocol and open hypotheses

- **Source fidelity first:** resolve the exact original artwork and the origin of each extracted square. Record source hash, native geometry, actual palette, count and position. Keep original artwork, derived crop, transparent derivative and proposed arrangement distinct.
- **Rabbit resemblance:** compare shape, orientation, eye position and color placement visually against the native rabbit, not against an imagined target alone. A visual resemblance after arbitrary rearrangement has weak evidentiary value; document any changed cells and show untouched controls.
- **Off-white eye hypothesis:** a near-white source anomaly is measurable and conserved across artwork sizes; its interpretation as an eye is not established. Record what the original image actually shows before evaluating the proposal.
- **Creator-clue standard:** distinguish exact authored wording from solver speculation, contextual adjacency and later edits. Link record IDs, timestamps, source versions and direct reply relationships. Require independently sourced evidence of an intended 5 × 5 structure or rearrangement before upgrading the hypothesis.
- **Assessment:** strong evidence for an original color anomaly and fine visual structure; preliminary/weak evidence for the proposed 25-square rabbit, pending authenticated provenance and comparison. There is no verified connection between the Bingo-grid hypothesis and S162. No solution inferred.

## 4. Completed work not to repeat

- Do not repeat the established original coarse route and palette/near-white census merely to redescribe them (S3, S6, S51).
- Do not re-run S25's fixed direct residual-mask model without newly justified source evidence. Its negative result is scoped to that one model; it is not proof that the artwork is meaningless.
- Do not rebrand the S162 generator or its static-family comparison as visual research. S162 establishes structural reproduction and separation, not solution validity.
- Preserve previous exact-model negatives and the existing worker checkpoint; this track does not restart computational sweeps or generate/test passwords, wallet keys, or candidate materials.

## 5. Next visual evidence review

1. Recover the saved original-position 25-square image and earlier rearranged version; establish a traceable comparison with the original creator artwork.
2. Inspect the native rabbit and its actual eye/shape/color geometry, and identify where (if anywhere) each extracted square appears in the source.
3. Record creator clues that explicitly support or contradict the visual proposal, with their attribution and uncertainty.
4. Update this document with a dated evidence table, sources and a verdict (supported, contradicted or still speculative). If an authentic source link cannot be established, retain the 5 × 5 rabbit as a visual hypothesis rather than a verified clue.

This document is a separate research record. It changes neither S162's results nor the worker or source images.
