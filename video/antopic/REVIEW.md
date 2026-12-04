# Antopic promo: review notes

- Creative call: open and close on the game's own key art (frame 0 = last frame, measured PSNR ~74.6 dB between
  them), then the real menu, a click on Play, and six beats of real footage from antopic.pages.dev, one per claim
  in the owner's brief: empire, queen + objectives, combat, mycelium, unlocks + achievements, multiplayer.
- Footage: Playwright on the production site; the page clock is frozen and the sim stepped through the game's
  test handle `__aera.sim.debug`, so every frame is one exact sim state. Colony growth and mycelium are
  time-lapses (70 and 15 ticks per frame, labelled "10 minutes sped up" on screen); the queen and battle shots run at
  1 tick per frame (3x real time).
- The battle comes from the sim's two-army arena scene (a tools-flavour menu entry); the combat, castes and
  explosions are the real sim. The multiplayer beat shows the same battle footage in four windows with one tick
  counter, to illustrate lockstep; the order chips are illustrative (game icons), not captured network traffic.
- The achievement toast ("First nest") is a crop of a real in-match toast at 1x, shown at 1.1x.
- Weakest shot: the mycelium. The threads are faint at this zoom in the mid game; a later match with several
  fungus growers per side would read better.
- Kept warnings: `film_silent` (silent by brief); `duplicate_media_discovery_risk` (four identical videos on purpose
  in the multiplayer beat); `line_unread` on the opening title (it is the same line the closing card held for ~2 s,
  the loop continues it).
