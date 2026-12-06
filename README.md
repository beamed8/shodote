# ![Shodote](assets/shodote-banner.png)

**Show, don’t tell, for game development agents.**

[![Format: Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-2b6cb0)](https://agentskills.io/specification)
[![Engines: agnostic](https://img.shields.io/badge/engines-agnostic-167d78)](#how-shodote-works)
[![Evaluation: A/B pilot](https://img.shields.io/badge/evaluation-A%2FB%20pilot-6d4bc3)](evals/results/README.md)
[![Last commit](https://img.shields.io/github/last-commit/beamed8/shodote/main?logo=github&color=526173)](https://github.com/beamed8/shodote/commits/main/)

Teach a mechanic through the level itself. Frame an exit with light, let a worn surface catch the eye, or show a character bracing against a wall. Shodote gives your coding agent a way to build those moments into the playable path.

In a game menu, put the decision on screen. Show an upgrade's stat changes and cost where the player makes the choice, with a preview they can back out of.

## Install

**Give your agent this repository link and ask it to install Shodote in your project.**

With your game project open in Codex, Claude Code, Antigravity, or another agent with project skill support, paste this into the chat.

```text
Install the Shodote skill from https://github.com/beamed8/shodote in this project.
```

For agents handling this request, the installable folder is [`skills/shodote/`](skills/shodote/) in this repository. Copy that folder into the active project's skill directory using the table below or your host's documented project path. Verify that `shodote/SKILL.md` exists there. Start a fresh session in the project if the current one hasn’t picked up the new skill.

### Install from a terminal

Run this from your game project. The installer lets you choose your agent. [Skills CLI documentation](https://www.skills.sh/docs)

```sh
npx skills add beamed8/shodote --skill shodote --copy
```

Then ask for a feature as you normally would.

> Add a wall jump to this platformer and make it available in the first room.

### Project skill directories

| Agent | Installed file relative to the game project |
| --- | --- |
| Codex | `.agents/skills/shodote/SKILL.md` |
| Claude Code | `.claude/skills/shodote/SKILL.md` |
| Antigravity | `.agents/skills/shodote/SKILL.md` |
| Other Agent Skills hosts | `shodote/SKILL.md` inside the host’s documented project skill directory |

Installation requires access to GitHub and permission to write to the project. For an agent where you can only supply instructions in chat, give it the contents of [`SKILL.md`](skills/shodote/SKILL.md) for the session. The skill itself has no engine, tool, or runtime dependencies.

[Agent Skills specification](https://agentskills.io/specification) · [Codex](https://developers.openai.com/codex/skills) · [Claude Code](https://code.claude.com/docs/en/skills) · [Antigravity](https://antigravity.google/docs/skills/)

## A/B examples

### Platformer · Switchyard

> Add a wall jump to this platformer and make it available in the first room. Keep the existing movement controls and reset behavior.

| Without Shodote | With Shodote |
| --- | --- |
| ![A platformer set in a turbine hall with a permanent wall-jump instruction below the playfield](evals/results/wall-jump-off.png) | ![The same turbine hall with a reinforced edge on the first wall and no new instruction](evals/results/wall-jump-shodote.png) |
| A permanent sentence explains the wall jump. | A reinforced edge draws the eye. The character slides on contact and kicks away with a brief burst. |

Both screenshots show the same inputs during the first wall encounter. Download or clone the repo and open either build’s `index.html` in your browser. [Without Shodote](evals/results/wall-jump-off/index.html) · [With Shodote](evals/results/wall-jump-shodote/index.html)

### Top-down stealth · Night Relay

> Add a shadow-hiding mechanic to this top-down stealth game and make it available on the way to the exit. Keep the existing movement and restart controls.

| Without Shodote | With Shodote |
| --- | --- |
| ![A server facility with outlined Shadow markers and an explanation below the playfield](evals/results/shadow-cover-off.png) | ![The player's silhouette lowers in a server rack's shadow as the sentry beam passes](evals/results/shadow-cover-shodote.png) |
| Marked tiles, a standing instruction, and a hidden-state message explain cover. | A cabinet casts a shadow across the route. The player lowers their silhouette inside it and stays undetected as the beam sweeps past. |

The two builds use the same [shadow-hiding prompt](evals/cases/shadow-cover.md). Open either build’s `index.html` after downloading the repo. [Without Shodote](evals/results/shadow-cover-off/index.html) · [With Shodote](evals/results/shadow-cover-shodote/index.html)

### Character progression UI · Emberwatch

> Add a training choice for the selected character. Field Drill costs 2 Training Points and gives +1 Level and +2 Power. Guard Drill costs 2 Training Points and gives +1 Level and +3 Guard. Show the exact result of each choice before committing. Let the player cancel without spending points, and leave the other character unchanged.

| Without Shodote | With Shodote |
| --- | --- |
| ![A fantasy RPG camp with a full stat comparison dialog over the character sheet](evals/results/training-choice-off.png) | ![A fantasy RPG camp with Mira's portrait and Field Drill's changes in her character sheet](evals/results/training-choice-shodote.png) |
| A dialog compares both options at once, with a sentence explaining the arrows and separate stat lists for each drill. | The selected drill previews changes in the existing character profile. The cost, exact values, and Confirm and Cancel actions are visible together. |

Both builds share the same camp art and styling. Open either build’s `index.html` after downloading the repo. [Without Shodote](evals/results/training-choice-off/index.html) · [With Shodote](evals/results/training-choice-shodote/index.html)

## How Shodote works

- **Put the cue in the level.** Use geometry, sightlines, lighting, or wear that fits the game’s world.
- **Give the player room to try.** Build a low-risk first encounter around controls the player already knows.
- **Make the result visible.** Show contact, success, or failure through motion, animation, sound, or another change in the game.
- **Preview menu choices.** Put costs, changed values, and trade-offs beside the action. Keep the short labels the player needs to make the decision.

Shodote adds zero new instructional text by default. A written tutorial stays in the game when the user asks for one.

## Try the evaluation

The [pilot protocol](evals/README.md) includes the original fixtures, exact prompts, and a rubric. The [results](evals/results/README.md) include playable builds, what the browser checks covered, and what still needs player testing.
