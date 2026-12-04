# Magic Envelope — promo storyboard

1920x1080, 30 fps, 18.0 s, silent, seamless loop. Brand: paper ground #fbf8f1, ink #1e1e1e,
wax red #a3172b, editor violet #6965db, Kalam (the site's hand font) for all kinetic type.
Footage: the live site (magic-envelope.com) driven by Playwright at a 1280x720 viewport, 1.5x
device scale (1920x1080 frames), each frame stepped deterministically (Web Animations + fake clock),
so the envelope opening is the app's own animation, frame-exact. A drawn cursor is injected into the page.

The loop point is the end card: wordmark + hook on the left, Emma's sealed envelope on the right.
Frame 0 is that card; the last frame is the same card.

| # | Time (s) | Shot | Real feature it proves |
|---|----------|------|------------------------|
| 1 | 0.0–4.6 | Left: "Magic Envelope" wordmark (red rough underline) + hook "Invitations that arrive in a sealed envelope." Right: the envelope front "Dear Emma" with stamp. Tap 1 (0.5): it turns over to the wax seal. Tap 2 (~1.7): the flap swings open, the letter rises out and grows into the page while the envelope slides away. Title exits as the letter settles; camera pushes into the letter. | Guest link opens in two taps like real mail; per-guest name on the envelope (real preview page, real animation). |
| 2 | 4.6–8.4 | Match cut into the editor on the same letter. Cursor clicks Add: the block palette (Title, Text, Date, Place, Countdown, RSVP, Schedule, Dress code, Gifts…). Picks Place, types "The Orangery" / "Kew Gardens, London", Done: the place block with its map appears on the letter. Punch-ins 1.5–1.8x on the palette and the fields. Kinetic caption (left, clear of UI): "Build it from blocks" with the block name rolling. | Typed blocks editor; place block with map. |
| 3 | 8.4–11.2 | Cursor opens Style; clicks Parchment → Romance → Gatsby → Midnight → Botanical → Groovy 80s; the letter re-skins on every click (camera on the letter's head). Caption: the style name rolling in sync. | Styles re-skin the whole letter live. |
| 4 | 11.2–13.6 | Guests panel: types Emma, Noah, Olivia. Then their three envelopes (real fronts from the preview, "Dear Emma / Noah / Olivia") deal in like mail. Caption: "Every guest gets their own." | One letter, one personal link and envelope per guest. |
| 5 | 13.6–15.6 | The envelopes stack into a terminal card that types the real commands: `claude mcp add --transport http magic-envelope https://magic-envelope.com/api/mcp` and `POST /api/v1/letters`. Caption: "REST API + MCP for agents." | Public REST API and MCP server (commands from the site's /developers page). |
| 6 | 15.6–18.0 | Emma's envelope flies back to the right and lands at its frame-0 place; the wordmark writes on, the underline draws, the hook words blur in; hold. Identical to frame 0. | Brand end card = loop point. |

Transitions: push-through into the letter (1→2, match cut on the same letter), hard punch-ins inside the
editor (2→3→4), deal/stack carry (4→5), carry back to the hero position (5→6→loop).
Never covered: the type lives in the left column (x < 880) while the envelope/letter is on the right.
