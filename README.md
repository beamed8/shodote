# Shodote

**Show, don’t tell, for game development agents.**

Help players discover new mechanics through play. Shodote uses level design and gameplay feedback for the first encounter, with zero new instructional text by default. If the user asks for a written tutorial, it stays in the game.

Show a path with a lit opening, a worn surface, or the shape of the room. Show a wall jump with a reachable practice wall, a distinct contact pose, and room to try again. Use the cues that belong in the game’s world and build on what the player already knows.

| Without Shodote | With Shodote v2 |
| --- | --- |
| ![Wall contact with a persistent instruction below the game](evals/results/wall-jump-off.png) | ![Wall contact at the reinforced wall edge, with no gameplay text added](evals/results/wall-jump-v2.png) |

Both screenshots come from the same input sequence on builds generated from the [same wall-jump prompt](evals/cases/wall-jump.md). See the [pilot and retest results](evals/results/README.md) to play each build.

## Try it in your project

Copy [`skills/shodote/`](skills/shodote/) from this repository into your game project:

| Agent | Project-local destination |
| --- | --- |
| Codex | `.agents/skills/shodote/` |
| Claude Code | `.claude/skills/shodote/` |
| Other Agent Skills hosts | The project skill directory documented by the host |

Open a new session and give the agent a normal game-development task, such as “Add a wall jump and make it available in the first room.” For tools without native skill loading, add the contents of [`SKILL.md`](skills/shodote/SKILL.md) to the session or project instructions. The skill itself has no engine, tool, or runtime dependencies. [Agent Skills specification](https://agentskills.io/specification) · [Codex and Claude Code directory reference](https://developers.openai.com/api/reference/cli)

## Compare the results

The [pilot protocol](evals/README.md) includes a small playable fixture, unchanged prompts for both conditions, and a rubric. One case asks for a mechanic in the first room. The other explicitly asks for a persistent written tutorial.
