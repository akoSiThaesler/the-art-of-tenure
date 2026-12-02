---
aim_version: 7.0
aim_root: ./aim/
spec: https://raw.githubusercontent.com/juicejs/agentic-intent-model/refs/heads/master/specification.md
---

# Working with AIM

Read the cached [AIM v7.0 specification](aim/specs/spec.md) and the [root intent](aim/tenure/tenure.aim). The declared URL is the source for the verbatim cache. The [project README](README.md) lists the Phase 1 group assignments.

The .aim files under aim/ define project behavior. Use the README and pull request notes for coordination, open questions and handoffs. Update the owning intent when a decision changes what the game or its delivery process must do.

In Phase 1, use AIM's Architect mode to propose definitions for your group's area. Write observable requirements with stable labels. Reuse shared terms and use fully qualified AIM addresses when linking existing nodes. Children are discovered from their paths and parent declarations. The graph is derived from the source files.

When realization starts, use the relevant AIM requirements to guide implementation and add bindings to actual artifacts where useful. In Reviewer mode, start with fresh context, read the intent and evidence, and report findings. The student group names describe areas of responsibility. The AIM mode describes the work the agent is doing.

## Game design rules

These hold for every agent and every group whenever work touches what a player sees, does or meets in a round: the client, the level generator, round state, results and verification cases.

- **Read first.** Read the [gameplay intent](aim/tenure/gameplay/tenure.gameplay.aim) before you change `client/`, `shared/` or the round and result parts of `server/`, and before you write a verification case. It is the authority for rules, values and look; `design/` holds the material it points to, explained in `design/README.md`.
- **Values as written.** Health, damage, speeds, timings, rooms, enemies, weapons and sabotages are the stated rows of the gameplay Records. Use them verbatim. A value that is missing is a question for Game Design in your handoff, never a placeholder you invent.
- **No unstated gameplay.** Build only behaviour an intent states. A rule you need that no intent states is proposed as a labelled requirement in the owning intent, not added to code on its own.
- **Rooms.** Rooms come from `design/rooms/rooms.json` in the order of Record RoomPlan. After any change to a map run `node design/rooms/check.js`; after any change to generated levels bump `GENERATOR_VERSION` in `shared/levelGenerator.js`.
- **Look.** Every screen follows `Style: ServerRoom`, `View: GameScreen` and the requirements LOOK, ISO-VIEW, FLAT-VIEW, VIEW-SWITCH, WALL-CUTAWAY, ROOM-NAMES, HUD, SOUND-TOGGLE, CONTROLS-LEGEND and THREAT-RED. There are two views on one switch: the isometric view, the default (`client/src/isoRenderer.js`), and the flat 2D view; both draw the same round. The mockups in `design/mockups/` show the target screen; their numbers are illustrative. Where all of these leave a detail open, match the reference photo `docs/look/server-room-practice-range.jpg` (Knowledge LookReference) for colours, page layout and the flat view, and record your choice.
- **Reviewing.** In Reviewer mode, check a change against these requirements by label and report any behaviour no intent states as drift.
