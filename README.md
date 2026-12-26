# FrogDB

A colorful, fictional frog field guide and browser-local collection manager. Includes **35 named frogs**, individual AI-generated portraits, searchable profiles, and admin screens.

## Run locally

Requires Node.js 20 or newer. No package installation or build step.

```powershell
node server.js
```

Open http://127.0.0.1:4173. The server listens only on your computer.

## Pages

- `#/` — public field guide, a search box that looks through every frog’s name, scientific name, personality, signature move, call, favorite food, name story and description (when the match isn’t in the name, the card says where it was found: “Found in its call: “A soft, two-note **whistle**””, with the matching words highlighted), a “Who’s up right now?” line that reads your local clock (dawn, daytime, dusk or night), says how many frogs keep those hours and offers a **Show me who’s up** button that applies the active-hours filter, search, habitat filters, size (smallest or biggest first), name (A to Z or Z to A), croak, best leap (farthest or shortest first), leap for its size (most body lengths cleared in one hop first, with each card's stamp showing “11.4× its length”), rarity (rarest or most common first), and personal space (boldest first, for frogs that may hop onto your boot, or shyest first, for a tiptoeing challenge, with each card's stamp showing “Bold” or “Skittish”), and best season (in season now first, read from your calendar, then whoever's season comes next, with each card's stamp showing “In season now” or “Best in spring”), and find-o-meter (easiest to find first, for a first pond walk, or trickiest first, for a challenge: a made-up score out of 10 where commoner, bolder and louder frogs score higher, with each card's stamp showing “Easy find · 9/10”) sorting, a size-class filter (pocket-sized, palm-sized or hand-filling), an “Active hours” filter (dawn, daytime, dusk or night), a “Favorite weather” filter (drizzle, mist, sunshine, thunderstorm or breeze), a “Best season” filter (spring, summer, autumn or winter: the time of year each frog is easiest to find), a “Favorite perch” filter (leaf, stone, log, reed, lily pad or mud: where each frog usually sits, so you know where to look first), a “Personal space” filter (skittish, wary, relaxed or bold: how close you can get before a frog leaves, so you know whether to tiptoe), a “Skin texture” filter (smooth, velvety, bumpy, ridged or see-through: how each frog’s skin looks up close, for when you remember the frog but not its name), a “Swimming style” filter (stays dry, paddler, floater, diver or skimmer: what each frog does when it meets water, so you know whether to look in the pond or beside it), a “Markings” filter (plain, spotted, speckled, striped, two-tone or masked: the pattern on each frog’s skin, for telling apart two frogs of the same color), an “Eye color” filter (gold, copper, silver, dark, red or green: for when all you caught was a glint from the reeds), a “Footprints” filter (tiny dots, round pads, webbed fans, starfish toes or belly smudge: the tracks each frog leaves in soft mud, for when the frog has gone but the evidence hasn’t), an “On the menu” filter (moths, beetles, flies & midges, crickets, ants & termites, water bugs or leaf-litter critters: read from each frog’s favorite food, so frogs added in admin land on the menu too), a “Main color” filter (green, blue, yellow & gold, orange & red, pink, purple, brown & black or grey & white), a “Company kept” filter (loners, pairs, small gangs or big choruses), a “Croak volume” filter (library whisper, garden chat, porch conversation, dinner-party voice or room-filling, two points of the 10-point croak scale each), a “Not yet met” filter that remembers which frogs you've visited, and an “On my lily pad ★” option in that same menu that shows only the frogs you've saved: tap the ☆ on any card (or **☆ Save to my lily pad** on a profile) to keep a frog there, tap again to let it go. Every choice in a filter menu carries a head count (“Wetland (9)”): how many frogs you’d see if you picked it, keeping your search and other filters as they are, so you can spot a “(0)” before you land on an empty pond. Active filters appear as removable chips under the filters (“Wetland ×”, “Out at night ×”), with a “Clear all filters” link when two or more are on. A “Recently visited” shelf above the guide lists the last six frogs you opened, newest first, with a button to tidy it. A “Frog passport” below it counts how many frogs you've met (“12 of 35 frogs met”) with a stamp per habitat; click an unfinished stamp (“Wetland · 3 of 9”) to see just the wetland frogs you haven't met yet, and a finished one turns lime. When a search comes up empty because of a typo (“fernbow”), the empty state asks “Did you mean Fernbrow tree frog?” with a link straight to it. The address bar keeps up with every filter and sort (`#/?habitat=Wetland&hours=Night&sort=loud`), so refresh and back land on the same frogs, and **Copy a link to these frogs** puts that view on your clipboard to share. A “sorted how?” line under the filters spells out the current order and names who is first and last (“Loudest first: Pistachio puff frog tops the list at croak 10 of 10, and Violet hush frog brings up the rear at croak 2 of 10.”); for rarity, personal space and season it counts each group instead (“Rarest first: 12 rare, then 13 uncommon, then 10 common.”). **Peek** on any card opens a quick look at that frog (portrait, a one-line summary, what to look and listen for, when to go) without leaving the page; **← Previous** and **Next →** (or the arrow keys) flip through the frogs on screen in the same order, and closing drops you back at the last frog you peeked at. Peeking doesn’t count as meeting: a frog only earns its “Met ✓” when you visit its profile. **Print a spotting checklist** turns the frogs on screen, in the same order, into a one-sheet tick-box list for a pond walk: each frog's name, habitat, where to look, when to go and what to listen for, with a “Spotted ____ of 12” line at the bottom to fill in by hand.
- `#/frog/fern-brow` — individual frog profile with a “Say it like” line under the scientific name that spells out how to pronounce it, stressed syllable in capitals (“HEE-lah fron-DOH-sah”; a friendly best guess, worked out from the spelling, so it also covers frogs you add and previews live in the editor), a “Why the name?” line with the (fictional) story behind its common name (“Named for the fern-like ridges over its eyes…”; optional and editable for frogs you add), and attributes (including a fictional “Best leap” in cm, from “Polite shuffle” to “Absolute show-off”, “Company kept”, from loner to big chorus, “Best season”, from spring to winter, “Favorite perch”, from a big leaf to a soft patch of mud, “Personal space”, from “Gone at the first footstep” to “May hop onto your boot”, “Skin texture”, from “Smooth as a river pebble” to “Clear enough to see daylight through”, “Swimming style”, from “Keeps its feet dry on principle” to “Skips across the top like a tossed pebble”, “Markings”, from “One color, nose to toes” to “The face does the talking”, “Eye color”, from “Two little gold coins” to “The exact green of pond water”, and “Footprints”, from “Like someone spilled the pepper” to “One wide smudge, toes optional”), with a “How to spot one” tip written from the frog's habitat, hours, weather, perch, personal space, call and rarity. Underneath, the tip shows the frog's find-o-meter score (“Find-o-meter: 6 of 10 · Fair hunt.”) with a link to the field guide sorted easiest (or, for tricky frogs, trickiest) first. An “Actual size” ruler draws the frog at its length in real centimeters (close on screens, true when the trading card is printed at 100%) and names an everyday object of about the same length (“About as long as an AA battery.”). A “Look for these footprints” card draws the trail this frog leaves in soft mud and links to every other frog that leaves the same one. A “Pond records” row ranks it by size and croak against the whole field guide (“3rd smallest of 35”, “Joint 2nd loudest of 35”) and calls out any habitat records it holds (“Smallest in the wetland”). A mistyped frog link (`#/frog/fern-brwo`) suggests the frog you were probably after. Under “Favorite food”, a “More fans of moths, beetles” line links to the field guide filtered to every frog that eats the same thing.
- `#/compare/fern-brow/lemon-marsh` — two frogs side by side (pick the second from **Compare with** on any profile). A “Common ground” line says what the pair agree on (“These two agree on 3 things: habitat, rarity and best season.”), and **Show just the differences** tucks away the rows where both frogs give the same answer, so only what sets them apart is left; press it again to show all rows. A “Change the lineup” bar above the table swaps either frog for any other from two dropdowns (**Compare these two**) or flips them with **⇄ Swap sides**, so you can line up a whole tournament of frogs without leaving the page.
- `#/admin` — collection management, status filters, deletion with confirmation and a **Bring it back** button (until the page is reloaded or closed), JSON export/import.
- `#/admin/new` — add a frog, choose a portrait, save as draft or published. A “Stuck for a name?” line suggests a common and scientific name to match the habitat, main color and markings you’ve picked (“Paprika-spotted brook frog (Rana paprikana)”); **Another one** offers a different idea, and **Use this name** fills in both names plus a “Why the name?” story if you haven’t written one. Names already in your collection are never suggested.
- `#/admin/edit/fern-brow` — edit an existing frog. In the editor, each scale and number shows a live “Visitors will read” line with the exact wording the profile will use (“Visitors will read: Wary · Keeps a polite arm’s length”, “7 of 10 · Dinner-party voice”), so picking “Bold” or a croak of 9 is never a guess.

Every page sets its own browser-tab title, so a row of FrogDB tabs can be told apart: a profile shows the frog’s name, the compare page shows “A vs B”, a filtered field guide names its filters (“3 rare frogs in the wetland · Field guide · FrogDB”), and the editor leads with “✎ Unsaved:” while there are changes to save.

Each frog page has a **Print trading card** button; printing hides the site chrome and leaves a single-page card.

Only published records appear in the public catalog. New frogs default to draft. All starter frogs are published.

## Demo storage

This is deliberately a **browser demo**, not an authenticated administration service. Edits live in localStorage under `frogdb.records.v1`. They persist across refreshes on the same browser and origin. Visitors on other devices receive the starter data, not your edits. Changing localhost ports or moving to GitHub Pages creates a separate storage origin. Export JSON to move records between them. Import validates the complete file before replacing anything and asks for confirmation.

No passwords, API keys, analytics, database, or backend services. Do not use this admin UI to store sensitive information. If storage is unavailable or full, the app reports save failure rather than pretending it saved.

## Publish on GitHub Pages

The files are ready for static hosting. In repository Settings → Pages, choose **Deploy from a branch**, then **main** and **/(root)**. No build workflow is required. The intended address after enabling Pages is https://mergetel.github.io/frogdb/. Committing these files alone does not enable hosting.

All asset links are relative and navigation uses hash routes, so project subpaths work without rewrites.

## Code map

- `index.html`: semantic shell and navigation.
- `styles.css`: responsive layouts and design tokens.
- `app.js`: public routes, admin forms, filtering, safe rendering and data tools.
- `data.js`: 35 starter frogs and portrait labels.
- `store.js`: validation and storage adapter.
- `frog-detail-0.png` through `frog-detail-8.png`: 2-by-2 portrait sheets for hero and profile images (627 pixels per frog). Only the displayed sheet is requested.
- `frog-atlas.png`: 7-column, 5-row image atlas. Portrait index is row-major, from 0 to 34.
- `server.js`: dependency-free local preview server.
- `store.test.js`: data integrity and persistence tests.

Run tests with:

```powershell
node --test store.test.js
```

## Screenery testing

Start the local server and capture the catalog, a profile, `#/admin`, and `#/admin/new`. Use the public catalog for deterministic initial screenshots. Local edits affect screenshots in that same browser; use a fresh browser profile or restore a saved JSON backup for repeatable tests. Screenery installation, repository binding, and CI publishing are separate setup steps, not included in this website commit.

## Content and images

Species names, attributes and observations are invented. Some names may resemble actual taxa; none of the copy should be treated as a scientific reference. Portraits were generated with the built-in image generation tool, then revised to vary body shapes, proportions and poses. See `IMAGE-PROMPTS.md` for the final prompt specification. Fonts are Fraunces and DM Sans, requested from Google Fonts with local fallback fonts if unavailable.

The repository's existing LICENSE remains authoritative and unchanged.
