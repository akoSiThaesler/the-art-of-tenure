# Game Design handoff: rotation 2 → rotation 3

From the rotation 2 Game Design team to the next one. State of `main` at `c695bd5` (2 December 2026, after PR #5, #6 and #7).

This handoff is meant to be worked from, not only read. Most open items come with a **ready-to-paste proposal** and the reason behind it, so your first pull request can be a set of decisions rather than a set of questions. Accept a proposal, change it, or reject it; the choice is yours.

Contents:

- [The game in one page](#the-game-in-one-page)
- [Your first hour](#your-first-hour)
- [Decisions and why](#decisions-and-why)
- [The numbers on paper](#the-numbers-on-paper)
- [Proposals ready to paste](#proposals-ready-to-paste)
- [Who needs what from you](#who-needs-what-from-you)
- [Traps we fell into](#traps-we-fell-into)
- [How to check your work](#how-to-check-your-work)

## The game in one page

A satirical shooter for one player. A faculty member and three colleagues fight through five university rooms to switch off the AI Server that is replacing them. One colleague is secretly working for the Server. The player has to keep shooting machines while working out whom to trust, against a ten-minute "tenure committee" clock.

| Isometric view (default) | Flat 2D view |
| --- | --- |
| ![Lecture hall, isometric](mockups/fight.png) | ![Lecture hall, flat](mockups/fight-flat.png) |
| ![Library during a tell, isometric](mockups/tell.png) | ![Library during a tell, flat](mockups/tell-flat.png) |

A round, step by step, with the rule that decides each step:

| Moment | What the player sees and does | Rules |
| --- | --- | --- |
| Start | Faculty kitchen, three colleagues, the red pen. No sabotage yet. | FIRST-PLAYABLE, ROOM-ORDER, WEAPON-CHOICE |
| Fight | Move with WASD, aim with the mouse, fire with a click. Shots stop at walls and cover; they pass through colleagues. | MOVE-AIM-FIRE, TARGETS, HIT-RULE |
| Room cleared | The exit opens and the player gets 15 health back. | ROOM-LOCK |
| First doubt (room 2, from 20 s) | A colleague glitches and the weapon jams. A second colleague glitches at the same moment, so one tell proves nothing. | IMPOSTOR-SABOTAGE, FALSE-TELL, SABOTAGE-PACE |
| Repair | Q and E stop working until the jam is repaired: timing minigame, mashing, or waiting. | JAM-NO-SWAP, JAM-REPAIR, REPAIR-TRADEOFF |
| Accuse | After the first tell, holding Shift makes colleagues hittable. Destroying the Impostor ends the sabotage; destroying a genuine colleague costs 40 health and 60 seconds. | ACCUSE-UNLOCK, IMPOSTOR-EXPOSE |
| Finale | Server room: the Server fires rings and calls two drones at half health. The exit to it stays shut until the Impostor has sabotaged twice. | SERVER-LAST, FRIENDLY-RISK |
| End | Win when the Server falls; lose at zero health or at the time limit. The outcome screen shows the reason, the time, the rooms and who the Impostor was. | ROUND-OUTCOME, ROUND-TIME |

Rooms and what can happen in each, derived from Records RoomPlan, Enemy and Sabotage:

| Room | Name | Design idea | Threat budget | Enemies allowed | Sabotages possible |
| --- | --- | --- | --- | --- | --- |
| 1 | Faculty kitchen | Learn to move, aim and fire | 4 | grunt | none |
| 2 | Lecture hall | Seat rows as cover; first doubt | 7 | grunt, drone | weapon-jam, exit-lock |
| 3 | Library | Shelves hide colleagues; back-shot arrives | 10 | grunt, drone, slide-bot | weapon-jam, exit-lock, back-shot |
| 4 | Dean's office | Hardest open fight; last chance to accuse | 13 | grunt, drone, slide-bot | weapon-jam, exit-lock, back-shot |
| 5 | Server room | Arena; racks shield against rings | 0 (two drones from the Server) | drone | weapon-jam, back-shot (the room has no exit to lock) |

Weapon chests stand in rooms 2 and 3.

## Your first hour

1. `git fetch --all --prune` and `gh pr list`. Read every open pull request that touches `aim/` or `client/` (`git diff origin/main...<ref> -- aim/`). Right now that is **Development's PR #8** (see [proposal P11](#p11-the-light-model-of-pr-8)).
2. Read [`AGENTS.md`](../AGENTS.md), the root intent [`tenure`](../aim/tenure/tenure.aim) (shared terms, architecture, Style ServerRoom) and your intent [`tenure.gameplay`](../aim/tenure/gameplay/tenure.gameplay.aim).
3. Run the checks in [How to check your work](#how-to-check-your-work) so you know the starting point is green.
4. Go through [the proposals](#proposals-ready-to-paste) as a team and mark each one accepted, changed or rejected. Put the accepted ones into one pull request; that clears most of the Architect's and Quality Control's open items in a single step.
5. Ask the human you work with before you push or open the pull request (AGENTS.md rule 9).

## Decisions and why

What rotation 2 decided, the reason, and what was set aside. Change a decision if you have a better reason; the reasons are here so you can judge.

| Decision | Why | Set aside |
| --- | --- | --- |
| One player with computer-controlled colleagues and enemies (FIRST-PLAYABLE) | The root intent, the scaffold and every other role already assumed it, and online play needs a real-time server the first version does not have. | The 4–10 player online game in `Anforderungen`; it stays the idea pool for `tenure.online`. |
| One Impostor hidden among three colleagues, with false tells (FALSE-TELL) | Without false tells the first glitch names the Impostor and there is nothing to work out. With them, the player has to compare at least two sabotages. | A single-use "peer review" scanner: it would have cancelled the false tells. |
| Colleagues are hittable only while Shift is held, and only after the first tell (TARGETS, ACCUSE-UNLOCK) | In a busy fight, stray shots would otherwise "accuse" people by accident, and an accusation before any clue is a coin flip. | Free friendly fire, as in the first draft. |
| Five rooms in a fixed order with hand-made map variants (ROOM-ORDER, ROOM-MAPS) | Each room teaches one thing (move, doubt, sight lines, open fight, finale). The variants and the random Impostor keep rounds fresh. | An earlier draft with seven generated rooms and waves: more content, but no room had a job. |
| A ten-minute clock, with 60 seconds added per wrong accusation (ROUND-TIME) | It keeps pressure on the deduction and fits the satire. | A score next to the time; the leaderboard ranks by time. |
| No switching or picking up while jammed (JAM-NO-SWAP) | With two weapons, a jam would otherwise cost one key press. | Jamming both weapons at once. |
| Two views on one switch: isometric (default) and flat 2D (ISO-VIEW, FLAT-VIEW, VIEW-SWITCH) | The isometric view already existed; the groups also asked for a flat view. Both draw the same simulation, so the rules do not care. | A flat view only. |
| One look for every screen (Style ServerRoom, now in the root) | Warm people and cold machines tell friend from threat at a glance, and red only means danger. | Blue for players and red for AI (the scaffold's placeholder colours). |

## The numbers on paper

Paper arithmetic from the Records, not a playtest. Use it to see where tuning will bite first.

| Figure | Value | From |
| --- | --- | --- |
| Damage per second: red pen / chalk shotgun (all 6 pellets hit) / citation gun | 40 / 57.6 / 50 | Record Weapon |
| Damage per second of all three colleagues together | 24 | Tuning allyDamage 4 × allyShotsPerSecond 2 × 3 |
| Shots of the red pen to stop a grunt / drone / slide-bot | 2 / 3 / 10 | Record Enemy health |
| Total enemy health in room 4 (budget 13) | about 200 to 320 | depends on the mix the Seed draws |
| Time to destroy the Server with red pen and three colleagues, all hitting | about 23 s | serverMaxHealth 1500 ÷ 64 |
| Earliest moment the second sabotage can start | about 33 s | firstSabotageSecond 20, a 1 s tell, a weapon-jam repaired in about 2.4 s, then the 10 s gap |
| Health lost to two wrong accusations | 80 of 100 | wrongAccusationDamage 40 |

What it suggests:
- **Rooms will be short.** With 64 damage per second, room 4 is about 3 to 5 seconds of firing. Our guess is 3 to 5 minutes per round, in which case the ten-minute limit will rarely decide one. The 60-second penalty and the FRIENDLY-RISK exit hold will matter more. Playtest before changing values.
- **A second wrong accusation is nearly fatal.** That may be intended, but decide it on purpose.

## Proposals ready to paste

Each proposal names the problem, gives text you can paste into `tenure.gameplay`, and says why. Set the source trailer to your team and date when you accept one.

### P1. FRIENDLY-RISK after the Impostor is gone

Architect: what happens once the Impostor is destroyed or the round ends early? Replace the second sentence of FRIENDLY-RISK with:

> While the Impostor is alive and has started fewer, the exit to the final room stays closed and it sabotages as soon as the pace rules allow. Once the Impostor is destroyed, the exit opens as ROOM-LOCK states.

Why: the rule exists to give the player clues. Once the Impostor is gone, there is nothing left to clue.

### P2. FALSE-TELL with no genuine colleague left

Append to FALSE-TELL:

> If no genuine Ally is left, a tell shows on the Impostor alone and no false tells happen.

Why: the last colleague standing is the Impostor, so faking doubt would only be noise.

### P3. WEAPON-JAM names a sabotage the first version does not have

Replace the first sentence of WEAPON-JAM with:

> The Impostor can jam the weapon of the player (Sabotage row weapon-jam) and, in a version whose Sabotage rows allow it, the weapon of an Ally (row ally-jam).

Why: the rule then stays true for the first playable version and for later ones.

### P4. What counts as a Hit on the props

HIT-RULE says a Hit reduces health, while the coffee machine has none. Replace the sentence "The coffee machine counts shots and has no health." with:

> The coffee machine has no health: a shot that touches it is a Hit on it and changes nothing in the round (KITCHEN-PROPS).

Why: TARGETS, HIT-RULE and KITCHEN-PROPS then use one meaning of "Hit".

### P5. Two losses in the same step

Append to ROUND-OUTCOME:

> If the health of the player reaches zero in the same simulation step as the time limit, the reason shown is the health loss.

Why: SHARED-RULES runs the round in fixed steps, so a tie can really happen. The player's own action is the more useful explanation.

### P6. Start and outcome screens

View GameScreen covers only the play screen. Add these two facets (the Leaderboard already has its View in `tenure.results`):

```markdown
## View: StartScreen

### Summary

Where a round begins.

### Display

- The mark, the game title and a one-line premise
- The Alias of the player and the start action
- The view switch and the sound button
- The running version identifier in the footer (VERSION-PLACE)

### Layout

- The title block is centred above the start action; the footer runs along the bottom.

## View: OutcomeScreen

### Summary

What a finished round shows, over the dimmed play field.

### Display

- The outcome and its reason, the round time, the rooms cleared and which Ally was the Impostor (ROUND-OUTCOME)
- The actions to submit the Result and to play again
- The running version identifier (VERSION-PLACE)

### Layout

- One panel in the middle of the play field; the controls legend shows the keys for its actions.
```

Why: Development and Quality Control can then build and check these screens against something. The `outcome.png` mockups already show the second one.

### P7. ISO-VIEW when zoom-to-fit and whole pixels disagree

The larger rooms need a scale below 1 to fit, which whole-pixel scaling cannot give. Replace the last two sentences of ISO-VIEW with:

> The camera keeps the player in view and scales the room down where needed so that it fits in the play field. At a scale of 1 or more, pixel art is drawn at whole-pixel steps; below 1, it is sampled without smoothing.

Why: fitting the room matters more for play than whole pixels at a small scale. Unsmoothed sampling keeps the pixel look. Apply the same sentence to FLAT-VIEW if a room ever outgrows the field there.

### P8. SERVER-LAST "always visible"

Replace "Its health is always visible." with:

> Its health is visible whenever the player is in the final room.

### P9. Time tolerance (Quality Control)

Add to `tenure.gameplay`:

> **TIME-EXACT** — Every time stated in this intent holds within the tolerance of TIME-TOLERANCE in `tenure.verification`.

Why: Quality Control asked Game Design to accept its tolerance or state another. Accepting it keeps one definition.

### P10. The ally-jam delay is stated twice (Quality Control)

Delete the Tuning row `allyJamRepairSeconds`, and in JAM-REPAIR replace "after the ally-jam repair time in Record Tuning" with:

> after the effect time of Sabotage row ally-jam

Why: one value in one place. Sabotage already holds `effectSeconds: 10`.

### P11. The light model of PR #8

Development's PR #8 draws a dark 2D top-down view with a flashlight cone, wall lamps and wandering bots. None of that is in an intent yet. Review it before it merges:

- Is it FLAT-VIEW, and does it keep VIEW-SWITCH and the isometric default?
- If levels are always dark, the `blackout` sabotage (dark except 3 tiles) loses its surprise. Either keep rooms lit and drop the flashlight, or state the light model and change `blackout` to put out the lamps.
- "Wandering bots": ALLIES says colleagues follow the player.

Proposal, if you keep the light model:

> **ROOM-LIGHT** (should) — Rooms are lit by their lamps and the player carries a flashlight cone. The blackout sabotage switches off the lamps of the current room for its effect time.

Write your findings as a review on PR #8 and agree with Development before either side changes its work (AGENTS.md rule 5).

### P12. Two design questions rotation 2 left open

- **Enemy shots and colleagues.** Proposal: append to ALLIES "Enemy shots pass through Allies." Why: ALLIES already says enemies attack only the player, and colleagues then lose health only to the player, which keeps every accusation readable.
- **The back-shot aim line.** The red aim line comes from the Impostor alone, so it gives the Impostor away even during a false tell. Proposal: in the back-shot row, replace "A red aim line from the Impostor to the player is visible during the tell." with "During the tell a red aim line runs to the player from both glitching Allies; only the Impostor fires." Why: the shot stays readable and the deduction survives.

## Who needs what from you

| Role | Needs from Game Design | Status |
| --- | --- | --- |
| Development | Values as Record rows; a decision on the light model of PR #8; final sprites (the mockups use placeholder shapes) | Rows done; light model and sprites open |
| Quality Control | Answers for P1–P10 so its cases can compare against stated rules; a re-run of gates `one-game`, `stated-values` and `rules-consistent` | Ask QC once P1–P10 are merged |
| Architect | P1–P8 answer its list; the online question: does a player see that an Actor has a human Controller (`tenure.online`)? | Online question open |
| Deployment | Where the version is shown (VERSION-PLACE, P6) | Answered by P6 |

## Traps we fell into

- **Two "must" rules that collide.** The AIM spec does not let one win. Write the exception into one of them, or make one a `(should)`. JAM-NO-SWAP against WEAPON-CHOICE was one; P1 and P5 are the same kind.
- **A value in two places.** It drifts. P10 is the open case. Put a number in a Record row once and refer to it everywhere else.
- **A rule only in prose or code.** If it is not a labelled requirement in an intent, AGENTS.md calls it drift and a Reviewer reports it. Write the requirement first.
- **Changing another role's intent to make yours fit.** Do not; record it as a question for that role (AGENTS.md rule 5). The Architect owns the root, Development owns `tenure.results`.
- **Stale references after a change.** When a label, Record or file moves, search the README, both handoffs and `design/README.md` for the old name (AGENTS.md rule 4).
- **Room maps without the check.** One missing wall tile makes a room unwinnable. Run `check.js` after every map change.

## How to check your work

```sh
git fetch --all --prune && gh pr list       # what changed since you last looked
npm test                                    # unit tests: all pass
node design/rooms/check.js                  # room maps: "10 room maps ok"
uv run --with playwright python design/mockups/render.py . design/mockups   # after a look change: re-render the 8 mockups
```

Also check by hand: every Record row matches its schema, every requirement label is unique, and every address in a `from [...]` or `[reads](aim:...)` exists.

## Open questions

| Question | For |
| --- | --- |
| Is the light model of PR #8 (dark levels, flashlight, lamps) part of the game? (P11) | Game Design with Development |
| Should a second wrong accusation be nearly fatal (80 of 100 health)? | Game Design, after a playtest |
| Is ten minutes the right limit if rounds take 3 to 5 minutes on paper? | Game Design, after a playtest |
| In an online round, does a player see that an Actor has a human Controller? | Game Design with Architect |
| Final sprites for faculty, colleagues, enemies and the Server | Game Design with Development |
