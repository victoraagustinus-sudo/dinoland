# DinoLand | Adventure upgrade

The release is a single HTML file with embedded illustrations, geometric SVG pieces and the existing audio engine. Open the HTML in Chrome. Keep a copy of your old file. When testing saved progress, use your usual browser profile and original file path. Local file storage may be separate for a new filename or location.

## Changes and test results

| Map entry | Interaction and difficulty | Cloud Chrome |
|---|---|---|
| Dino Counting | Tag each dino once, count aloud, then pick the total. A group runs to the shelter. Groups grow from one to five with an easier review round. | Six stars |
| Meet the Dinos | Tap a shadow, use a clue, and identify a dinosaur or egg. Full images give way to partial images and silhouettes. The reveal includes a short fact. | Six stars |
| Shape Fun | Fit pieces into a house or train. Two rounds each require one, two and three placements. A star is awarded for the finished object. | Six stars |
| Color Hunt | Find a flower, butterfly or balloon. The initial color sample disappears and mixed objects replace single-object sets. Each success restores one rainbow band. | Six stars |
| The Missing Eggs | Original egg selection, feedback, progress and finale retained. | Six stars |

All new missions use tap controls, a short introduction, replayable spoken prompts, unlimited retries, six rounds, an illustrated recap and Home or Play again. The map labels remain unchanged. The existing music loop now continues into the four new missions, with a shared mute state. No new storage keys or services.

## Evidence and limitations

- Browser automation used the rendered app in cloud Chrome. Completed all five activities with Pip during development. Exercised a wrong answer in each new game, followed by a correct answer. Verified 30 lifetime stars after reload.
- Replayed all four new activities with Lulu on the final build. Verified 42 to 66 stars after reload and the selected companion persisted. No application errors in the inspected Chrome log. Confirmed the Parent Settings UI, music toggle state and Color Hunt replay. Tobi and Momo were not individually played in this run.
- Inspected desktop rendering and Chrome iframe layouts at 375 × 667 and 812 × 375 during development. These were viewport checks, not physical device tests.
- Node generator checks covered 10,000 sessions per activity. Checked six rounds, topic coverage, no adjacent duplicate targets, three unique options, one correct choice and varied positions. These checks cover the underlying plans, not rendered interactions or extra shape pieces. Rescue deliberately uses three progressive orders and repeats an easier number.
- Compared original and final source sections for map markup, speech playback, settings, companion sprites, egg gameplay and music synthesis. Verified the prior World Map ZIP contains the exact pre-change build.
- Cloud Chrome lacked the approved Google voices. The warning appeared and play continued. Audible narration, music balance, touch ergonomics, Safari and direct file opening on macOS still need device review. Google voices may require internet access. No child playtest was conducted.

## HTML integrity

5,638,932 bytes

SHA-256 `1e7b4a0ed2816b2f0a965edefa72b840fd683765e34dc61eaedb32cc23e01e7e`

The ZIP contains the same HTML. To roll back, restore the original World Map HTML to the same path. Local progress stays in browser storage.
