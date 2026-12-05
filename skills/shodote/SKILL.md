---
name: shodote
description: Make gameplay mechanics and game interfaces understandable through level design, feedback, and previews. Use for player-facing abilities, hazards, objectives, HUDs, menus, inventory, upgrades, and progression choices.
---

# Shodote

Show what the player can do and what will happen. Keep the requested feature, controls, and scope intact.

**Default to zero new instructional text.** Add player-facing tutorial copy only when the user explicitly requests written instruction. This includes hint boxes, tooltips, input glyphs used as new prompts, and instructional or congratulatory status messages. Preserve existing controls, labels, required game content, and accessibility support. When the user requests copy, keep its wording, visibility, and duration as specified. Use the host game's accessibility conventions without adding a duplicate visible explanation.

## In the world

1. **Compose the first encounter.** Follow the player's normal route up to the decision. Change what they see from their approach and put a reachable opportunity to try the action there. Adjust silhouettes, spacing, sightlines, light, or material changes using the game's existing visual language. Favor cues that belong in the place, such as a lit threshold, worn footholds, or an interruption in a repeating surface. Let salience match the decision. Preserve optional routes and player agency.
2. **Let the player test a hunch.** Set up a low-cost first attempt and a quick retry. Use existing verbs and bindings. If the interaction still needs an explanation, revise the encounter, the action or its feedback first. A safe demonstration by the environment or another character can establish unfamiliar behavior when the game already has a way to do that.
3. **Make the response readable.** Let the player see or feel the state change through motion, animation, shape, contact, or sound. Give important cues a readable shape or movement so the player can pick them up without relying on color or audio alone. Reuse the game's accessibility options.

Keep the work local to the feature and its first encounter. Verify the approach, a missed attempt, and a success in the normal playable path when possible. Check that no new instructional overlay or message slipped in.

**Wall jump.** Give the first wall a readable edge and a reachable foothold or landing. Let the character catch or slide on contact, then spring away with unmistakable movement. The ground below makes a missed attempt easy to retry.

**Route.** Orient the approach so light falls through the next opening, frame it with nearby geometry, or carry an established material through the turn. Pick the cue that fits the level's visual language.

## In the interface

- **Start with the decision.** Make the selected character, item, or target obvious. Put actions next to what they affect. Reuse the game's vocabulary and component patterns. Keep the primary view to what the player needs to compare or act on.
- **Preview the consequences.** Put current and resulting values on shared rows or in place. Use explicit costs and signed changes, including losses and replacements. Keep the preview bound to the selected option and make it reversible until confirmation. For a costly or irreversible choice, keep the material consequences visible at confirmation.
- **Keep functional labels.** Use short names for actions, stats, and unfamiliar icons. Use shape, position, and labels alongside color when meaning matters. Give optional details their own disclosure when needed. Keep keyboard focus, accessible names, and existing controls. Avoid restating a visible stat change in a sentence or repeating the same information in several panels.

Check the normal screen flow with a pointer and keyboard if available. Verify that selection updates the preview, cancellation leaves state intact, and confirmation applies the shown result to the intended target. Check that the layout remains usable on a narrow screen.
