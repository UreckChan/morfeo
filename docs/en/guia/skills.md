---
description: 'The seven Morfeo skills for Antigravity, Claude Code and Codex: craft guides on hooks, story, animation, 3D, long videos, how things work and custom templates.'
---

# Guides for your AI (skills)

<Pide guia="skills" />

Morfeo ships with seven guides that teach your AI to make better videos: how to open, how to order the story, how
each thing moves, how to build a 3D world and how to create reusable elements of your own. They come inside the package, so they always match your version.

| Skill | What for |
|---|---|
| `morfeo-video` | The complete path of a video, from topic to finished file. It says when to open the others and how to alternate visual registers (`npx morfeo catalogo`). |
| `morfeo-guion` | Hooks (write several and choose), story ordered for retention, escalation, payoff and ending. |
| `morfeo-animacion` | Entrances and exits, timing and curves, staggering, emphasis, ambient movement and camera. |
| `morfeo-3d` | Light, materials, color, shape of the pieces, vertical framing and performance. |
| `morfeo-explica` | Explaining [how something works from the inside](/en/guia/como-funciona): which view to choose, in what order, and how to write the voice so each step lands on its word. |
| `morfeo-largo` | [Horizontal videos in chapters](/en/guia/largos) and the shorts that come out of them. |
| `morfeo-plantillas` | Creating custom 3D places, pieces, 2D sets and characters and saving them in `~/.morfeo/plantillas`. |

## How they get into your project {#como-llegan-a-tu-proyecto}

```bash
npx morfeo nuevo mi-canal   # a new project already includes them
npx morfeo skills           # installs or updates them in a project you already have
npx morfeo skills --lista   # only lists them
```

- **Antigravity** detects them automatically in `.agents/skills/` and `.agents/skills.json`, and reads `AGENTS.md`.
- **Claude Code** finds them in `.claude/skills/` and opens the right one for what you ask.
- **Codex or another AI** reads them from `.agents/skills/` or `node_modules/morfeo/skills/`; `AGENTS.md` tells it which one to open at each step.

Run `npx morfeo skills` after updating Morfeo. It only replaces the seven `morfeo-*` folders; your other
skills are not touched. It also updates Morfeo's part of `AGENTS.md`, without changing what you wrote outside it.

If your project predates 5.9.0, its `AGENTS.md` doesn't have that part marked and is left alone. To replace it with the new
guide run `npx morfeo skills --agentes`: it saves a copy of the old one in `.morfeo/` so you can carry over your own notes.

## What changes in the videos {#que-cambia-en-los-videos}

**Script.** The AI first writes the payoff (the fact or twist that makes the video worth watching), then 6 to 10
hooks of different archetypes, chooses one and leaves three in reserve in `hooks`. The story is built backward from
the payoff, with an open question in every section and a twist around the middle.

| Archetype | Mold |
|---|---|
| Impossible figure | “This [object] withstands [figure].” |
| Direct question | “What if your [thing] had been doing [something] for years?” |
| Contradiction | “Everyone thinks [X]. It isn't so.” |
| Discovery | “There is [something hidden] inside [a familiar thing].” |
| Experiment | “I tried [X] for [time] to find out [Y].” |
| This is X, but… | “This is [name]. Today they are going to [twist].” |
| Common mistake | “You've been [doing X] wrong for years.” |

**Animation.** Each thing enters on the word that names it, sibling layers enter staggered, important things
never enter with just `aparecer`, there is only one eye-catching thing at a time, and nothing stays still for more than 3 seconds.

**3D.** A subject separated from the background, a three-color palette, ground and shadow, one shot per scene showing the
whole object from its best side, and a background with something moving.

## In the review {#en-la-revision}

`npx morfeo revisar` also looks at the backup hooks:

- It suggests leaving three in `hooks` if there are fewer.
- It warns if two start the same way or repeat the opening of the main hook: they are the same idea in other words.

`npx morfeo guion` (with AI) writes by these same rules.

## Your own rules come first {#tus-propias-reglas-mandan}

Skills are the starting point. Whatever you write in [`gustos.md`](./esencia) takes priority, and you can add your own skills in
`.claude/skills/` under another name.

They are recommendations based on patterns from videos that work: they improve the odds, they don't guarantee results.
