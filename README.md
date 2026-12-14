# Storyfolk • NexFounders

A browser-based storytelling workshop for student founders. Watch a talk, find a technique, use it in a pitch, then rehearse and listen back.

[Open Storyfolk](https://nandhakishore7-a.github.io/Storyfolk/)

[Founder Reels](https://nandhakishore7-a.github.io/Storyfolk/#reels) · [Practice](https://nandhakishore7-a.github.io/Storyfolk/#practice)

## The collection

Full videos contains 72 recordings, including 66 publisher-hosted YouTube videos and six Wikimedia Commons recordings. The 48 additions in [collection.mjs](collection.mjs) are original listening guides written against the publishers' chapter markers. Open a recording for source attribution, time cues and a fictional pitch exercise. The bookmark saves the full lesson. Pin lesson saves a suggested timestamp. Pin moment saves the current time on native recordings.

Reels is a separate vertical feed of 36 moments from Steve Jobs, Mark Zuckerberg, Elon Musk and Jensen Huang. Swipe, scroll, use the arrow buttons or press the up and down keys. The active item alone mounts a YouTube player. Play on scroll is optional for the current visit and may be blocked by browser autoplay settings. Viewing windows are 39–55 seconds. YouTube controls seeking, ads, keyframe timing and playback. **Watch full video** starts at the end of the window, with the option to restart from the beginning. Each reel has a shareable hash link and a practice exercise.

## Why this exists

The test of a lesson is whether another person can retell your idea. Each lesson pairs a real recording with an original close reading, a fictional founder example and a specific writing prompt. Search is limited to a reviewed catalogue. No automatic ingestion, transcripts scraped from other platforms, AI scoring, logins or API keys.

## Run

Serve the project root with any static server, e.g. `node serve.mjs` and open http://127.0.0.1:4319/. For production, serve over HTTPS. GitHub Pages can serve main at the root. Run `node --test` with Node 22+ for catalogue, privacy and resilience tests. No package installation or build required.

## Run a 30-minute campus workshop

1. **0–4 min** Pair up. Give your pitch once. Have your partner write down what they think you want them to do.
2. **4–10 min** Open one of the short talks. Pause after the opening. Ask everyone what question is in their head. Compare with the lesson notes.
3. **10–17 min** Pick a real customer, a moment something went wrong and one piece of evidence. Write a first version in the practice room. Keep estimates and facts distinct.
4. **17–23 min** Record a minute or use the timer. Cut the first sentence and see if the opening gets stronger.
5. **23–30 min** Swap pitches. Can the listener name the customer, problem and ask? Revise the part they missed and repeat.

For the pilot, track how many listeners can repeat all three items before and after the workshop, with permission. Collect anonymous totals only. The site does not collect analytics.

## Publishing and rights

- See [the catalogue](catalog.mjs) for each recording's creator, source file, license or public-domain basis. The six original recordings stream from Wikimedia Commons, with attribution beside the player. No videos are in this repository. Source availability, codec support and network policies can affect playback.
- The publisher recordings in [founders.mjs](founders.mjs) and [collection.mjs](collection.mjs) use [YouTube’s service license](https://www.youtube.com/static?template=terms) for playback only. Use the original publisher’s video with embeds enabled. [Player parameters](https://developers.google.com/youtube/player_parameters) select start and end points. There are no extracted clips, files or edits. Chapters and listening windows are approximate and may include the interviewer. Channel restrictions, consent, region, authentication, or ad blockers may affect playback. Keep the direct watch link and remove material if permission changes.
- Only add material after checking its exact file page, recording and speaker rights, any third-party inserts and geographic restrictions. Confirm author and license links, record a review date, test playback and review lesson cues. If uncertain, leave it out. Recheck before a paid event or promotional reuse. U.S. public-domain status is jurisdiction-specific.
- Credits apply to the linked works. Keep CC attribution, links and notices. Share adaptations of CC BY-SA works on compatible terms. No speaker or source endorses the site. Some covers are AI-generated editorial illustrations, others show YouTube-hosted thumbnails in decorative frames. Each lesson has a paper colour in style.css. Keep the YouTube player visible, uncropped and free of overlays. Examples are fictional. 
- Future releases should prioritize permissioned student founder interviews, reviewed captions, local-language exercises and feedback from a real listener. Avoid expanding the catalogue at the expense of lesson quality.


## Cost and privacy

- This is a static public site. No API keys, server database, sign-in, metered backend, analytics SDK, npm installation or payment setup is needed. Keep secrets out of the repository. Search, lesson selection and speaking estimates run on the device.
- Bookmarks, time pins and audience choice use browser storage when available. New pitch drafts last in the current page by default. The **Remember this draft** checkbox keeps a local copy. Existing saved drafts are retained. Uncheck the box to remove the saved copy or use **Sources & privacy → Clear Storyfolk data** to clear this site's data in this browser. Local storage is shared with pages on the same origin. Avoid saving sensitive information, especially on a shared device.
- The microphone requires a user action, browser permission and HTTPS or localhost. Audio stays in memory. Recording stops after a minute or on hiding the tab. Leaving practice discards the recording. No pitch, query or recording is submitted to a service by Storyfolk.
- Visitors make ordinary web requests to GitHub Pages, Google Fonts, YouTube (thumbnails and privacy-enhanced embeds) and Wikimedia. Embedded players operate under the host's own policies. Videos stream from the publisher. Text lessons and the timer can still be used if playback fails.

## Availability and maintenance

The HTML content security policy restricts scripts to the site origin, limits media and frames to the required sources, and blocks forms from submitting or scripts from making network requests via fetch, XHR and WebSockets. A meta policy cannot supply every response-header protection, including frame-ancestors. The website validates links and saved state, bounds input and pins, and keeps temporary state if storage fails. This reduces risk without guaranteeing uptime.

Use [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) when planning traffic or changing the purpose of the site. Hosting limits, provider outages and restrictions on embedding can affect visitors. Keep publishing access limited, enable two-factor authentication on the GitHub account and review changes before deploying. Test a full talk, reel, search and practice on the published HTTPS site after each release.
