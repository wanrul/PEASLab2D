# Provided-route revision — approved plan and verification record

Source: user-approved seven-part revision plan in the conversation, 24 November 2026.

## Scope

Preserve three cumulative tasks and the existing seven-step workflow. Supply the underlying route, keep learner safety/charging/cleaning decisions editable, explain responsibilities and simulated capabilities, make performance goals affect actual route termination, diagnose stopping, and provide a short tutorial/demo. Keep normal and temporary answer-filled entries separate. Local changes only.

## Implementation

- [x] System coverage route and collision-safe selected-destination travel, invoked only by authored actions.
- [x] Explicit navigation sensor and actuator prerequisites.
- [x] Four starter behavior shells, no long route procedure in the answer preview.
- [x] System/learner explanation and short block tutorial in Logic.
- [x] Task 1 full patrol in both modes; Task 2 onward 100% / 60% coverage, preserving mandatory spills and sorting.
- [x] Human-readable runtime status and factual criterion feedback.
- [x] Chinese presentation strings for new guidance.
- [x] Written tutorial; record demo after browser verification.

## Verification record

Baseline: 267 Node tests passed before edits.
New route tests: observed RED before implementation; eight initial cases passed after implementation.
New editor/compiler/feedback/localization tests: observed RED, then passed.
Full Node suite after initial UI/engine changes: 278 passed.
Actual browser: Task 1 full patrol 100%, 0 blocked moves, safety/charging achieved.
Actual browser: Task 2 Quick 81.7% floor, all spills and common behaviors; Thorough 100%; Quick ended earlier with identical rules.
Actual browser: Task 3 Thorough 100% floor, 11/11 dirt, 3/3 spills, 3/3 objects sorted, no unsafe encounters, 0 blocked moves.

## Implementation decisions

- Preserve the existing full-coverage apartment route as system data; use static-geometry pathfinding to reconnect it after charging or displacement. Do not add a new AI service or call preset routing AI optimization.
- Quick completion retains mandatory spill/sorting responsibilities, so actual area may exceed 60%.
- Keep advanced low-level blocks for compatibility; put provided-route actions first.
- Visual model replacement remains collaborator work; no supplied Andy model was available in this task.
- Work in a temporary checkout while testing, then copy only verified changes into the current local checkout. Do not commit, push or deploy.

## Review focus

Safety priority prevents route motion; missing hardware does not auto-install; docking and delivery never auto-actuate; Task 1 cannot finish at 60%; route resumption after displacement/charging must not cross walls.

## Final review fixes and results

A separate read-only reviewer found early destination completion, destination clearing, stale motion status, mop-only dry-floor coverage, and inconsistent historical run thresholds/metrics. Each was reproduced in a regression test before fixing; all focused tests then passed.

- Travel now remains pending until arrival, so sequential release cannot happen early.
- Destination selections are preserved; actual motion target controls docking evidence.
- Status uses current-cycle actions and identifies zero speed.
- Dry floor requires suction; mopping contributes only while handling an actual spill. No extra dirt-removal percentage requirement was added.
- Run snapshots retain effective Quick/Thorough criteria and patrol percentage.
- Bilingual checks also protect literal user purpose text. Old browser assertions were updated for the current navigation-only Task 1 and direct editor header.

Final unit suite: 286/286 passed. Full browser integration: all three tasks passed; Quick81.7% versus Thorough100%, 0 blocked moves. Localization browser: all three stages, live run, drafts, selections, POV, persistence and blocked storage passed. Demo:30seconds, developer reference example, compressed run.
