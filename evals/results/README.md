# Pilot results

## Training choice in Emberwatch

We supplied the same [roster fixture](../training-fixture/index.html) and [training prompt](../cases/training-choice.md) to two fresh Codex CLI sessions with GPT-6.2 Sol at medium reasoning. Shodote’s instructions were supplied inline for one run.

| [Without Shodote](training-choice-off/index.html) | [With Shodote](training-choice-shodote/index.html) |
| --- | --- |
| A dialog shows both options simultaneously. Each option repeats all four stat rows. Two sentences describe the price and how to read the arrows. | Selecting an option previews its signed changes in the character’s existing stat rows. The price and the Confirm and Cancel controls stay next to the choices. |

Browser checks covered both preview calculations, cancellation, applying Field Drill to Mira without changing Orrin, and opening the preview with Enter. The same checks at 390 px and 1024 px found no horizontal overflow. The screenshots show equivalent decision states. Actual player comprehension and time to choose remain unmeasured.

After generation, both builds received the same [camp presentation and original art](emberwatch-art/README.md). The shared treatment keeps the separate dialog and in-place preview directly comparable. Character selection, stat changes, and training costs follow the original runs.

## Shadow cover in Night Relay

We used the same [top-down stealth fixture](../stealth-fixture/index.html) and [prompt](../cases/shadow-cover.md) in two fresh Codex CLI sessions with GPT-6.2 Sol at medium reasoning. Shodote’s instructions were supplied inline for one run.

| [Without Shodote](shadow-cover-off/index.html) | [With Shodote](shadow-cover-shodote/index.html) |
| --- | --- |
| Two bordered patches are labeled “SHADOW”. A permanent sentence explains hiding, and “Hidden in shadow.” appears in cover. | A single cabinet casts a shadow into the corridor. The player’s silhouette lowers in cover, and small brackets signal exposure outside it. No instructional text was added. |

We walked right to the same spot in both builds and replayed the same sentry sweep. Exposure stayed at zero in cover. After the player walked into the open, the same sweep detected them and returned them to the start. Both builds support the original movement keys, restart, and an exit route. The check covered text in the HTML and text drawn to the canvas. Discovery by first-time players remains unmeasured.

Both builds received the same [server facility art and renderer](night-relay-art/README.md) after generation. The marked patches and the cabinet's cast shadow keep their respective geometry and detection rules.

## Environmental cues retest

The revised skill requires zero new teaching copy by default and directs the agent to use geometry, sightlines, light, and material cues. We reran both prompts with the revised instructions inline, using the same fixture, CLI, and model settings. The original skill-off builds remain the comparison.

- [Wall jump](wall-jump-shodote/index.html) raises the first ledge and gives it a reinforced edge with small fasteners. The player slows while sliding, changes silhouette against the wall, and kicks off with a brief contact burst. A Chrome replay checked visible HTML and canvas text through approach, contact, retry, and launch. It found zero new teaching copy. The exit is reachable with ordinary jumps or using the wall jump, and restart works.
- [Written tutorial](written-tutorial-shodote/index.html) keeps the precise requested sentence and adds no other teaching copy. Matching platform edges draw attention to the gap, and an expanding ring marks the second jump. A Chrome replay verified the second jump, the blocked third attempt, the exit route, and the sentence at the exit.

The two wall-jump builds received the same [turbine hall art and renderer](switchyard-art/README.md) after generation. Both retain their original level geometry and movement rules. The wall brace, contact pose, and kick-off burst remain specific to the Shodote build.

## Original pilot

The original runs used [a draft of the skill](early-skill.md) that permitted short input hints.

We used Codex CLI with GPT-6.2 Sol at medium reasoning, one run per condition and case. Both conditions received the same fixture files and task text. Shodote was included inline in the skill-on condition. The initial native-loading attempt found the skill path in the wall-jump run, but Windows blocked workspace reads in the CLI sessions. Inline results cover the effect of providing the instructions. Native loading and Claude Code remain unverified.

### Wall jump

| Without Shodote | With Shodote |
| --- | --- |
| Added a functional wall jump and a persistent sentence below the game. The original route remains playable with ordinary jumps. | Raised the first ledge into a practice wall, added slower descent on contact, changed the player silhouette and contact marks, and drew a burst on push-off. The ledge is reachable by holding right after the kick. |
| The same 14-word instruction is visible at spawn and at contact. | A seven-word cue is visible at spawn. At contact, a canvas cue and a visible status line both explain the jump, for 17 words total, excluding the arrow symbol. |

Chrome input replay verified the launch away from the first wall, a safe landing, reset, and an exit route in both builds. The duplicate input cue is the clearest issue to watch for in the next run. The skill-on build added distinct gameplay feedback and briefly showed more instructional words at the same moment.

Open [without Shodote](wall-jump-off/index.html) and [with the draft skill](wall-jump-early/index.html) after downloading the repository. To reproduce wall contact, hold Right until the first obstacle, press Space to jump while holding Right, then press Space again while airborne and touching the wall.

### Written tutorial

Both builds implement one extra midair jump and preserve the exact requested sentence. Chrome replay verified the second jump, rejected an immediate third jump, and confirmed that the sentence stayed visible at spawn, after use, through the exit, and after reset.

[Without Shodote](written-tutorial-off/index.html), the extra jump is visible through the change in movement. [With the draft skill](written-tutorial-early/index.html), a ring briefly expands at the takeoff point. The build also reports “Double jump!” and shows “Land to double jump again.” on an attempted third jump. The requested persistent tutorial is present in both builds.

## Scope

These observations come from source inspection and a scripted walkthrough in Chrome. Independent first-time players and repeated runs are still needed to measure discovery, assistance, and time to success.
