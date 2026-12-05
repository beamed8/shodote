# Shodote

**Show, don’t tell, for game development agents.**

[![Format: Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-2b6cb0)](https://agentskills.io/specification)
[![Engines: agnostic](https://img.shields.io/badge/engines-agnostic-167d78)](#how-shodote-works)
[![Evaluation: A/B pilot](https://img.shields.io/badge/evaluation-A%2FB%20pilot-6d4bc3)](evals/results/README.md)
[![Last commit](https://img.shields.io/github/last-commit/beamed8/shodote/main?logo=github&color=526173)](https://github.com/beamed8/shodote/commits/main/)

Teach a mechanic through the level itself. Frame an exit with light, let a worn surface catch the eye, or show a character bracing against a wall. Shodote gives your coding agent a way to build those moments into the playable path.

## Install

Run this from your game project. The installer lets you choose your agent. [Skills CLI documentation](https://www.skills.sh/docs)

```sh
npx skills add beamed8/shodote --skill shodote
```

Then ask for a feature as you normally would.

> Add a wall jump to this platformer and make it available in the first room.

<details>
<summary>Manual installation</summary>

Copy the [`skills/shodote`](skills/shodote/) folder into one of these project directories, then start a fresh agent session.

| Agent | Project directory |
| --- | --- |
| Codex | `.agents/skills/` |
| Claude Code | `.claude/skills/` |
| Other Agent Skills hosts | Your agent’s documented skill directory |

If your agent takes project instructions directly, give it the contents of [`SKILL.md`](skills/shodote/SKILL.md). The skill itself has no engine, tool, or runtime dependencies. [Agent Skills specification](https://agentskills.io/specification) · [Codex and Claude Code directory reference](https://developers.openai.com/api/reference/cli)

</details>

## A/B examples

### Platformer · Switchyard

> Add a wall jump to this platformer and make it available in the first room. Keep the existing movement controls and reset behavior.

| Without Shodote | With Shodote |
| --- | --- |
| ![A platformer with an instruction below the playfield explaining how to wall jump](evals/results/wall-jump-off.png) | ![The same room with a reinforced edge on the first wall and no new instruction](evals/results/wall-jump-shodote.png) |
| A permanent sentence explains the wall jump. | A reinforced edge draws the eye. The character slides on contact and kicks away with a brief burst. |

Both screenshots show the same inputs during the first wall encounter. Download or clone the repo and open either build’s `index.html` in your browser. [Without Shodote](evals/results/wall-jump-off/index.html) · [With Shodote](evals/results/wall-jump-shodote/index.html)

### Top-down stealth · Night Relay

> Add a shadow-hiding mechanic to this top-down stealth game and make it available on the way to the exit. Keep the existing movement and restart controls.

| Without Shodote | With Shodote |
| --- | --- |
| ![The player hides in a bordered rectangle labeled Shadow, with an explanation under the game](evals/results/shadow-cover-off.png) | ![The player crouches in a shadow cast by a cabinet as the sentry beam passes](evals/results/shadow-cover-shodote.png) |
| Marked tiles, a standing instruction, and a hidden-state message explain cover. | A cabinet casts a shadow across the route. The player lowers their silhouette inside it and stays undetected as the beam sweeps past. |

The two builds use the same [shadow-hiding prompt](evals/cases/shadow-cover.md). Open either build’s `index.html` after downloading the repo. [Without Shodote](evals/results/shadow-cover-off/index.html) · [With Shodote](evals/results/shadow-cover-shodote/index.html)

## How Shodote works

- **Put the cue in the level.** Use geometry, sightlines, lighting, or wear that fits the game’s world.
- **Give the player room to try.** Build a low-risk first encounter around controls the player already knows.
- **Make the result visible.** Show contact, success, or failure through motion, animation, sound, or another change in the game.

Shodote adds zero new instructional text by default. A written tutorial stays in the game when the user asks for one.

## Try the evaluation

The [pilot protocol](evals/README.md) includes both original games, exact prompts, and a rubric. The [results](evals/results/README.md) include playable builds, what the browser checks covered, and what still needs player testing.
