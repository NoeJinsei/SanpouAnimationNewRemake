# Concept: a second, complete remake of the hero animation (STARTED 2026-12-25: see `film2/DIRECTION.md`)

Saved 2026-12-24. The owner gave this as an idea to keep, in his words: "Im thinking of trying to create a 2d
animation for the hero section that we have to be further / completely remade but with same or similar scene
sequences, but using opus 5.6 since it came out, with a way better quality and designs and smoothness, that
matches the animation that can be seen on company website. Not starting now, but just giving you a concept for
it. (kurzgesagt style animation)."

**He said go on 2026-12-25; it is built in `film2/`.** The finished film (`round2/`, `films/remake-6.mp4`) stays as it is and is
still the one waiting for his yes.

## What he asked for

- Kurzgesagt-style 2D, completely remade: new drawings, not the present ones with polish on them.
- The same or similar scene sequence (入荷, 積込, 輸送, 配送ネットワーク, 地域とともに).
- Much better drawing, design and smoothness than now, at the level seen on company websites.
- Made with Opus 5.6.
- He gave the tool fframes to look at (`reference/fframes/`, see `REFERENCES.md`).

## fframes, and what it would change (read 2026-12-24; nothing installed or run)

It makes **finished video files** from code (Rust; every frame is an SVG picture). Our hero is not a video: it
is drawn live in the visitor's browser. Its browser mode is an editor for making videos, not a web player.

| | Live drawing (what we have) | Video made with fframes |
|---|---|---|
| Download for a visitor | about 0.17 MB (`round2/js`, gzipped) | several MB: the present film is 14.5 MB as 1080p60 |
| Sharpness | sharp on any screen | fixed size; soft when enlarged |
| Phone | one film, the camera re-framed | a second, upright video |
| Five scene buttons, pause | already work | must seek inside the video |
| Smoothness | depends on the visitor's device | playing a video is light work, however rich the picture |
| Soft light, blur, grain, 3D, many layers | expensive, mostly avoided today | free: worked out beforehand |
| Text in the picture | real text | baked in; a correction means rendering again |

The "soft light" row is the real reason to consider it: it allows a richer picture than a phone can draw live. It
does not draw anything by itself; the quality comes from the design work either way. Most of its examples are
product promos and data slides, nothing like Kurzgesagt. **One is worth studying: `examples/ripple`** (two koi in
a pond; picture in `e2e/snapshots/ripple/0.png`), a rich layered 2D illustration drawn wholly in code.

**On this computer** it would need Rust, LLVM and one particular FFmpeg 9 build (the FFmpeg already here is a
different kind); Microsoft's C++ build tools are already installed. Each install needs his yes first (the project's
rule). Its agent guide is in `reference/fframes/skills/fframes-video/`; it is not installed as a skill.
Skill-inspector scan of that guide, 2026-12-24: 10/100, LOW, SAFE; the two medium notes are the ordinary
`sudo apt-get` / `sudo pacman` lines for Linux. The framework's own code (2,622 files) and the packages it would download were NOT
scanned: do that before installing.

## Recommended way to start, when he says go

1. Look at real references together first and agree the look: Kurzgesagt frames, and the company websites
   whose animation he means (**ask him which ones**; he has not named any).
2. One scene as a **still picture**, drawn from a blank page, beside the present film. No engine is needed for
   this and it settles the most important question, whether the drawing is good enough.
3. The same scene moving for a few seconds, once live and once as a video, both at the desktop and phone framings.
   He picks. Only then install anything.
4. The other scenes, one at a time, each waiting for his yes.

Things that stay true whichever way: the facts, the copy and 三豊運輸 as written in `CLAUDE.md`; the phone crop
decides where things go; the finale loops; reduced motion shows a still.
