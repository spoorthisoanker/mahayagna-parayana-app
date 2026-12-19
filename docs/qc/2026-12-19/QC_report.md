# QC report — pointer vs chanting, chapters 1–18 (v0.12.29)

19 December 2026. Checked against the practice recordings of 17 and 18 December 2026.

## In short

- **Every pāda within ±0.30 s:** 654 of 674 ślokas tested (97%) with v0.12.29, against 526 (78%) with v0.12.28. The 20 ślokas still outside are listed below; in each, only the last pāda is off, by 0.31–0.42 s, with a normal breath after it.
- **Waiting after the 4th pāda:** the recordings show 72 ślokas with a silence of 0.55 s or more after the last pāda. 65 of them have the targeted (set B) fix in v0.12.29: the pointer now follows the voice through the śloka and leaves only the normal breath. 7 are not fixed; they were not in the reviewed list (listed below).
- **The app plays exactly these times:** a real-time run of chapters 1–18 in a test copy of the app (Mac) found every one of 26,091 star timings identical to the planned values; 95% of lines ran within 8 ms of their planned time, the worst śloka-page line by 11 ms, and each page turn adds about 7 ms.
- **To be tested by ear:** 29 ślokas where the recording stops, restarts or is unclear. They were not tested and nothing in them was changed after they were flagged.

## What was compared

- **Voice:** the latest recitation of every śloka. Chapter 1 and chapter 2 ślokas 1–10: the chapter 1 file (17 Dec). Chapter 2 ślokas 11–72: the chapter 2.11–2.72 file. Chapters 3, 4, 6, 8, 10, 11, 12–15: their own files (18 Dec). Chapters 5, 7, 9: their own files (17 Dec). Chapters 16 and 17: the chapter 16 file (17 Dec), which holds both. Chapter 18: its own file (17 Dec). The July recording was not used.
- **Pointer:** v0.12.29 with the default settings (the practice laptop's settings: anuṣṭubh line pause 1.5 mātrās, triṣṭubh 2.5, pacing version B). Over each chapter the chanting ran 1.4–2.0% longer than the pointer's nominal times (the pace in the room), so every pointer time is compared at that pace.
- **Pāda check:** for pādas 1–3, the time from the start of the pāda to the start of the next one, voice against pointer. For the last pāda, the singing plus the chapter's normal breath (0.35–0.42 s), so a wait is not counted twice.
- **Wait check:** the silence after the last pāda before the next śloka starts, as measured in the recording; 0.55 s or more counts as waiting.

## Changes in this version, by chapter

| Chapter | Pādas set by the ±0.30 s rule (ch 12: incl. 11 near-misses) | Ślokas with the set B fix | Chapter time v0.12.28 → v0.12.29 |
|---|---|---|---|
| 1 | 21 | 0 | 607.8 s → 606.8 s (-1.0 s) |
| 2 | 24 | 10 | 881.4 s → 879.2 s (-2.2 s) |
| 3 | 3 | 4 | 490.7 s → 488.8 s (-1.9 s) |
| 4 | 7 | 5 | 478.1 s → 476.9 s (-1.2 s) |
| 5 | 4 | 0 | 345.3 s → 346.1 s (+0.8 s) |
| 6 | 6 | 7 | 533.5 s → 531.3 s (-2.2 s) |
| 7 | 4 | 0 | 349.3 s → 350.1 s (+0.8 s) |
| 8 | 7 | 1 | 348.4 s → 347.0 s (-1.4 s) |
| 9 | 9 | 0 | 401.5 s → 402.1 s (+0.6 s) |
| 10 | 11 | 2 | 480.8 s → 478.1 s (-2.7 s) |
| 11 | 22 | 19 | 776.0 s → 766.5 s (-9.5 s) |
| 12 | 17 | 0 | 245.9 s → 245.2 s (-0.7 s) |
| 13 | 5 | 5 | 404.8 s → 402.4 s (-2.4 s) |
| 14 | 5 | 5 | 320.9 s → 318.9 s (-2.0 s) |
| 15 | 3 | 0 | 267.4 s → 268.1 s (+0.6 s) |
| 16 | 3 | 2 | 291.3 s → 290.4 s (-0.9 s) |
| 17 | 6 | 3 | 331.1 s → 329.6 s (-1.6 s) |
| 18 | 6 | 6 | 906.6 s → 903.9 s (-2.7 s) |

Nothing else changes: every other line, every pause and every setting is the same as v0.12.28.

## Ślokas with a pāda still 0.30 s or more off (20)

| Śloka | Pāda | Voice − pointer | Silence after (measured) |
|---|---|---|---|
| 1.7 | 4 | -0.31 s | 0.55 s |
| 2.12 | 4 | -0.32 s | 0.47 s |
| 2.40 | 4 | -0.32 s | 0.51 s |
| 3.2 | 4 | -0.36 s | 0.46 s |
| 3.3 | 4 | -0.31 s | 0.4 s |
| 3.24 | 4 | +0.32 s | 0.37 s |
| 3.29 | 4 | -0.33 s | 0.39 s |
| 5.13 | 4 | -0.35 s | 0.6 s |
| 6.25 | 4 | -0.31 s | 0.4 s |
| 8.9 | 4 | -0.33 s | 0.47 s |
| 8.24 | 4 | +0.34 s | 0.39 s |
| 9.18 | 4 | -0.34 s | 0.44 s |
| 9.32 | 4 | -0.32 s | 0.41 s |
| 11.6 | 4 | +0.32 s | 0.46 s |
| 12.7 | 4 | -0.42 s | 0.63 s |
| 14.1 | 4 | +0.37 s | 0.32 s |
| 15.8 | 4 | -0.35 s | 0.42 s |
| 17.12 | 4 | -0.31 s | 0.43 s |
| 18.48 | 4 | +0.36 s | 0.38 s |
| 18.78 | 4 | -0.39 s | 0.45 s |

In each case only the last pāda is off (− = the chanters finished it earlier than the pointer, + = later) and a normal breath followed. Under the agreed rules (last pāda = singing + normal breath, and only pādas 0.30 s or more off are changed) these are just over the line; they can be set from the voice in a later round if wanted.

## Waits that remain (7)

| Śloka | Silence after the last pāda | Note |
|---|---|---|
| 1.7 | 0.55 s | not in the reviewed set B list; a ±0.30 s change is in this śloka |
| 1.46 | 0.57 s | not in the reviewed set B list; a ±0.30 s change is in this śloka |
| 5.1 | 0.58 s | not in the reviewed set B list |
| 5.13 | 0.60 s | not in the reviewed set B list |
| 7.29 | 0.57 s | not in the reviewed set B list |
| 12.7 | 0.63 s | not in the reviewed set B list; a ±0.30 s change is in this śloka |
| 12.12 | 0.62 s | not in the reviewed set B list |

## Set B ślokas fixed (69)

- Chapter 2: 8, 29, 37, 44, 45, 55, 58, 65, 67, 70
- Chapter 3: 14, 15, 37, 40
- Chapter 4: 1, 9, 21, 26, 36
- Chapter 6: 12, 13, 24, 34, 39, 42, 45
- Chapter 8: 7
- Chapter 10: 15, 29
- Chapter 11: 15, 17, 25, 28, 29, 31, 32, 34, 36, 38, 39, 40, 43, 45, 46, 47, 48, 49, 55
- Chapter 13: 19, 26, 28, 32, 33
- Chapter 14: 8, 16, 21, 22, 23
- Chapter 16: 21, 22
- Chapter 17: 10, 19, 22
- Chapter 18: 8, 38, 43, 54, 60, 75

For these, the pointer follows the voice through the śloka and the last pāda ends with the chapter's normal breath, so the expected silence after the last pāda is the normal breath (0.35–0.42 s). The next practice session will confirm it.

## To be tested manually (29)

| Śloka | Why it was not tested |
|---|---|
| 1.39 | line boundary not confirmed |
| 1.41 | line boundary not confirmed |
| 1.43 | line boundary not confirmed |
| 2.18 | chanting stopped after this śloka |
| 2.31 | chanting stopped after this śloka |
| 2.32 | first śloka after a stop |
| 3.26 | chanting stopped after this śloka |
| 4.19 | line boundary not confirmed |
| 4.32 | next to the restart in 4.33 |
| 4.33 | restarted in the middle of the śloka |
| 5.8 | line boundary not confirmed |
| 6.18 | chanting stopped after this śloka |
| 6.23 | one pāda more than 0.60 s off |
| 8.4 | chanting stopped after this śloka |
| 8.17 | one pāda more than 0.60 s off |
| 8.18 | one pāda more than 0.60 s off |
| 8.21 | one pāda more than 0.60 s off |
| 11.23 | last pāda runs about 1 s long; needs a listen |
| 11.37 | chanting stopped after this śloka |
| 11.38 | restarted; first line of the last recitation not measurable |
| 14.12 | line boundary not confirmed |
| 14.13 | line boundary not confirmed |
| 14.23 | line boundary not confirmed |
| 16.23 | line boundary not confirmed |
| 17.16 | line boundary not confirmed |
| 17.17 | line boundary not confirmed |
| 18.49 | line boundary not confirmed |
| 18.53 | line boundary not confirmed |
| 18.66 | line boundary not confirmed |

## Real-time check of the app

| Chapter | Lines timed | Lines within (95%) | Worst line | Page turns | Extra per page turn |
|---|---|---|---|---|---|
| 1 | 150 | 5 ms | 8 ms | 51 | +6 ms |
| 2 | 226 | 8 ms | 10 ms | 76 | +9 ms |
| 3 | 136 | 5 ms | 7 ms | 47 | +7 ms |
| 4 | 132 | 5 ms | 7 ms | 46 | +7 ms |
| 5 | 90 | 5 ms | 8 ms | 33 | +6 ms |
| 6 | 147 | 6 ms | 10 ms | 51 | +7 ms |
| 7 | 94 | 6 ms | 8 ms | 34 | +6 ms |
| 8 | 89 | 6 ms | 7 ms | 32 | +8 ms |
| 9 | 106 | 6 ms | 8 ms | 38 | +7 ms |
| 10 | 132 | 5 ms | 7 ms | 46 | +6 ms |
| 11 | 179 | 6 ms | 11 ms | 59 | +8 ms |
| 12 | 65 | 5 ms | 7 ms | 24 | +7 ms |
| 13 | 109 | 5 ms | 8 ms | 39 | +7 ms |
| 14 | 87 | 5 ms | 7 ms | 31 | +8 ms |
| 15 | 64 | 6 ms | 8 ms | 24 | +8 ms |
| 16 | 76 | 6 ms | 7 ms | 28 | +7 ms |
| 17 | 86 | 6 ms | 7 ms | 32 | +7 ms |
| 18 | 253 | 5 ms | 8 ms | 86 | +6 ms |

Closing pages (the colophon) are left out of the line columns: on each, the first line ran about 0.37 s shorter than the planned value worked out from the settings; that line is not changed in this version.

Star timings checked: 26,091; different from the planned values: 0. The run was on a Mac; the Windows installer is built from the same code but was not run here.

## What this QC cannot show

- The recordings show the voice, not the pointer, so the exact moment each śloka started relative to the page is not known. The chanters drift a few tenths of a second ahead or behind and catch up at page turns, so a continuous comparison over a whole chapter is not meaningful; the checks above are per pāda and per śloka.
- Each chapter has one recording, so a single unusual recitation can move a value.
- A ±0.30 s change also changes the śloka's total time, so the next page appears earlier or later by that amount. Ślokas whose total changed by 0.45 s or more are worth watching at the next practice (− = shorter): 13.34 (-0.78 s), 6.9 (-0.74 s), 1.10 (-0.74 s), 15.5 (+0.59 s), 11.30 (-0.52 s), 2.5 (-0.51 s), 12.9 (-0.51 s), 9.3 (+0.51 s), 2.43 (-0.49 s), 8.28 (-0.49 s), 3.43 (-0.49 s), 5.9 (+0.48 s), 12.17 (-0.48 s), 13.21 (-0.48 s), 2.7 (-0.47 s), 10.9 (-0.47 s), 11.44 (-0.46 s), 1.23 (+0.46 s).

## The combined recording

A combined recording of chapters 1–18 (143 minutes, with chapter markers) was made from the same recitations: stops, talk and earlier recitations of repeated ślokas are left out, and after every set B śloka the silence before the next śloka is cut to the chapter's normal breath (cut in 67; the other two were followed by a stop, which was spliced out with a normal breath), so the recording matches the new pointer: after the set B ślokas the silence is now 0.36 s typically and 0.41 s at most. The recording is kept outside the app and is not part of the release.

## Per-śloka detail

Worst pāda = the largest voice − pointer difference among the śloka's pādas (old → new). Silence = after the last pāda, as measured.

<details><summary>Chapter 1</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 1.1 | pass | +0.23 | +0.23 | 0.36 |  |
| 1.2 | pass | -0.24 | -0.24 | 0.43 |  |
| 1.3 | pass | +0.36 | -0.06 | 0.38 | ±0.30 |
| 1.4 | pass | +0.27 | +0.27 | 0.37 |  |
| 1.5 | pass | -0.36 | +0.24 | 0.48 | ±0.30 |
| 1.6 | pass | -0.37 | +0.29 | 0.41 | ±0.30 |
| 1.7 | pāda | -0.31 | -0.31 | 0.55 | ±0.30 |
| 1.8 | pass | +0.14 | +0.14 | 0.44 |  |
| 1.9 | pass | +0.18 | +0.18 | 0.34 |  |
| 1.10 | pass | -0.41 | -0.03 | 0.45 | ±0.30 |
| 1.11 | pass | +0.35 | +0.22 | 0.42 | ±0.30 |
| 1.12 | pass | -0.49 | +0.28 | 0.48 | ±0.30 |
| 1.13 | pass | +0.27 | +0.27 | 0.43 |  |
| 1.14 | pass | -0.12 | -0.12 | 0.4 |  |
| 1.15 | pass | -0.11 | -0.11 | 0.38 |  |
| 1.16 | pass | -0.16 | -0.16 | 0.41 |  |
| 1.17 | pass | +0.22 | +0.22 | 0.39 |  |
| 1.18 | pass | -0.21 | -0.21 | 0.43 |  |
| 1.19 | pass | +0.25 | +0.25 | 0.39 |  |
| 1.20 | pass | +0.23 | +0.23 | 0.42 |  |
| 1.21 | pass | -0.12 | -0.12 | 0.42 |  |
| 1.22 | pass | -0.33 | +0.18 | 0.44 | ±0.30 |
| 1.23 | pass | +0.47 | +0.20 | 0.42 | ±0.30 |
| 1.24 | pass | -0.26 | -0.26 | 0.34 |  |
| 1.25 | pass | -0.26 | -0.26 | 0.54 |  |
| 1.26 | pass | +0.41 | +0.16 | 0.44 | ±0.30 |
| 1.27 | pass | -0.43 | -0.17 | 0.5 | ±0.30 |
| 1.28 | pass | -0.38 | +0.19 | 0.47 | ±0.30 |
| 1.29 | pass | +0.23 | +0.23 | 0.38 |  |
| 1.30 | pass | +0.28 | +0.28 | 0.35 |  |
| 1.31 | pass | +0.14 | +0.14 | 0.39 |  |
| 1.32 | pass | +0.16 | +0.16 | 0.39 |  |
| 1.33 | pass | +0.12 | +0.12 | 0.43 |  |
| 1.34 | pass | -0.33 | -0.17 | 0.47 | ±0.30 |
| 1.35 | pass | +0.20 | +0.20 | 0.42 |  |
| 1.36 | pass | +0.26 | +0.26 | 0.35 |  |
| 1.37 | pass | +0.36 | -0.23 | 0.31 | ±0.30 |
| 1.38 | pass | -0.14 | -0.14 | 0.43 |  |
| 1.39 | manual test | +0.35 | -0.28 | 0.37 | ±0.30 |
| 1.40 | pass | +0.24 | +0.24 | 0.4 |  |
| 1.41 | manual test | +0.22 | +0.22 | 0.4 |  |
| 1.42 | pass | +0.25 | +0.25 | 0.31 |  |
| 1.43 | manual test | -0.20 | -0.20 | 0.15 |  |
| 1.44 | pass | -0.37 | +0.17 | 0.36 | ±0.30 |
| 1.45 | pass | -0.24 | -0.24 | 0.48 |  |
| 1.46 | wait | +0.42 | +0.26 | 0.57 | ±0.30 |
| 1.47 | pass | -0.12 | -0.12 | 0.42 |  |

</details>

<details><summary>Chapter 2</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 2.1 | pass | -0.09 | -0.09 | 0.39 |  |
| 2.2 | pass | -0.26 | -0.26 | 0.43 |  |
| 2.3 | pass | +0.39 | -0.15 | 0.4 | ±0.30 |
| 2.4 | pass | +0.23 | +0.23 | 0.33 |  |
| 2.5 | pass | -0.63 | -0.24 | 0.5 | ±0.30 |
| 2.6 | pass | +0.37 | +0.26 | 0.44 | ±0.30 |
| 2.7 | pass | -0.47 | -0.27 | 0.53 | ±0.30 |
| 2.8 | pass | +0.17 | +0.03 | 0.73 | set B |
| 2.9 | pass | +0.20 | +0.20 | 0.41 |  |
| 2.10 | pass | -0.20 | -0.20 | – |  |
| 2.11 | pass | +0.19 | +0.19 | 0.36 |  |
| 2.12 | pāda | -0.32 | -0.32 | 0.47 |  |
| 2.13 | pass | +0.23 | +0.23 | 0.42 |  |
| 2.14 | pass | +0.26 | +0.26 | 0.44 |  |
| 2.15 | pass | -0.19 | -0.19 | 0.42 |  |
| 2.16 | pass | +0.09 | +0.09 | 0.38 |  |
| 2.17 | pass | -0.30 | +0.20 | 0.42 | ±0.30 |
| 2.18 | manual test | +0.07 | +0.07 | – |  |
| 2.19 | pass | -0.27 | -0.27 | 0.36 |  |
| 2.20 | pass | -0.22 | -0.22 | 0.5 |  |
| 2.21 | pass | +0.44 | -0.17 | 0.46 | ±0.30 |
| 2.22 | pass | -0.26 | -0.26 | 0.5 |  |
| 2.23 | pass | +0.28 | +0.28 | 0.41 |  |
| 2.24 | pass | -0.10 | -0.10 | 0.41 |  |
| 2.25 | pass | -0.15 | -0.15 | 0.37 |  |
| 2.26 | pass | -0.25 | -0.25 | 0.48 |  |
| 2.27 | pass | +0.19 | +0.19 | 0.47 |  |
| 2.28 | pass | +0.12 | +0.12 | 0.39 |  |
| 2.29 | pass | -0.34 | +0.06 | 1.04 | set B |
| 2.30 | pass | +0.18 | +0.18 | 0.41 |  |
| 2.31 | manual test | -0.14 | -0.14 | – |  |
| 2.32 | manual test | +0.54 | -0.18 | 0.47 | ±0.30 |
| 2.33 | pass | +0.14 | +0.14 | 0.38 |  |
| 2.34 | pass | -0.41 | +0.11 | 0.37 | ±0.30 |
| 2.35 | pass | +0.39 | -0.24 | 0.39 | ±0.30 |
| 2.36 | pass | +0.24 | +0.24 | 0.46 |  |
| 2.37 | pass | -0.44 | +0.06 | 0.89 | set B |
| 2.38 | pass | +0.51 | -0.28 | 0.38 | ±0.30 |
| 2.39 | pass | -0.25 | -0.25 | 0.36 |  |
| 2.40 | pāda | -0.32 | -0.32 | 0.51 |  |
| 2.41 | pass | -0.38 | +0.15 | 0.47 | ±0.30 |
| 2.42 | pass | +0.23 | +0.23 | 0.37 |  |
| 2.43 | pass | -0.49 | +0.13 | 0.43 | ±0.30 |
| 2.44 | pass | -0.27 | +0.06 | – | set B |
| 2.45 | pass | -0.31 | +0.06 | 0.61 | set B |
| 2.46 | pass | +0.20 | +0.20 | 0.45 |  |
| 2.47 | pass | +0.36 | -0.15 | 0.42 | ±0.30 |
| 2.48 | pass | -0.12 | -0.12 | 0.44 |  |
| 2.49 | pass | +0.17 | +0.17 | 0.41 |  |
| 2.50 | pass | -0.21 | -0.21 | 0.49 |  |
| 2.51 | pass | -0.37 | +0.19 | 0.46 | ±0.30 |
| 2.52 | pass | -0.15 | -0.15 | 0.47 |  |
| 2.53 | pass | +0.33 | +0.03 | 0.43 | ±0.30 |
| 2.54 | pass | -0.27 | -0.27 | 0.43 |  |
| 2.55 | pass | -0.29 | +0.06 | 0.63 | set B |
| 2.56 | pass | +0.33 | +0.09 | 0.43 | ±0.30 |
| 2.57 | pass | +0.21 | +0.21 | 0.43 |  |
| 2.58 | pass | -0.11 | +0.06 | 0.55 | set B |
| 2.59 | pass | -0.16 | -0.16 | 0.46 |  |
| 2.60 | pass | +0.27 | +0.27 | 0.4 |  |
| 2.61 | pass | +0.11 | +0.11 | 0.47 |  |
| 2.62 | pass | -0.15 | -0.15 | 0.53 |  |
| 2.63 | pass | -0.26 | -0.26 | 0.5 |  |
| 2.64 | pass | -0.34 | -0.04 | 0.36 | ±0.30 |
| 2.65 | pass | +0.23 | +0.06 | 0.87 | set B |
| 2.66 | pass | -0.23 | -0.23 | 0.43 |  |
| 2.67 | pass | +0.14 | +0.06 | 0.6 | set B |
| 2.68 | pass | -0.23 | -0.23 | 0.54 |  |
| 2.69 | pass | +0.23 | +0.23 | 0.34 |  |
| 2.70 | pass | +0.59 | +0.06 | 0.58 | set B |
| 2.71 | pass | -0.28 | -0.28 | 0.41 |  |
| 2.72 | pass | -0.47 | +0.21 | – | ±0.30 |

</details>

<details><summary>Chapter 3</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 3.1 | pass | -0.06 | -0.06 | 0.42 |  |
| 3.2 | pāda | -0.36 | -0.36 | 0.46 |  |
| 3.3 | pāda | -0.31 | -0.31 | 0.4 |  |
| 3.4 | pass | +0.20 | +0.20 | 0.33 |  |
| 3.5 | pass | +0.18 | +0.18 | 0.36 |  |
| 3.6 | pass | -0.35 | -0.12 | 0.37 | ±0.30 |
| 3.7 | pass | +0.06 | +0.06 | 0.39 |  |
| 3.8 | pass | +0.27 | +0.27 | 0.38 |  |
| 3.9 | pass | +0.19 | +0.19 | 0.35 |  |
| 3.10 | pass | -0.16 | -0.16 | 0.36 |  |
| 3.11 | pass | -0.21 | -0.21 | 0.34 |  |
| 3.12 | pass | +0.13 | +0.13 | 0.41 |  |
| 3.13 | pass | -0.09 | -0.09 | 0.37 |  |
| 3.14 | pass | -0.36 | +0.06 | 0.65 | set B |
| 3.15 | pass | -0.35 | +0.06 | 0.58 | set B |
| 3.16 | pass | +0.17 | +0.17 | 0.37 |  |
| 3.17 | pass | -0.14 | -0.14 | 0.37 |  |
| 3.18 | pass | +0.18 | +0.18 | 0.36 |  |
| 3.19 | pass | -0.21 | -0.21 | 0.4 |  |
| 3.20 | pass | -0.12 | -0.12 | 0.35 |  |
| 3.21 | pass | -0.21 | -0.21 | 0.32 |  |
| 3.22 | pass | +0.15 | +0.15 | 0.34 |  |
| 3.23 | pass | +0.28 | +0.28 | 0.36 |  |
| 3.24 | pāda | +0.32 | +0.32 | 0.37 |  |
| 3.25 | pass | -0.21 | -0.21 | 0.33 |  |
| 3.26 | manual test | +0.26 | +0.26 | – |  |
| 3.27 | pass | +0.15 | +0.15 | 0.34 |  |
| 3.28 | pass | +0.28 | +0.28 | 0.35 |  |
| 3.29 | pāda | -0.33 | -0.33 | 0.39 | ±0.30 |
| 3.30 | pass | +0.14 | +0.14 | 0.35 |  |
| 3.31 | pass | +0.28 | +0.28 | 0.37 |  |
| 3.32 | pass | -0.26 | -0.26 | 0.38 |  |
| 3.33 | pass | +0.24 | +0.24 | 0.47 |  |
| 3.34 | pass | -0.18 | -0.18 | 0.36 |  |
| 3.35 | pass | -0.28 | -0.28 | 0.36 |  |
| 3.36 | pass | +0.07 | +0.07 | 0.41 |  |
| 3.37 | pass | -0.34 | +0.06 | 0.6 | set B |
| 3.38 | pass | -0.23 | -0.23 | 0.35 |  |
| 3.39 | pass | +0.19 | +0.19 | 0.36 |  |
| 3.40 | pass | +0.11 | +0.06 | 0.57 | set B |
| 3.41 | pass | -0.15 | -0.15 | 0.31 |  |
| 3.42 | pass | +0.23 | +0.23 | 0.39 |  |
| 3.43 | pass | -0.66 | -0.21 | 0.53 | ±0.30 |

</details>

<details><summary>Chapter 4</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 4.1 | pass | -0.35 | +0.07 | 0.65 | set B |
| 4.2 | pass | +0.10 | +0.10 | 0.36 |  |
| 4.3 | pass | -0.15 | -0.15 | 0.37 |  |
| 4.4 | pass | +0.12 | +0.12 | 0.5 |  |
| 4.5 | pass | -0.15 | -0.15 | 0.52 |  |
| 4.6 | pass | -0.36 | +0.14 | 0.4 | ±0.30 |
| 4.7 | pass | -0.19 | -0.19 | 0.41 |  |
| 4.8 | pass | -0.43 | -0.11 | 0.42 | ±0.30 |
| 4.9 | pass | +0.17 | +0.07 | 0.62 | set B |
| 4.10 | pass | +0.38 | +0.13 | 0.34 | ±0.30 |
| 4.11 | pass | -0.24 | -0.24 | 0.38 |  |
| 4.12 | pass | -0.26 | -0.26 | 0.4 |  |
| 4.13 | pass | -0.24 | -0.24 | 0.36 |  |
| 4.14 | pass | +0.31 | +0.11 | 0.48 | ±0.30 |
| 4.15 | pass | -0.13 | -0.13 | 0.44 |  |
| 4.16 | pass | -0.35 | +0.23 | 0.41 | ±0.30 |
| 4.17 | pass | +0.16 | +0.16 | 0.39 |  |
| 4.18 | pass | -0.24 | -0.24 | 0.43 |  |
| 4.19 | manual test | +0.25 | +0.25 | 0.34 |  |
| 4.20 | pass | -0.23 | -0.23 | 0.41 |  |
| 4.21 | pass | -0.23 | +0.07 | 0.59 | set B |
| 4.22 | pass | -0.06 | -0.06 | 0.4 |  |
| 4.23 | pass | -0.07 | -0.07 | 0.38 |  |
| 4.24 | pass | -0.28 | -0.28 | 0.42 |  |
| 4.25 | pass | -0.11 | -0.11 | 0.35 |  |
| 4.26 | pass | +0.20 | +0.07 | 0.69 | set B |
| 4.27 | pass | +0.11 | +0.11 | 0.35 |  |
| 4.28 | pass | +0.27 | +0.27 | 0.33 |  |
| 4.29 | pass | +0.24 | +0.24 | 0.35 |  |
| 4.30 | pass | +0.21 | +0.21 | 0.35 |  |
| 4.31 | pass | -0.36 | -0.06 | 0.42 | ±0.30 |
| 4.32 | manual test | +1.06 | +1.06 | 0.22 |  |
| 4.33 | manual test | +15.21 | +15.21 | 0.42 |  |
| 4.34 | pass | +0.16 | +0.16 | 0.34 |  |
| 4.35 | pass | -0.12 | -0.12 | 0.37 |  |
| 4.36 | pass | -0.05 | +0.07 | 0.66 | set B |
| 4.37 | pass | -0.21 | -0.21 | 0.36 |  |
| 4.38 | pass | -0.14 | -0.14 | 0.51 |  |
| 4.39 | pass | -0.18 | -0.18 | 0.36 |  |
| 4.40 | pass | +0.14 | +0.14 | 0.39 |  |
| 4.41 | pass | -0.23 | -0.23 | 0.39 |  |
| 4.42 | pass | -0.26 | -0.26 | 0.41 |  |

</details>

<details><summary>Chapter 5</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 5.1 | wait | +0.18 | +0.18 | 0.58 |  |
| 5.2 | pass | -0.20 | -0.20 | 0.48 |  |
| 5.3 | pass | -0.11 | -0.11 | 0.41 |  |
| 5.4 | pass | -0.31 | +0.24 | 0.36 | ±0.30 |
| 5.5 | pass | -0.15 | -0.15 | 0.29 |  |
| 5.6 | pass | +0.17 | +0.17 | 0.46 |  |
| 5.7 | pass | +0.23 | +0.23 | 0.37 |  |
| 5.8 | manual test | -0.27 | -0.27 | 0.58 |  |
| 5.9 | pass | +0.49 | -0.29 | 0.42 | ±0.30 |
| 5.10 | pass | +0.09 | +0.09 | 0.32 |  |
| 5.11 | pass | -0.09 | -0.09 | 0.36 |  |
| 5.12 | pass | -0.20 | -0.20 | 0.48 |  |
| 5.13 | pāda | -0.35 | -0.35 | 0.6 |  |
| 5.14 | pass | +0.14 | +0.14 | 0.42 |  |
| 5.15 | pass | +0.16 | +0.16 | 0.41 |  |
| 5.16 | pass | +0.26 | +0.26 | 0.39 |  |
| 5.17 | pass | +0.31 | +0.21 | 0.37 | ±0.30 |
| 5.18 | pass | -0.19 | -0.19 | 0.37 |  |
| 5.19 | pass | -0.08 | -0.08 | 0.35 |  |
| 5.20 | pass | +0.13 | +0.13 | 0.36 |  |
| 5.21 | pass | -0.05 | -0.05 | 0.32 |  |
| 5.22 | pass | -0.09 | -0.09 | 0.37 |  |
| 5.23 | pass | -0.14 | -0.14 | 0.34 |  |
| 5.24 | pass | +0.13 | +0.13 | 0.4 |  |
| 5.25 | pass | -0.11 | -0.11 | 0.44 |  |
| 5.26 | pass | -0.06 | -0.06 | 0.39 |  |
| 5.27 | pass | +0.10 | +0.10 | 0.31 |  |
| 5.28 | pass | +0.11 | +0.11 | 0.31 |  |
| 5.29 | pass | -0.23 | -0.23 | 0.48 |  |

</details>

<details><summary>Chapter 6</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 6.1 | pass | +0.21 | +0.21 | 0.33 |  |
| 6.2 | pass | -0.17 | -0.17 | 0.33 |  |
| 6.3 | pass | -0.12 | -0.12 | 0.34 |  |
| 6.4 | pass | -0.14 | -0.14 | 0.44 |  |
| 6.5 | pass | +0.27 | +0.27 | 0.37 |  |
| 6.6 | pass | -0.16 | -0.16 | 0.44 |  |
| 6.7 | pass | +0.12 | +0.12 | 0.36 |  |
| 6.8 | pass | -0.14 | -0.14 | 0.41 |  |
| 6.9 | pass | -0.43 | +0.09 | 0.46 | ±0.30 |
| 6.10 | pass | +0.22 | +0.22 | 0.37 |  |
| 6.11 | pass | -0.22 | -0.22 | 0.45 |  |
| 6.12 | pass | -0.17 | +0.07 | 0.56 | set B |
| 6.13 | pass | -0.25 | +0.07 | 0.67 | set B |
| 6.14 | pass | +0.29 | +0.29 | 0.42 |  |
| 6.15 | pass | +0.24 | +0.24 | 0.37 |  |
| 6.16 | pass | -0.13 | -0.13 | 0.35 |  |
| 6.17 | pass | -0.10 | -0.10 | 0.42 |  |
| 6.18 | manual test | -0.22 | -0.22 | – |  |
| 6.19 | pass | +0.12 | +0.12 | 0.33 |  |
| 6.20 | pass | -0.16 | -0.16 | 0.45 |  |
| 6.21 | pass | -0.20 | -0.20 | 0.37 |  |
| 6.22 | pass | +0.33 | -0.13 | 0.38 | ±0.30 |
| 6.23 | manual test | -0.59 | -0.59 | 0.39 |  |
| 6.24 | pass | +0.20 | +0.07 | 0.73 | set B |
| 6.25 | pāda | -0.36 | -0.31 | 0.4 | ±0.30 |
| 6.26 | pass | +0.27 | +0.27 | 0.48 |  |
| 6.27 | pass | +0.21 | +0.21 | 0.4 |  |
| 6.28 | pass | +0.24 | +0.24 | 0.5 |  |
| 6.29 | pass | +0.18 | +0.18 | 0.37 |  |
| 6.30 | pass | -0.13 | -0.13 | 0.51 |  |
| 6.31 | pass | -0.15 | -0.15 | 0.41 |  |
| 6.32 | pass | +0.20 | +0.20 | 0.46 |  |
| 6.33 | pass | -0.17 | -0.17 | 0.49 |  |
| 6.34 | pass | -0.50 | +0.07 | 0.97 | set B |
| 6.35 | pass | -0.14 | -0.14 | 0.41 |  |
| 6.36 | pass | +0.13 | +0.13 | 0.36 |  |
| 6.37 | pass | +0.24 | +0.24 | 0.39 |  |
| 6.38 | pass | -0.14 | -0.14 | 0.34 |  |
| 6.39 | pass | -0.15 | +0.07 | 0.61 | set B |
| 6.40 | pass | +0.09 | +0.09 | 0.38 |  |
| 6.41 | pass | +0.42 | -0.26 | 0.44 | ±0.30 |
| 6.42 | pass | -0.36 | +0.07 | 0.9 | set B |
| 6.43 | pass | -0.21 | -0.21 | 0.41 |  |
| 6.44 | pass | +0.19 | +0.19 | 0.41 |  |
| 6.45 | pass | -0.13 | +0.07 | 0.59 | set B |
| 6.46 | pass | -0.16 | -0.16 | 0.53 |  |
| 6.47 | pass | -0.17 | -0.17 | 0.39 |  |

</details>

<details><summary>Chapter 7</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 7.1 | pass | +0.24 | +0.24 | 0.36 |  |
| 7.2 | pass | +0.17 | +0.17 | 0.36 |  |
| 7.3 | pass | -0.12 | -0.12 | 0.43 |  |
| 7.4 | pass | +0.24 | +0.24 | 0.42 |  |
| 7.5 | pass | +0.29 | +0.29 | 0.44 |  |
| 7.6 | pass | +0.11 | +0.11 | 0.31 |  |
| 7.7 | pass | -0.10 | -0.10 | 0.35 |  |
| 7.8 | pass | +0.41 | -0.16 | 0.38 | ±0.30 |
| 7.9 | pass | +0.08 | +0.08 | 0.42 |  |
| 7.10 | pass | -0.17 | -0.17 | 0.43 |  |
| 7.11 | pass | +0.18 | +0.18 | 0.39 |  |
| 7.12 | pass | +0.35 | -0.20 | 0.3 | ±0.30 |
| 7.13 | pass | -0.26 | -0.26 | 0.33 |  |
| 7.14 | pass | -0.05 | -0.05 | 0.41 |  |
| 7.15 | pass | +0.10 | +0.10 | 0.37 |  |
| 7.16 | pass | +0.06 | +0.06 | 0.38 |  |
| 7.17 | pass | -0.06 | -0.06 | 0.36 |  |
| 7.18 | pass | -0.17 | -0.17 | 0.37 |  |
| 7.19 | pass | -0.09 | -0.09 | 0.37 |  |
| 7.20 | pass | +0.28 | +0.28 | 0.37 |  |
| 7.21 | pass | +0.09 | +0.09 | 0.33 |  |
| 7.22 | pass | -0.12 | -0.12 | 0.41 |  |
| 7.23 | pass | -0.17 | -0.17 | 0.48 |  |
| 7.24 | pass | +0.24 | +0.24 | 0.5 |  |
| 7.25 | pass | -0.17 | -0.17 | 0.36 |  |
| 7.26 | pass | +0.05 | +0.05 | 0.39 |  |
| 7.27 | pass | -0.09 | -0.09 | 0.37 |  |
| 7.28 | pass | +0.40 | +0.27 | 0.32 | ±0.30 |
| 7.29 | wait | -0.26 | -0.26 | 0.57 |  |
| 7.30 | pass | -0.25 | -0.25 | 0.43 |  |

</details>

<details><summary>Chapter 8</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 8.1 | pass | +0.16 | +0.16 | 0.4 |  |
| 8.2 | pass | +0.19 | +0.19 | 0.36 |  |
| 8.3 | pass | -0.20 | -0.20 | 0.37 |  |
| 8.4 | manual test | +0.24 | +0.24 | – |  |
| 8.5 | pass | -0.24 | -0.24 | 0.34 |  |
| 8.6 | pass | +0.33 | -0.22 | 0.34 | ±0.30 |
| 8.7 | pass | -0.27 | +0.07 | 0.69 | set B |
| 8.8 | pass | -0.11 | -0.11 | 0.41 |  |
| 8.9 | pāda | -0.33 | -0.33 | 0.47 |  |
| 8.10 | pass | +0.42 | -0.18 | 0.42 | ±0.30 |
| 8.11 | pass | +0.17 | +0.17 | 0.46 |  |
| 8.12 | pass | -0.35 | +0.20 | 0.43 | ±0.30 |
| 8.13 | pass | +0.22 | +0.22 | 0.4 |  |
| 8.14 | pass | +0.12 | +0.12 | 0.35 |  |
| 8.15 | pass | -0.13 | -0.13 | 0.32 |  |
| 8.16 | pass | -0.12 | -0.12 | 0.33 |  |
| 8.17 | manual test | -0.10 | -0.10 | – |  |
| 8.18 | manual test | +0.81 | +0.81 | 0.48 |  |
| 8.19 | pass | -0.19 | -0.19 | 0.34 |  |
| 8.20 | pass | +0.08 | +0.08 | 0.45 |  |
| 8.21 | manual test | +0.82 | +0.82 | 0.18 |  |
| 8.22 | pass | -0.31 | -0.19 | 0.49 | ±0.30 |
| 8.23 | pass | +0.25 | +0.25 | 0.43 |  |
| 8.24 | pāda | +0.34 | +0.34 | 0.39 | ±0.30 |
| 8.25 | pass | -0.34 | +0.15 | 0.41 | ±0.30 |
| 8.26 | pass | +0.14 | +0.14 | 0.38 |  |
| 8.27 | pass | +0.17 | +0.17 | 0.46 |  |
| 8.28 | pass | -0.48 | -0.15 | 0.45 | ±0.30 |

</details>

<details><summary>Chapter 9</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 9.1 | pass | -0.09 | -0.09 | 0.41 |  |
| 9.2 | pass | -0.23 | -0.23 | 0.47 |  |
| 9.3 | pass | +0.51 | -0.18 | 0.5 | ±0.30 |
| 9.4 | pass | +0.15 | +0.15 | 0.27 |  |
| 9.5 | pass | +0.25 | +0.25 | 0.35 |  |
| 9.6 | pass | -0.37 | -0.14 | 0.46 | ±0.30 |
| 9.7 | pass | -0.27 | -0.27 | 0.41 |  |
| 9.8 | pass | -0.24 | -0.24 | 0.47 |  |
| 9.9 | pass | +0.15 | +0.15 | 0.38 |  |
| 9.10 | pass | -0.23 | -0.23 | 0.38 |  |
| 9.11 | pass | +0.28 | +0.28 | 0.36 |  |
| 9.12 | pass | -0.10 | -0.10 | 0.33 |  |
| 9.13 | pass | +0.40 | -0.02 | 0.27 | ±0.30 |
| 9.14 | pass | -0.06 | -0.06 | 0.37 |  |
| 9.15 | pass | -0.14 | -0.14 | 0.47 |  |
| 9.16 | pass | +0.07 | +0.07 | 0.36 |  |
| 9.17 | pass | -0.10 | -0.10 | 0.37 |  |
| 9.18 | pāda | -0.34 | -0.34 | 0.44 |  |
| 9.19 | pass | +0.23 | +0.23 | 0.38 |  |
| 9.20 | pass | -0.26 | -0.26 | 0.45 |  |
| 9.21 | pass | +0.27 | +0.27 | 0.47 |  |
| 9.22 | pass | +0.16 | +0.16 | 0.39 |  |
| 9.23 | pass | +0.33 | -0.28 | 0.33 | ±0.30 |
| 9.24 | pass | -0.14 | -0.14 | 0.3 |  |
| 9.25 | pass | -0.40 | -0.28 | 0.31 | ±0.30 |
| 9.26 | pass | +0.28 | +0.28 | 0.32 |  |
| 9.27 | pass | -0.21 | -0.21 | 0.47 |  |
| 9.28 | pass | +0.40 | -0.12 | 0.32 | ±0.30 |
| 9.29 | pass | -0.19 | -0.19 | 0.29 |  |
| 9.30 | pass | -0.25 | -0.25 | 0.41 |  |
| 9.31 | pass | -0.10 | -0.10 | 0.35 |  |
| 9.32 | pāda | -0.32 | -0.32 | 0.41 |  |
| 9.33 | pass | -0.30 | +0.18 | 0.3 | ±0.30 |
| 9.34 | pass | -0.14 | -0.14 | 0.41 |  |

</details>

<details><summary>Chapter 10</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 10.1 | pass | +0.14 | +0.14 | 0.35 |  |
| 10.2 | pass | +0.17 | +0.17 | 0.35 |  |
| 10.3 | pass | -0.31 | +0.09 | 0.42 | ±0.30 |
| 10.4 | pass | +0.01 | +0.01 | 0.36 |  |
| 10.5 | pass | +0.20 | +0.20 | 0.34 |  |
| 10.6 | pass | +0.25 | +0.25 | 0.37 |  |
| 10.7 | pass | +0.07 | +0.07 | 0.37 |  |
| 10.8 | pass | -0.28 | -0.28 | 0.33 |  |
| 10.9 | pass | -0.47 | +0.09 | 0.36 | ±0.30 |
| 10.10 | pass | -0.10 | -0.10 | 0.51 |  |
| 10.11 | pass | +0.12 | +0.12 | 0.45 |  |
| 10.12 | pass | -0.33 | -0.11 | 0.37 | ±0.30 |
| 10.13 | pass | +0.31 | +0.09 | 0.43 | ±0.30 |
| 10.14 | pass | +0.23 | +0.23 | 0.37 |  |
| 10.15 | pass | -0.12 | +0.07 | 0.64 | set B |
| 10.16 | pass | -0.32 | +0.09 | 0.48 | ±0.30 |
| 10.17 | pass | -0.21 | -0.21 | 0.42 |  |
| 10.18 | pass | -0.18 | -0.18 | 0.49 |  |
| 10.19 | pass | +0.20 | +0.20 | 0.35 |  |
| 10.20 | pass | +0.07 | +0.07 | 0.34 |  |
| 10.21 | pass | -0.41 | +0.12 | 0.37 | ±0.30 |
| 10.22 | pass | +0.23 | +0.23 | 0.38 |  |
| 10.23 | pass | -0.41 | -0.23 | 0.36 | ±0.30 |
| 10.24 | pass | +0.22 | +0.22 | 0.37 |  |
| 10.25 | pass | +0.34 | -0.24 | 0.34 | ±0.30 |
| 10.26 | pass | -0.17 | -0.17 | 0.35 |  |
| 10.27 | pass | -0.24 | -0.24 | 0.53 |  |
| 10.28 | pass | +0.17 | +0.17 | 0.35 |  |
| 10.29 | pass | -0.22 | +0.07 | – | set B |
| 10.30 | pass | +0.29 | +0.29 | 0.49 |  |
| 10.31 | pass | +0.35 | +0.20 | 0.41 | ±0.30 |
| 10.32 | pass | -0.12 | -0.12 | 0.33 |  |
| 10.33 | pass | +0.23 | +0.23 | 0.35 |  |
| 10.34 | pass | -0.43 | -0.22 | 0.37 | ±0.30 |
| 10.35 | pass | -0.27 | -0.27 | 0.4 |  |
| 10.36 | pass | +0.21 | +0.21 | 0.39 |  |
| 10.37 | pass | +0.24 | +0.24 | 0.39 |  |
| 10.38 | pass | -0.41 | +0.06 | 0.39 | ±0.30 |
| 10.39 | pass | -0.20 | -0.20 | 0.41 |  |
| 10.40 | pass | +0.16 | +0.16 | 0.41 |  |
| 10.41 | pass | -0.13 | -0.13 | 0.36 |  |
| 10.42 | pass | -0.25 | -0.25 | 0.43 |  |

</details>

<details><summary>Chapter 11</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 11.1 | pass | -0.16 | -0.16 | 0.43 |  |
| 11.2 | pass | +0.17 | +0.17 | 0.36 |  |
| 11.3 | pass | -0.15 | -0.15 | 0.38 |  |
| 11.4 | pass | +0.08 | +0.08 | 0.46 |  |
| 11.5 | pass | +0.09 | +0.09 | 0.37 |  |
| 11.6 | pāda | +0.32 | +0.32 | 0.46 | ±0.30 |
| 11.7 | pass | +0.27 | +0.27 | 0.33 |  |
| 11.8 | pass | +0.13 | +0.13 | 0.47 |  |
| 11.9 | pass | +0.09 | +0.09 | 0.38 |  |
| 11.10 | pass | -0.21 | -0.21 | 0.34 |  |
| 11.11 | pass | -0.18 | -0.18 | 0.37 |  |
| 11.12 | pass | +0.14 | +0.14 | 0.38 |  |
| 11.13 | pass | +0.12 | +0.12 | 0.34 |  |
| 11.14 | pass | +0.17 | +0.17 | 0.39 |  |
| 11.15 | pass | -0.49 | +0.07 | 0.57 | set B |
| 11.16 | pass | +0.24 | +0.24 | 0.45 |  |
| 11.17 | pass | -0.18 | +0.06 | 0.78 | set B |
| 11.18 | pass | -0.30 | -0.23 | 0.45 | ±0.30 |
| 11.19 | pass | -0.24 | -0.24 | 0.54 |  |
| 11.20 | pass | +0.18 | +0.18 | 0.45 |  |
| 11.21 | pass | +0.21 | +0.21 | 0.4 |  |
| 11.22 | pass | -0.13 | -0.13 | 0.43 |  |
| 11.23 | manual test | +0.75 | +0.75 | 0.18 |  |
| 11.24 | pass | -0.36 | -0.25 | 0.44 | ±0.30 |
| 11.25 | pass | -0.10 | +0.06 | 0.6 | set B |
| 11.26 | pass | -0.26 | -0.26 | 0.54 |  |
| 11.27 | pass | -0.21 | -0.21 | 0.43 |  |
| 11.28 | pass | -0.27 | +0.06 | 0.56 | set B |
| 11.29 | pass | +0.05 | +0.07 | 0.69 | set B |
| 11.30 | pass | -0.51 | -0.14 | 0.45 | ±0.30 |
| 11.31 | pass | -0.14 | +0.07 | 0.93 | set B |
| 11.32 | pass | +0.40 | +0.07 | 1.0 | set B |
| 11.33 | pass | -0.42 | -0.28 | 0.42 | ±0.30 |
| 11.34 | pass | -0.44 | +0.07 | 0.95 | set B |
| 11.35 | pass | +0.22 | +0.22 | 0.19 |  |
| 11.36 | pass | -0.23 | +0.06 | 1.08 | set B |
| 11.37 | manual test | -0.66 | -0.66 | – | ±0.30 |
| 11.38 | manual test | +0.40 | +0.07 | 0.67 | set B |
| 11.39 | pass | -0.29 | +0.07 | 0.67 | set B |
| 11.40 | pass | -0.30 | +0.07 | 0.7 | set B |
| 11.41 | pass | -0.26 | -0.26 | 0.4 |  |
| 11.42 | pass | -0.30 | -0.10 | 0.53 | ±0.30 |
| 11.43 | pass | -0.36 | +0.07 | 0.95 | set B |
| 11.44 | pass | -0.46 | -0.17 | 0.49 | ±0.30 |
| 11.45 | pass | -0.14 | +0.06 | 0.82 | set B |
| 11.46 | pass | -0.30 | +0.07 | 0.86 | set B |
| 11.47 | pass | -0.39 | +0.07 | 1.08 | set B |
| 11.48 | pass | -0.30 | +0.07 | 0.79 | set B |
| 11.49 | pass | -0.42 | +0.06 | 0.67 | set B |
| 11.50 | pass | +0.37 | -0.14 | 0.17 | ±0.30 |
| 11.51 | pass | +0.22 | +0.22 | 0.38 |  |
| 11.52 | pass | -0.15 | -0.15 | 0.38 |  |
| 11.53 | pass | -0.15 | -0.15 | 0.42 |  |
| 11.54 | pass | -0.13 | -0.13 | 0.39 |  |
| 11.55 | pass | -0.40 | +0.06 | 0.69 | set B |

</details>

<details><summary>Chapter 12</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 12.1 | pass | +0.38 | +0.18 | 0.38 | ±0.30 |
| 12.2 | pass | +0.36 | +0.15 | 0.38 | ±0.30 |
| 12.3 | pass | -0.32 | -0.07 | 0.41 | ±0.30 |
| 12.4 | pass | +0.26 | +0.11 | 0.42 | ±0.30 |
| 12.5 | pass | -0.36 | -0.17 | 0.39 | ±0.30 |
| 12.6 | pass | +0.31 | +0.09 | 0.39 | ±0.30 |
| 12.7 | pāda | -0.42 | -0.42 | 0.63 | ±0.30 |
| 12.8 | pass | -0.21 | -0.21 | 0.29 |  |
| 12.9 | pass | -0.28 | -0.04 | 0.39 | ±0.30 |
| 12.10 | pass | +0.17 | +0.17 | 0.37 |  |
| 12.11 | pass | -0.28 | -0.28 | 0.43 |  |
| 12.12 | wait | +0.18 | +0.18 | 0.62 |  |
| 12.13 | pass | -0.26 | +0.20 | 0.37 | ±0.30 |
| 12.14 | pass | -0.17 | -0.17 | 0.33 |  |
| 12.15 | pass | +0.29 | +0.13 | 0.42 | ±0.30 |
| 12.16 | pass | -0.25 | -0.10 | 0.39 | ±0.30 |
| 12.17 | pass | -0.27 | +0.20 | 0.43 | ±0.30 |
| 12.18 | pass | +0.23 | -0.09 | 0.39 | ±0.30 |
| 12.19 | pass | -0.26 | -0.14 | 0.39 | ±0.30 |
| 12.20 | pass | +0.22 | +0.22 | 0.35 |  |

</details>

<details><summary>Chapter 13</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 13.0 | pass | +0.12 | +0.12 | 0.38 |  |
| 13.1 | pass | +0.13 | +0.13 | 0.41 |  |
| 13.2 | pass | -0.07 | -0.07 | 0.43 |  |
| 13.3 | pass | +0.27 | +0.27 | 0.38 |  |
| 13.4 | pass | -0.16 | -0.16 | 0.3 |  |
| 13.5 | pass | +0.17 | +0.17 | 0.3 |  |
| 13.6 | pass | -0.28 | -0.28 | 0.43 |  |
| 13.7 | pass | -0.17 | -0.17 | 0.37 |  |
| 13.8 | pass | -0.26 | -0.26 | 0.46 |  |
| 13.9 | pass | +0.20 | +0.20 | 0.39 |  |
| 13.10 | pass | +0.23 | +0.23 | 0.32 |  |
| 13.11 | pass | -0.16 | -0.16 | 0.39 |  |
| 13.12 | pass | +0.04 | +0.04 | 0.37 |  |
| 13.13 | pass | -0.17 | -0.17 | 0.4 |  |
| 13.14 | pass | -0.07 | -0.07 | 0.33 |  |
| 13.15 | pass | -0.24 | -0.24 | 0.35 |  |
| 13.16 | pass | +0.10 | +0.10 | 0.42 |  |
| 13.17 | pass | -0.16 | -0.16 | 0.34 |  |
| 13.18 | pass | +0.19 | +0.19 | 0.4 |  |
| 13.19 | pass | -0.50 | +0.07 | 0.69 | set B |
| 13.20 | pass | +0.42 | -0.14 | 0.34 | ±0.30 |
| 13.21 | pass | -0.48 | +0.18 | 0.26 | ±0.30 |
| 13.22 | pass | +0.17 | +0.17 | 0.36 |  |
| 13.23 | pass | -0.14 | -0.14 | 0.4 |  |
| 13.24 | pass | -0.05 | -0.05 | 0.43 |  |
| 13.25 | pass | +0.18 | +0.18 | 0.29 |  |
| 13.26 | pass | -0.27 | +0.07 | 0.97 | set B |
| 13.27 | pass | -0.24 | -0.24 | 0.52 |  |
| 13.28 | pass | -0.29 | +0.07 | 1.03 | set B |
| 13.29 | pass | -0.16 | -0.16 | 0.35 |  |
| 13.30 | pass | -0.16 | -0.16 | 0.51 |  |
| 13.31 | pass | +0.34 | +0.19 | 0.51 | ±0.30 |
| 13.32 | pass | -0.23 | +0.07 | 0.61 | set B |
| 13.33 | pass | -0.17 | +0.07 | 0.97 | set B |
| 13.34 | pass | -0.49 | -0.07 | 0.39 | ±0.30 |

</details>

<details><summary>Chapter 14</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 14.1 | pāda | +0.37 | +0.37 | 0.32 |  |
| 14.2 | pass | +0.29 | +0.29 | 0.31 |  |
| 14.3 | pass | -0.36 | +0.09 | 0.39 | ±0.30 |
| 14.4 | pass | +0.20 | +0.20 | 0.43 |  |
| 14.5 | pass | -0.23 | -0.23 | 0.37 |  |
| 14.6 | pass | -0.29 | -0.20 | 0.31 | ±0.30 |
| 14.7 | pass | -0.17 | -0.17 | 0.34 |  |
| 14.8 | pass | -0.38 | +0.07 | 0.72 | set B |
| 14.9 | pass | +0.10 | +0.10 | 0.33 |  |
| 14.10 | pass | -0.11 | -0.11 | 0.37 |  |
| 14.11 | pass | -0.22 | -0.22 | 0.42 |  |
| 14.12 | manual test | -0.08 | -0.08 | – |  |
| 14.13 | manual test | +0.78 | +0.78 | 0.37 |  |
| 14.14 | pass | -0.21 | -0.21 | 0.3 |  |
| 14.15 | pass | +0.09 | +0.09 | 0.39 |  |
| 14.16 | pass | -0.24 | +0.07 | 0.73 | set B |
| 14.17 | pass | +0.14 | +0.14 | 0.31 |  |
| 14.18 | pass | +0.27 | +0.27 | 0.32 |  |
| 14.19 | pass | -0.25 | -0.25 | 0.32 |  |
| 14.20 | pass | +0.43 | -0.06 | 0.45 | ±0.30 |
| 14.21 | pass | -0.21 | +0.07 | 0.62 | set B |
| 14.22 | pass | +0.17 | +0.07 | 0.65 | set B |
| 14.23 | manual test | -0.14 | +0.06 | 0.57 | set B |
| 14.24 | pass | -0.11 | -0.11 | 0.31 |  |
| 14.25 | pass | -0.14 | -0.14 | 0.37 |  |
| 14.26 | pass | -0.26 | -0.26 | 0.39 |  |
| 14.27 | pass | -0.28 | -0.28 | 0.4 |  |

</details>

<details><summary>Chapter 15</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 15.1 | pass | -0.30 | +0.17 | 0.46 | ±0.30 |
| 15.2 | pass | -0.27 | -0.27 | 0.37 |  |
| 15.3 | pass | -0.25 | -0.25 | 0.41 |  |
| 15.4 | pass | -0.16 | -0.16 | 0.35 |  |
| 15.5 | pass | +0.59 | -0.25 | 0.33 | ±0.30 |
| 15.6 | pass | +0.21 | +0.21 | 0.2 |  |
| 15.7 | pass | +0.29 | +0.29 | 0.32 |  |
| 15.8 | pāda | -0.35 | -0.35 | 0.42 |  |
| 15.9 | pass | +0.09 | +0.09 | 0.35 |  |
| 15.10 | pass | +0.19 | +0.19 | 0.33 |  |
| 15.11 | pass | +0.28 | +0.28 | 0.36 |  |
| 15.12 | pass | +0.14 | +0.14 | 0.35 |  |
| 15.13 | pass | +0.25 | +0.25 | 0.37 |  |
| 15.14 | pass | +0.09 | +0.09 | 0.35 |  |
| 15.15 | pass | -0.28 | -0.28 | 0.45 |  |
| 15.16 | pass | +0.27 | +0.27 | 0.4 |  |
| 15.17 | pass | +0.34 | +0.11 | 0.32 | ±0.30 |
| 15.18 | pass | -0.09 | -0.09 | 0.33 |  |
| 15.19 | pass | -0.27 | -0.27 | 0.39 |  |
| 15.20 | pass | -0.26 | -0.26 | 0.36 |  |

</details>

<details><summary>Chapter 16</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 16.1 | pass | +0.18 | +0.18 | 0.35 |  |
| 16.2 | pass | -0.21 | -0.21 | 0.34 |  |
| 16.3 | pass | -0.25 | -0.25 | 0.38 |  |
| 16.4 | pass | -0.27 | -0.27 | 0.35 |  |
| 16.5 | pass | -0.29 | +0.25 | 0.41 | ±0.30 |
| 16.6 | pass | +0.10 | +0.10 | 0.34 |  |
| 16.7 | pass | +0.33 | -0.08 | 0.34 | ±0.30 |
| 16.8 | pass | -0.24 | -0.24 | 0.46 |  |
| 16.9 | pass | +0.27 | +0.27 | 0.4 |  |
| 16.10 | pass | -0.30 | -0.29 | 0.38 | ±0.30 |
| 16.11 | pass | -0.14 | -0.14 | 0.34 |  |
| 16.12 | pass | +0.13 | +0.13 | 0.43 |  |
| 16.13 | pass | -0.14 | -0.14 | 0.35 |  |
| 16.14 | pass | -0.11 | -0.11 | 0.41 |  |
| 16.15 | pass | +0.18 | +0.18 | 0.46 |  |
| 16.16 | pass | +0.17 | +0.17 | 0.33 |  |
| 16.17 | pass | +0.19 | +0.19 | 0.41 |  |
| 16.18 | pass | -0.12 | -0.12 | 0.32 |  |
| 16.19 | pass | -0.22 | -0.22 | 0.53 |  |
| 16.20 | pass | +0.16 | +0.16 | 0.52 |  |
| 16.21 | pass | -0.36 | +0.07 | 0.61 | set B |
| 16.22 | pass | -0.34 | +0.07 | 0.67 | set B |
| 16.23 | manual test | -0.27 | -0.27 | 0.39 |  |
| 16.24 | pass | -0.22 | -0.22 | 0.36 |  |

</details>

<details><summary>Chapter 17</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 17.1 | pass | +0.34 | +0.05 | 0.42 | ±0.30 |
| 17.2 | pass | -0.20 | -0.20 | 0.39 |  |
| 17.3 | pass | +0.11 | +0.11 | 0.43 |  |
| 17.4 | pass | -0.38 | +0.27 | 0.36 | ±0.30 |
| 17.5 | pass | +0.17 | +0.17 | 0.31 |  |
| 17.6 | pass | -0.31 | -0.28 | 0.35 | ±0.30 |
| 17.7 | pass | +0.23 | +0.23 | 0.53 |  |
| 17.8 | pass | +0.12 | +0.12 | 0.36 |  |
| 17.9 | pass | -0.16 | -0.16 | 0.33 |  |
| 17.10 | pass | -0.19 | +0.07 | 0.57 | set B |
| 17.11 | pass | +0.15 | +0.15 | 0.35 |  |
| 17.12 | pāda | -0.31 | -0.31 | 0.43 |  |
| 17.13 | pass | +0.29 | +0.29 | 0.51 |  |
| 17.14 | pass | -0.17 | -0.17 | 0.5 |  |
| 17.15 | pass | +0.21 | +0.21 | 0.41 |  |
| 17.16 | manual test | +0.18 | +0.18 | – |  |
| 17.17 | manual test | +0.92 | +0.92 | 0.37 |  |
| 17.18 | pass | -0.17 | -0.17 | 0.41 |  |
| 17.19 | pass | -0.29 | +0.07 | 0.58 | set B |
| 17.20 | pass | -0.13 | -0.13 | 0.34 |  |
| 17.21 | pass | -0.26 | -0.26 | 0.46 |  |
| 17.22 | pass | -0.29 | +0.07 | 0.75 | set B |
| 17.23 | pass | +0.28 | +0.28 | 0.31 |  |
| 17.24 | pass | -0.44 | +0.20 | 0.44 | ±0.30 |
| 17.25 | pass | +0.24 | +0.24 | 0.33 |  |
| 17.26 | pass | -0.21 | -0.21 | 0.37 |  |
| 17.27 | pass | -0.14 | -0.14 | 0.35 |  |
| 17.28 | pass | +0.45 | -0.21 | 0.39 | ±0.30 |

</details>

<details><summary>Chapter 18</summary>

| Śloka | Result | Worst pāda v0.12.28 | Worst pāda v0.12.29 | Silence | Changed |
|---|---|---|---|---|---|
| 18.1 | pass | +0.14 | +0.14 | 0.35 |  |
| 18.2 | pass | +0.20 | +0.20 | 0.38 |  |
| 18.3 | pass | -0.11 | -0.11 | 0.31 |  |
| 18.4 | pass | +0.11 | +0.11 | 0.32 |  |
| 18.5 | pass | -0.28 | -0.28 | 0.4 |  |
| 18.6 | pass | +0.15 | +0.15 | 0.39 |  |
| 18.7 | pass | +0.17 | +0.17 | 0.31 |  |
| 18.8 | pass | -0.26 | +0.08 | 0.57 | set B |
| 18.9 | pass | +0.18 | +0.18 | 0.3 |  |
| 18.10 | pass | +0.21 | +0.21 | 0.3 |  |
| 18.11 | pass | +0.14 | +0.14 | 0.32 |  |
| 18.12 | pass | -0.27 | -0.27 | 0.36 |  |
| 18.13 | pass | -0.30 | +0.21 | 0.36 | ±0.30 |
| 18.14 | pass | +0.39 | -0.14 | 0.4 | ±0.30 |
| 18.15 | pass | -0.12 | -0.12 | 0.31 |  |
| 18.16 | pass | -0.35 | -0.17 | 0.36 | ±0.30 |
| 18.17 | pass | -0.10 | -0.10 | 0.4 |  |
| 18.18 | pass | +0.19 | +0.19 | 0.39 |  |
| 18.19 | pass | -0.17 | -0.17 | 0.38 |  |
| 18.20 | pass | -0.28 | -0.28 | 0.26 |  |
| 18.21 | pass | +0.28 | +0.28 | 0.38 |  |
| 18.22 | pass | +0.33 | -0.07 | 0.4 | ±0.30 |
| 18.23 | pass | -0.18 | -0.18 | 0.3 |  |
| 18.24 | pass | -0.17 | -0.17 | 0.28 |  |
| 18.25 | pass | -0.28 | -0.28 | 0.31 |  |
| 18.26 | pass | +0.20 | +0.20 | 0.3 |  |
| 18.27 | pass | -0.15 | -0.15 | 0.31 |  |
| 18.28 | pass | -0.13 | -0.13 | 0.31 |  |
| 18.29 | pass | -0.16 | -0.16 | 0.34 |  |
| 18.30 | pass | -0.10 | -0.10 | 0.39 |  |
| 18.31 | pass | -0.13 | -0.13 | 0.35 |  |
| 18.32 | pass | +0.29 | +0.29 | 0.41 |  |
| 18.33 | pass | +0.24 | +0.24 | 0.48 |  |
| 18.34 | pass | -0.19 | -0.19 | 0.39 |  |
| 18.35 | pass | +0.28 | +0.28 | 0.31 |  |
| 18.36 | pass | -0.07 | -0.07 | 0.24 |  |
| 18.37 | pass | -0.24 | -0.24 | 0.43 |  |
| 18.38 | pass | +0.21 | +0.07 | 0.73 | set B |
| 18.39 | pass | +0.27 | +0.27 | 0.36 |  |
| 18.40 | pass | +0.23 | +0.23 | 0.42 |  |
| 18.41 | pass | +0.23 | +0.23 | 0.44 |  |
| 18.42 | pass | -0.21 | -0.21 | 0.46 |  |
| 18.43 | pass | -0.47 | +0.07 | 0.67 | set B |
| 18.44 | pass | -0.19 | -0.19 | 0.48 |  |
| 18.45 | pass | +0.19 | +0.19 | 0.4 |  |
| 18.46 | pass | +0.26 | +0.26 | 0.44 |  |
| 18.47 | pass | -0.24 | -0.24 | 0.33 |  |
| 18.48 | pāda | +0.36 | +0.36 | 0.38 |  |
| 18.49 | manual test | +0.18 | +0.18 | 0.36 |  |
| 18.50 | pass | +0.08 | +0.08 | 0.34 |  |
| 18.51 | pass | -0.07 | -0.07 | 0.35 |  |
| 18.52 | pass | +0.24 | +0.24 | 0.38 |  |
| 18.53 | manual test | -0.32 | -0.27 | 0.41 | ±0.30 |
| 18.54 | pass | -0.27 | +0.08 | 0.61 | set B |
| 18.55 | pass | +0.27 | +0.27 | 0.41 |  |
| 18.56 | pass | -0.27 | -0.27 | 0.46 |  |
| 18.57 | pass | -0.15 | -0.15 | 0.36 |  |
| 18.58 | pass | -0.18 | -0.18 | 0.44 |  |
| 18.59 | pass | -0.17 | -0.17 | 0.46 |  |
| 18.60 | pass | -0.36 | +0.07 | 0.59 | set B |
| 18.61 | pass | +0.29 | +0.29 | 0.4 |  |
| 18.62 | pass | -0.15 | -0.15 | 0.43 |  |
| 18.63 | pass | -0.06 | -0.06 | 0.45 |  |
| 18.64 | pass | -0.24 | -0.24 | 0.35 |  |
| 18.65 | pass | -0.21 | -0.21 | 0.4 |  |
| 18.66 | manual test | -0.16 | -0.16 | 0.36 |  |
| 18.66 | manual test | -0.09 | -0.09 | 0.37 |  |
| 18.66 | manual test | +0.17 | +0.17 | 0.42 |  |
| 18.67 | pass | -0.10 | -0.10 | 0.43 |  |
| 18.68 | pass | -0.21 | -0.21 | 0.28 |  |
| 18.69 | pass | -0.27 | -0.27 | 0.46 |  |
| 18.70 | pass | +0.33 | +0.20 | 0.41 | ±0.30 |
| 18.71 | pass | -0.24 | -0.24 | 0.39 |  |
| 18.72 | pass | -0.07 | -0.07 | 0.44 |  |
| 18.73 | pass | +0.19 | +0.19 | 0.39 |  |
| 18.74 | pass | +0.25 | +0.25 | 0.41 |  |
| 18.75 | pass | -0.22 | +0.07 | 0.61 | set B |
| 18.76 | pass | -0.17 | -0.17 | 0.35 |  |
| 18.77 | pass | +0.25 | +0.25 | 0.39 |  |
| 18.78 | pass | -0.22 | -0.22 | 0.44 |  |
| 18.78 | pass | -0.12 | -0.12 | 0.33 |  |
| 18.78 | pāda | -0.39 | -0.39 | 0.45 |  |

</details>
