# Storyfolk • NexFounders

A browser-based storytelling workshop for student founders. Watch a talk, find a technique, use it in a pitch, then rehearse and listen back.

[Open Storyfolk](https://nandhakishore7-a.github.io/Storyfolk/)

## Why this exists

The test of a lesson is whether another person can retell your idea. Each lesson pairs a real recording with an original close reading, a fictional founder example and a specific writing prompt. Search is limited to a reviewed catalogue. No automatic ingestion, transcripts scraped from other platforms, AI scoring, logins or API keys.

## Run

Serve the project root with any static server, e.g. `node serve.mjs` and open http://127.0.0.1:4319/. For production, serve over HTTPS. GitHub Pages can serve main at the root. Run `node --test` with Node 22+ for catalogue and practice tests. No package installation or build required.

## Run a 30-minute campus workshop

1. **0–4 min** Pair up. Give your pitch once. Have your partner write down what they think you want them to do.
2. **4–10 min** Open one of the short talks. Pause after the opening. Ask everyone what question is in their head. Compare with the lesson notes.
3. **10–17 min** Pick a real customer, a moment something went wrong and one piece of evidence. Write a first version in the practice room. Keep estimates and facts distinct.
4. **17–23 min** Record a minute or use the timer. Cut the first sentence and see if the opening gets stronger.
5. **23–30 min** Swap pitches. Can the listener name the customer, problem and ask? Revise the part they missed and repeat.

For the pilot, track how many listeners can repeat all three items before and after the workshop, with permission. Collect anonymous totals only. The site does not collect analytics.

## Publishing and rights

- See [the catalogue](catalog.mjs) for each recording's creator, source file, license or public-domain basis. Stream unmodified media from Wikimedia Commons, with attribution beside the player. No videos are in this repository. Source availability, codec support and network policies can affect playback.
- Only add material after checking its exact file page, recording and speaker rights, any third-party inserts and geographic restrictions. Confirm author and license links, record a review date, test playback and review lesson cues. If uncertain, leave it out. Recheck before a paid event or promotional reuse. U.S. public-domain status is jurisdiction-specific.
- Credits apply to the linked works. Keep CC attribution, links and notices. Share adaptations of CC BY-SA works on compatible terms. No speaker or source endorses the site. Portraits are AI-generated editorial illustrations, not video stills. Examples are fictional. 
- Bookmarks and draft text use browser storage. Microphone capture is optional and needs HTTPS or localhost with browser permission. Audio stays in memory and is discarded when leaving practice. On a shared device, clear the draft after use.
- Future releases should prioritize permissioned student founder interviews, reviewed captions, local-language exercises and feedback from a real listener. Avoid expanding the catalogue at the expense of lesson quality.
