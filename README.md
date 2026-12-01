# The Art of Tenure

## Phase 1 definitions

Start with the [root intent](aim/tenure/tenure.aim). The game premise is a satirical browser game about a faculty facing AI-driven job replacement. The model starts in draft so the groups can define the rules and how the game will be built, checked and delivered.

| Group | Starting intent | First definition task |
| --- | --- | --- |
| 5 · Game Design | [Gameplay](aim/tenure/gameplay/tenure.gameplay.aim) | Describe a round from the player's point of view. What can the player aim at, what strategic decision do they make, and when does the round end? Agree on what counts as a hit. |
| 1 · Architect | [The Art of Tenure](aim/tenure/tenure.aim) | Agree on the first playable scope with Game Design. Define the shared terms and settle where round state and results are owned. Keep shared requirements in the root. |
| 4 · Development | [Round results](aim/tenure/results/tenure.results.aim) | Propose the result contract with Game Design and Architect. What is captured at the end of a round, what can be stored, and how should a result appear on the leaderboard? |
| 7 · Quality Control | [Release verification](aim/tenure/verification/tenure.verification.aim) | Pick an end-to-end success case and a failure case. State the expected observations and which AIM requirements the cases cover. Agree on the evidence Deployment will receive. |
| 3 · Deployment | [Release delivery](aim/tenure/release/tenure.release.aim) | Define how a checked version is identified and handed over. What must be visible at the shared browser URL, and how would the team confirm which version is running? |

The initial handoff order is **Game Design, Architect, Development, Quality Control, Deployment**. Start in parallel and use that order to share decisions and interfaces as they become clear.

Use AI to draft definitions in your starting intent. Review each proposed commitment as a group and label it so the next group can reference it. Leave open questions in the handoff and point to the group that can resolve them. Finish Phase 1 with a short handoff containing the changed AIM addresses, an example of the expected outcome and any open decision the next group needs.
