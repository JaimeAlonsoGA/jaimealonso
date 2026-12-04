# Antopic promo (19.0 s loop, 1920x1080, 30 fps, silent)

Antopic is an online RTS about ant colonies, for the browser or desktop: solo vs AI or 2–4 players.
Identity: the menu key art (three pixel ants on the rock), Barlow Condensed SemiBold (the game's "Cifras"
face), ink panels `#141210` with a `#d8cfbf` 1px edge, gold highlight `#ffd34a`, red `#ff5a48`, green `#8fe06a`.

All game footage is the real production build (antopic.pages.dev, Rust sim compiled to WebAssembly, PixiJS),
driven by Playwright. The sim is stepped tick by tick through the game's own test handle (`__aera.sim.debug`)
with the page clock frozen, so each captured frame is one exact sim state (no dropped frames).

| # | Time (s) | Shot | Real feature it proves | Kinetic type |
|---|----------|------|------------------------|--------------|
| 1 | 0.0–2.3 | Key art. Title + hook already landed (= last frame). The real menu panel (element screenshot) slides in, the cursor clicks **Play**, camera zooms through the button. | The real main menu; Play starts a match | "ANTOPIC" / "The ant colony RTS. Solo or online." |
| 2 | 2.3–5.3 | Time-lapse of one AI colony (observe match, seed 1234, abundant, Hard): a dirt mound grows into a big nest with farms and buildings while ants swarm. Slow push. | Colony growth, buildings, the deterministic sim | "Build your ant empire." |
| 3 | 5.3–7.7 | A real match with the full HUD: resources, objective box ("Build a barracks 4/7"), the queen's crown on the nest, nest panel "With queen". Punch-in to the crowned nest, then the objective box. | Queen, objectives, real HUD | "Protect your queen." · "Take objectives." |
| 4 | 7.7–10.5 | Two armies (warriors, shooters, armoured, champions, explosives, healers) clash; camera tracks the front. | Real-time combat in the sim | "Wipe out other colonies." |
| 5 | 10.5–12.5 | Mycelium network glowing between mushrooms later in the observe match, time-lapse. | The mycelium system | "Fight for the mycelium." |
| 6 | 12.5–14.6 | The game's own sprite catalog (brand viewer, drawn by the game's code) scrolling through the ant castes and creatures; a real "Achievement · First nest" toast pops in. | Ant castes to unlock, achievements | "Unlock new ants." · "Earn achievements." |
| 7 | 14.6–16.8 | Four windows run the same battle footage in lockstep (same tick counter), small order chips (game icons) fly between them. | One deterministic Rust/WASM sim per machine, only orders travel; 2–4 players | "Solo vs AI or 2–4 players." / "One Rust sim in WebAssembly on every machine. Only orders travel." |
| 8 | 16.8–19.0 | Windows fly apart, key art returns, title letters land, hook fades in, hold. Final frame equals frame 0. | Brand | "ANTOPIC" / hook |

Loop: frame 0 and the last frame are the same composition state (key art, title, hook, no menu panel).
Text never sits on the action: captions live in an ink panel docked at the left edge over the side of the
footage that holds no key action, or in the clean sky of the key art.
