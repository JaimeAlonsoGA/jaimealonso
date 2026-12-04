# Sona promo loop: storyboard

1920x1080, 30 fps, 18.0 s (540 frames), silent, seamless loop. Hook (the site's own): **Describe a sound. Drop it in your DAW.**

Look: Sona's own identity. Ground is the site hero's warm charcoal (`#262524` → `#1b1a19` → `#141312`), ink `#f5f5f7`, one accent `#f5a524` (the plugin's amber). Display type Inter 800 at -0.045em (the sona.audio headline); plugin type Montserrat Alternates 500 (the plugin UI font); file names JetBrains Mono. The plugin itself is the real studio, captured at 2x (2200x1400) from a local production build with the fake provider (from `~/code/sona/video/assets`); its live parts (prompt text, waveform, file name, playhead, tab state) are rebuilt on top and animated.

| Time (s) | Shot | What happens | Real feature it proves |
| --- | --- | --- | --- |
| 0.0–1.8 | **Prompt** (`plugin`) | Frame 0: "Describe a sound." in the site's headline type over the plugin's real prompt bar (only the bar and RESET, cut out of the plugin, 1.15x). The prompt "Heavy wooden door creaking open slowly" types in, letters a frame apart; the cursor enters and clicks the render arrow (1.6). Title words blur out. | Text-to-sound prompt, the plugin's real prompt bar |
| 1.8–4.8 | **Render** (`plugin`) | The cut-out opens into the whole plugin (object becomes the world) while the camera rises to the steel plate. The waveform renders in left to right (two channels), the file name types into the plate header, the playhead starts. Punch-in to 1.9x on `DOORCreak_HeavyWoodenDoorCreaking_SONA`; the UCS category `DOORCreak` lights amber. | Generation in the plugin; auto-naming (UCS) |
| 4.8–9.4 | **Drop** (`plugin`) | Pull back: the plugin shrinks to a floating window top-right over a DAW arrangement that rises in (tracks Drums, Bass `Bass_Groove_120bpm_Amin`, Keys, Foley; 120 BPM · A min). "Drop it in your DAW." lands top-left. The cursor grabs the waveform, a drag ghost with the file name follows it onto the empty Foley track, the region drops with its waveform, the playhead plays across the arrangement and the track meters move. | Drag from plugin to DAW timeline; BPM/key naming |
| 9.4–13.2 | **Modes** (`modes`) | Whip in: the whole plugin, right. The cursor clicks the real tabs; each click swaps the real studio state (blur swap) and lights the word on the left: Music (ACE-Step, lyrics) → Replace (Stable Audio 3 Replace, region selected) → Stems (Demucs, four stems) → Voice (ElevenLabs v4). A playhead runs on each plate. | Music, Remix & Edit (replace, stems), Voice |
| 13.2–14.9 | **Site** (`site`) | Real capture of sona.audio's hero (clock-stepped Playwright frames): the model lens cycling through real models under "Describe a sound. Drop it in your DAW.", slow push in. | The live product site, ~80 models |
| 14.9–16.7 | **End** (`end`) | The site blurs back; the real "so/na" mark lands, "Sona" wordmark per letter, then "VST3 · AU · Desktop app · sona.audio". Hold. | Name, formats, URL |
| 16.7–18.0 | **Loop** (`end`) | The card blurs out; the prompt bar rises into its frame-0 place and "Describe a sound." blurs in word by word, landing on exactly frame 0's state by 17.6, held to 18.0. | Seamless loop |

Name and hook never cover the UI action: the hook lines sit above the prompt bar (shot 1) and top-left beside the plugin window, above the DAW (shot 3); mode words sit in a left column beside the plugin.
