# Game Design handoff: rotation 2 → rotation 3

From the Game Design role of rotation 2 to the next Game Design team. State of `main` at `c695bd5` (2 December 2026, after PR #5, #6 and #7).

## Start here

Read in this order, about 30 minutes:

1. [`AGENTS.md`](../AGENTS.md): how every role works, the "Game design rules" and the "Working across roles and branches" rules (fetch first, branch from `origin/main`, never resolve a conflict silently, ask the human before a push or a pull request).
2. The root intent [`tenure`](../aim/tenure/tenure.aim): shared terms, the architecture decisions (round in the browser, deterministic simulation, Seed, test mode) and Style ServerRoom.
3. The [gameplay intent](../aim/tenure/gameplay/tenure.gameplay.aim): your intent. Every rule and number of a round is here.
4. [`design/README.md`](README.md): the room maps, `check.js` and the mockups.
5. The Game Design items in [`verification/HANDOFF.md`](../verification/HANDOFF.md) (Quality Control) and in the README section "Architect handoff (rotation 3)".

## What is decided

| Decision | Where it is written |
| --- | --- |
| The first playable version is for one player; Allies and enemies are computer-controlled. Online play is a later version. `Anforderungen` is the idea pool for it. | `tenure.gameplay` FIRST-PLAYABLE, `tenure` summary, `tenure.online` |
| A round: five rooms in a fixed order (faculty kitchen, lecture hall, library, dean's office, server room), each with two map variants. It ends with the Server destroyed (win), health at zero or the 10-minute time limit (loss). | ROUND-OUTCOME, ROUND-TIME, ROOM-ORDER, ROOM-MAPS, Record RoomPlan, `design/rooms/rooms.json` |
| Deduction: one hidden Impostor among three Allies. During each real tell a genuine Ally glitches too (FALSE-TELL). Allies can be hit only while Shift is held, and only after the first tell. Destroying a genuine Ally costs health and time. | IMPOSTOR-*, FALSE-TELL, TARGETS, ACCUSE-UNLOCK, IMPOSTOR-EXPOSE |
| Sabotages in the first playable version: weapon-jam, exit-lock and back-shot (`firstPlayable: true`). | Record Sabotage |
| Weapons, enemies and all tuning values are stated rows. Speed is in tiles per second. | Records Weapon, Enemy, Tuning |
| While the held weapon is jammed, Q and E do nothing, so the jam must be repaired. | JAM-NO-SWAP, WEAPON-CHOICE |
| Two views on one switch: isometric 2.5D (default, 64 × 32 diamonds) and flat 2D (32 × 32 squares, back wall face-on). Both draw the same round. | ISO-VIEW, FLAT-VIEW, VIEW-SWITCH, WALL-CUTAWAY; `client/src/isoRenderer.js`, `client/src/flatRenderer.js` |
| Look: dark pixel art, warm faculty, cyan machines, amber signals, red only for threats; heavy condensed title, pixel monospace labels, key caps. | Style ServerRoom (root intent), View GameScreen, LOOK, THREAT-RED, HUD, CONTROLS-LEGEND; reference photo `docs/look/` |

Example of the expected outcome: seed `demo`, room 2 (lecture hall). The player fights Chatbots and drones next to three Allies. In room 3 the held weapon jams and two colleagues glitch at once. The player repairs with the minigame, watches the next tell, holds Shift and destroys the colleague who glitched both times: the Impostor. The Server falls at 6:40 and the outcome screen shows the win, the reason, the time, 5 of 5 rooms and the Impostor. The mockups `design/mockups/tell.png` and `outcome.png` (and their `-flat` versions) show these screens.

## Your work, in order

1. **Fix the rule gaps the Architect found** (README, "Architect handoff (rotation 3)"):
   - FRIENDLY-RISK once the Impostor is destroyed or the round is lost early.
   - FALSE-TELL when no genuine Ally is left.
   - WEAPON-JAM still names `ally-jam`, which is not in the first playable version.
   - HIT-RULE and the props that react to Hits (KITCHEN-PROPS, the coffee machine) must say the same thing about what counts as a Hit.
   - The loss reason when a wrong accusation brings health to zero just as the time limit is reached.
   - View GameScreen covers only the play screen; the start, outcome and leaderboard screens need their own Layout.
   - ISO-VIEW: the scale rule when zoom-to-fit and whole-pixel scaling disagree.
   - SERVER-LAST: "always visible" means in the final room.
   - Done when the Architect's list has an answer for each item, written in `tenure.gameplay`.
2. **Close Quality Control's open Game Design items** (`verification/HANDOFF.md`, "To-do per role", Game Design):
   - State a time tolerance in `tenure.gameplay` (QC proposes ±0.25 s or ±10 %, TIME-TOLERANCE).
   - The `ally-jam` delay is stated twice (Sabotage `effectSeconds: 10` and Tuning `allyJamRepairSeconds: 10`); keep it in one place.
   - Ask QC to re-run gates `one-game`, `stated-values` and `rules-consistent` against today's intent. All three were Failed on the old `main`; the first-playable work answers them (Anforderungen is marked as the idea pool, Records hold the values, FRIENDLY-RISK keeps the exit closed instead of colliding with SABOTAGE-PACE).
3. **Answer the two design questions rotation 2 left open:**
   - Can enemy shots hit Allies? ALLIES says enemies attack only the player; HIT-RULE only says shots never damage their own side.
   - The back-shot's red aim line comes from the Impostor alone, so it gives the Impostor away even during a false tell. Either draw it from both glitching colleagues or drop it.
4. **Check Development's open PR #8** ("player, retro pixel look, lamps and wandering bots") against your intent before it merges:
   - It draws its own dark 2D top-down view with a flashlight cone and wall lamps. Is that FLAT-VIEW, and does it keep VIEW-SWITCH and the isometric default?
   - A level that is always dark takes the surprise out of the `blackout` sabotage (dark except a circle of 3 tiles). Decide whether the light model is part of the game; if it is, state it as a requirement and adjust `blackout`.
   - "Wandering bots": ALLIES says Allies follow the player.
   - Write findings as a review on the pull request; change your own intent where the game should follow Development's idea.
5. **Playtest and tune** once a round can be played: log seed, outcome, round time and how the Impostor ended for each test round, then adjust the Records. All values are starting values.
6. Small: set `owner:` of `tenure.gameplay` to the role name. Done in this handoff's pull request.

## How to check your work

```sh
npm test                                   # all unit tests
node design/rooms/check.js                 # after any room-map change: "10 room maps ok"
uv run --with playwright python design/mockups/render.py . design/mockups   # after a look change: re-render the 8 mockups
```

Every Record row must match its schema and every requirement label must be unique. A new value goes into a Record row, never only into prose or code.

## Open questions

| Question | For |
| --- | --- |
| Is the light model of PR #8 (dark levels, flashlight, lamps) part of the game? | Game Design with Development |
| Can enemy shots hit Allies? | Game Design |
| Draw the back-shot aim line from both glitching colleagues, or drop it? | Game Design |
| Time tolerance for stated times | Game Design with Quality Control |
| In an online round, does a player see that an Actor has a human Controller (`tenure.online`)? | Game Design with Architect |
| Final sprites: the mockups use placeholder pixel shapes | Game Design with Development |
