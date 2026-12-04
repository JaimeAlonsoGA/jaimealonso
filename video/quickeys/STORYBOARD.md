# Quickeys promo: storyboard

1920x1080, 30 fps, 16 s, silent, seamless loop. Identity: Quickeys' own cream ground (`--bg 250 246 239`), coral accent
(`240 110 75`), warm ink, Bricolage Grotesque display + Inter (the app's own font files), the real keyboard styles
from `src/components/piano/Keyboard.jsx`, the real three-key logo from `Logo.jsx`.

Hook: **"Find any chord or scale, and hear it."**

Real footage = the production build (`~/code/quickeys/build`) served locally and driven by Playwright with a fake clock,
captured frame by frame at 3x device scale (1100x619 css viewport), so every UI state is the real app.
Sound has no audio track, so it is shown: pressed keys flood coral (the app's own pressed state), and in the
recreated shots each strike sends a soft coral ring and the note name up off the key.

| # | Time (s) | Shot | Real feature it proves |
|---|----------|------|------------------------|
| 1 | 0.0–2.2 | **Open / loop frame.** End-card state: logo + "Quickeys" wordmark + hook over a giant recreated keyboard (real key styles). At 0.3 the lockup blurs out; kinetic words "Find any chord" land word by word above the keys while A-C-E-G strike one after another (coral fill + rings). The keyboard then pushes in (zoom-through on the lit keys) into shot 2. | The piano itself; chords light up on the keys. |
| 2 | 2.2–6.4 | **Search, real footage.** Punch-in (~1.6x) on the real search box: cursor clicks, "Am7" is typed letter by letter, the real dropdown lists results, Enter. Camera pans down/out while the real keys strike A C E G in turn and settle to the marked state; the readout shows "Am7 minor 7th A C E G". | Type a chord, it lights up and plays. |
| 3 | 6.4–9.6 | **Play → name, real footage.** Framed on readout + keyboard. Q, E, T, U held on the computer keyboard: the real readout goes C4 261.63 Hz → interval → C → Cmaj7 as each key goes coral. Kinetic line "Play it. It names it." in the empty band below the keyboard, never over the readout or keys. | Play notes and it names the chord. |
| 4 | 9.6–12.6 | **Scale page, real footage.** Whip into the D Dorian page (its own static page): cursor clicks Play, the scale runs D E F G A B C D on the real keys. Kinetic "or scale" lands in the empty right of frame. | Every scale has its own page; scales play. |
| 5 | 12.6–14.4 | **Dark mode, real footage.** Cursor moves to the theme toggle and clicks; the whole real page floods to the dark theme; Play again, keys run coral on dark. "and hear it." lands. | Light and dark themes. |
| 6 | 14.4–16.0 | **End card = frame 0.** Colour flood back to cream; the giant recreated keyboard rises in, lockup performs in (logo keys press, wordmark wipes), hook line, quickeys.app. Final frame equals frame 0 exactly. | Brand, URL. |

Transitions: zoom-through (1→2), blur swap on one stage (2→3, same page), whip (3→4), colour flood by the real
toggle (4→5), colour flood + rise (5→6), loop cut 6→1 is invisible (identical state).
Text never covers the action: captions sit in empty bands chosen per framing (checked on snapshots).
