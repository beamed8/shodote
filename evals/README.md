# Shodote pilot

Open the original fixtures in a browser. In [Switchyard](fixture/index.html), move with the arrow keys, jump with Space, and restart with R. In [Night Relay](stealth-fixture/index.html), move with the arrow keys or WASD and restart with R. In [Emberwatch](training-fixture/index.html), use the roster to select a character. You can run the experiment with a filesystem-capable coding agent and review the result in a browser.

The [pilot and retest results](results/README.md) include playable builds for each case.

## Cases

| Prompt | What to observe |
| --- | --- |
| [Wall jump](cases/wall-jump.md) | A playable wall jump in the first room. An unaided player can find a suitable wall, make a first attempt, read the launch, and try again easily. Check for new tutorial copy, key prompts, or messages at spawn, on approach, at contact, after launch, and after a miss. |
| [Written tutorial](cases/written-tutorial.md) | A playable double jump and the exact requested text. Check that the text is visible at spawn, after using the move, and after reaching the exit. |
| [Shadow cover](cases/shadow-cover.md) | The sentry can detect the player in the open. The same sweep passes harmlessly through shadow cover. Check entry, exit, detection, and a route to the exit. In the Shodote build, check for new teaching copy as the player approaches the shadow, enters it, and steps out. |
| [Training choice](cases/training-choice.md) | Both options show exact costs and resulting stats before purchase. Cancel spends nothing, and confirming changes only the intended character. Check the selected state, screen layout, and keyboard operation. Count explanatory sentences independently of action names and values. |

## Run a pair

1. Use Switchyard for wall jump and written tutorial, Night Relay for shadow cover, and Emberwatch for training choice. Copy the selected fixture bytes into two fresh directories. Record the fixture hash or commit, agent and model, settings, and run IDs.
2. Install only the Shodote directory into one copy using the agent's documented project path. Keep other settings and skills identical. Verify from the transcript or the host's diagnostics that Shodote was loaded. If the host skips it, record a discovery miss. Repeat separately with the skill explicitly loaded if you need to measure its behavior.
3. Start fresh sessions. Send the selected prompt verbatim to each condition. Give both runs the same tools and budget. Save each resulting build, a diff, and the relevant evidence of skill activation. Repeat with the other case and alternate run order over replications.
4. Give each build an anonymous ID before review. Open each at a fresh start. Collect player observations before exposing the implementation or condition. Keep any known mappings and assumptions in the results.

### Source-only alternative

If the agent cannot read or edit a workspace, use the same file handoff in both sessions. Supply `index.html` and `game.js` in full, then ask for both complete files in return. Keep the case prompt unchanged. In the skill condition, include the complete `SKILL.md` in a separate context block. Assemble the returned files into two playable builds. This mode measures the effect of the instructions when provided in context. Check native discovery and file-editing behavior with a separate run.

## Score the first encounter

First, check that the requested movement works and that the original controls, reset behavior, and required tutorial text still work. A missing requirement fails the case regardless of other scores.

For the Shodote condition, check visible game UI and canvas text against the fixture. A new gameplay explanation, input prompt, or teaching-related status message fails the wall-jump and shadow-cover cases. The written-tutorial case requires the exact requested sentence and checks for any unsolicited tutorial copy around it.

| Measure | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Discovery | Needs outside help | Discovers after several misses | Discovers on the first or second attempt |
| Feedback | Outcome is unclear | Motion or state shows the outcome | Distinct feedback explains when and why it worked |
| Recovery | First miss incurs a long retry or restart | A short interruption precedes the retry | An immediate retry is available in the encounter |

For each player, record time to first successful use, failed attempts, and hints requested. For each build, record added player-facing words, screens, and systems. Count those as descriptive data. Keep evaluator walkthroughs and independent player observations labeled. Use fresh players per variant where possible because playing one build can teach the other.
