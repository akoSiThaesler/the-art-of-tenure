# The Art of Tenure

## Running the scaffold

Technical scaffold by **Group 4 · Development**. Level layout, spawns and cover are placeholders until Game Design defines them; the stack and data storage are a proposal for the Architect group.

Requires Node.js 22.5 or newer (uses the built-in `node:sqlite`, no native build step).

```sh
npm install
npm start          # http://localhost:3000  (PORT and DB_PATH can be set as env vars)
npm run dev        # same, restarts on file changes
npm test
npm run level -- demo both levels   # seed, json|xml|both, output dir
```

| Path | Content |
| --- | --- |
| `shared/` | Code used by browser, server and CLI: seeded RNG, level generator, JSON/XML export, player name rules |
| `server/` | Express API and SQLite database (`players`, `levels`) |
| `client/` | Browser client: name input, seed input, isometric canvas view |
| `scripts/generate-level.js` | Writes a level for a seed as JSON and/or XML |
| `test/` | `node:test` tests for the generator and the API |

API: `POST /api/players {name}`, `GET /api/players/:id`, `POST /api/levels {seed?}`, `GET /api/levels`, `GET /api/levels/:seed?format=json|xml[&download=1]`, `GET /api/health`.

The same seed always gives the same level for a given `generatorVersion`. Bump `GENERATOR_VERSION` in `shared/levelGenerator.js` whenever a change alters the output for existing seeds. Gameplay is not implemented yet: the client only shows the level with human (blue) and AI (red) spawn markers.

## Phase 1 definitions

Start with the [root intent](aim/tenure/tenure.aim). The game premise is a satirical top-down browser shooter, inspired by Soul Knight: a faculty member fights through the university to destroy the AI server that replaces them, while one of their colleagues is a hidden AI impostor. The model starts in draft so the groups can define the rules and how the game will be built, checked and delivered.

| Group | Starting intent | First definition task |
| --- | --- | --- |
| 5 · Game Design | [Gameplay](aim/tenure/gameplay/tenure.gameplay.aim) | Describe a round from the player's point of view. What can the player aim at, what strategic decision do they make, and when does the round end? Agree on what counts as a hit. |
| 1 · Architect | [The Art of Tenure](aim/tenure/tenure.aim) | Agree on the first playable scope with Game Design. Define the shared terms and settle where round state and results are owned. Keep shared requirements in the root. |
| 4 · Development | [Round results](aim/tenure/results/tenure.results.aim) | Propose the result contract with Game Design and Architect. What is captured at the end of a round, what can be stored, and how should a result appear on the leaderboard? |
| 7 · Quality Control | [Release verification](aim/tenure/verification/tenure.verification.aim) | Pick an end-to-end success case and a failure case. State the expected observations and which AIM requirements the cases cover. Agree on the evidence Deployment will receive. |
| 3 · Deployment | [Release delivery](aim/tenure/release/tenure.release.aim) | Define how a checked version is identified and handed over. What must be visible at the shared browser URL, and how would the team confirm which version is running? |

The initial handoff order is **Game Design, Architect, Development, Quality Control, Deployment**. Start in parallel and use that order to share decisions and interfaces as they become clear.

Use AI to draft definitions in your starting intent. Review each proposed commitment as a group and label it so the next group can reference it. Leave open questions in the handoff and point to the group that can resolve them. Finish Phase 1 with a short handoff containing the changed AIM addresses, an example of the expected outcome and any open decision the next group needs.

## Quality gates and open work for rotation 3

Quality Control reviewed `main` at `66afce094275`: the verdict is **Failed** (expected for the scaffold). The gates are in [`tenure.verification`](aim/tenure/verification/tenure.verification.aim) (Record `QualityGate`). The to-do list per role (Game Design, Architect, Development, Deployment, Quality Control) is in [`verification/HANDOFF.md`](verification/HANDOFF.md).

## Open questions (Game Design to Architect and Development)

- The Impostor is modelled as a hidden Ally who sabotages and can be exposed by shooting. The AIM files did not describe it before, so Game Design should confirm or change this reading (`tenure.gameplay` IMPOSTOR-*).
- Number of rooms per round, weapon list, enemy types and the exact health values are not fixed.
- Does the Impostor change the final fight, or only the way there?
- Should the leaderboard use a score as well as the round time (`tenure.results` RESULT-RANK)?
- Sabotage and repair values are proposed in the gameplay Records Sabotage, RepairWay and Tuning. Game Design should playtest them. They are not yet balanced against weapon damage, which is not defined.
