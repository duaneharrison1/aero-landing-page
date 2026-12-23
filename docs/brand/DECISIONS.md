---
brand-sync: figmaApp docs/brand is the source. Copy this file unchanged to aero-landing-page/docs/brand/.
version: 2026-12-23.1
---

# Aero brand and product decisions

The running log of what Duane decided, newest first. Add a line whenever he decides something; never delete a line, strike it through and say what replaced it. The full evidence is in `research/conversation-audit.md`.

## 22 Nov 2026: Aero SEO pages and blog
- Comparison pages (`/alternatives/<tool>`) may name Maze, Lyssna, Userbrain, Useberry, UserTesting, UXtweak, Lookback, Userlytics, Great Question, Optimal Workshop, PlaybookUX and Figma Sites on the testing side, and Tiiny and Siter on the hosting side. Done case by case, fighting each on its own ground (e.g. against hosting tools, Aero also hosts HTML easily and connects with AI). Facts only from the tool's own pages, dated, "Not stated" where silent.
- Wording on those pages stays positive and honest: Aero is "built for prototypes", never "narrower", "does one job" or "only for". Each page still says where the other tool is the better fit.
- The blog is features and reassurance only. No admissions of past faults and no "it should have worked in the first place" fixes.
- The admin needs no review from Clark before it is built (Duane, 22 Nov).

## 21 Nov 2026: Aero SEO programme (same steps as Figmafolio)
- Same order as Figmafolio: baseline, technical PR, registrations, research, admin, pages, alternatives. One step at a time.
- One English site in USD. No country folders for Aero.
- Website traffic stays in the figmafolio.com Plausible site and is filtered by hostname (aeroapp.ai). The admin reads it that way; no separate site.
- Search Console and Bing use the same Google account as Figmafolio and heybooking. aeroapp.ai is a domain property, verified with a DNS TXT record on Vercel DNS (keep the record) and imported into Bing.
- Comparison pages may name Maze, Lyssna (formerly UsabilityHub), Userbrain, Useberry, UserTesting, UXtweak, Lookback, Userlytics, Great Question, Optimal Workshop and PlaybookUX, and on the hosting side Tiiny and Siter. The competitor rule applies: its own page, dated, "Not stated" rather than "no", say where they are the better choice, no logos or reviews, re-check every quarter.
- The shared /admin for Aero and Figmafolio gets tabs and acquisition, website and search views (plan in the project doc "Shared admin improvements"); built one PR at a time, each flagged before merge.

## 6 Nov 2026: design rounds 3 to 8 (built in #330 to #335)
- Homepage hero: "Publish your prototype, / test it with real people.", with a rotating subhead: Start with your [Claude artifact / Figma prototype / Lovable app / HTML site]. Send one test link, and get findings (decided 23 Dec 2026, replaces "From an idea you had today / to findings for your team."). The order stays Publish, Test, Review.
- Hero video: no WhatsApp and no cursor. Publish about 14 s, Test about 17 s, Review about 21 s. The classic video stays behind ?hero=classic.
- Homepage pricing is four short plan cards; the competitor comparison lives on the pricing page.
- SEO guides come from one template (src/data/guides.json), grouped Publish, Test and Review, and every claim is checked against the app (#29).
- "How findings are made" page (#30): mostly plain sections, only three gradient moments, no claims about unbuilt features.
- Counts are a muted square with a mono number (CountChip) that turns ink when something is new. No dots and no "new" words.
- The Settings rail has no box and no rule under its heading. No thumbnails by page titles on sites or tests. No initials circles that look like profile pictures.
- Label icons are bare glyphs in the kind colour with calm text, the same everywhere including the timeline: warning triangle = issue, question mark = confusion, lightbulb = request, tick = works well.
- Severity is one red family: critical solid, major soft, minor outline.
- Site page (#331): three tabs (Site, Versions, Analytics) with the Settings rail always beside them. "Visits" is renamed Analytics and is Solo and above; the locked tab opens the short popover, and "Compare plans" opens the plans dialog with Solo picked.
- Analytics shows Where from, Countries/Cities, Devices/Browsers/OS, plus views per visit and bounce rate.
- Dropping files opens a dialog with the "Publish straight away" switch. A Figma link never shows it.
- The site preview has a shaded bar with Open live and Refresh, and a "Next, test this site" row under Update.
- New site: one centred column, no steppers. The name is optional and defaults to the address. pxCode is a plain link. Convert with AI stays live.
- The plans dialog lists each plan's features plainly; its header and footer stay fixed and the cards scroll.
- Tasks and messages (#332) are read rows with an edit card: Save and Cancel, Enter saves, Esc cancels, Saving / Saved / "Not saved. Try again", and Undo on delete.
- A test's source is one quiet line, "Testing <site>, version N. Change". Change makes a separate test from another version.
- A Figma test's source is the ViewportEditor, saved on the test doc. It is never converted to a site.
- Session rows show a count per kind, with label icons.
- Insights follows the homepage demo: a gradient summary card, numbered findings with "N of M testers", quote cards with play, tester, time and a sound-wave strip. No stat strip.
- Review (#333): one track is the default, with a very faint waveform, no track background and bare label icons. Lanes is the alternative view. The toolbar is one row.
- Skip silence shortens the timeline, and Request marks show.
- Waveform peaks are computed once in the transcription function (audioPeaks); older sessions fall back to speech spans.
- Owners can relabel findings (kind, severity, Not a finding). It is stored as labelOverrides, shown as "Changed by you", and the analysis is never edited.
- Transcript wait copy: "About a minute for a short session, longer for a long one."
- Tester (#330): the permission card is titled "Allow recording", with "Microphone" and "Screen recording" rows that each have an Allow button, and the hint "In Chrome's list, pick this tab, then press Share." The pill says "Recording".
- The tester panel drags freely, with a grip and a "Drag to move" tip. It has no ⋯ menu when there are no tasks, and a new task shows a short ring in place. The panel never moves or resizes by itself: no fly to the centre (decided 25 Nov 2026).
- Stopping the share asks "You stopped sharing. Are you finished?". The ending is "Thank you" first, then Saving the last part / Saved / Not saved with Try again.
- Security (#327): published sites send a Permissions-Policy that blocks local-network access, so visitors never get Chrome's "apps and services on this device" prompt.

## 5 Nov 2026: pages build (site page and test page, locked rows)
- One skeleton on the site page and the test page: work on the left, a Settings rail on the right (stacks on a phone), hairline rows. Switches save at once, text saves on blur and shows "Saved", only side-effect actions get a button (new address, new password, connecting a domain). Delete lives in the ⋯ menu; the Danger zone card is gone. The test's Setup loses its Save button (autosave). "Target responses" stays for now.
- Locked rows use treatment A: a small grey lock and a grey plan word, the row stays readable, no coloured pill. A click opens a popover on the row (a bottom sheet under 768px) with one line on what it does, the plan that includes it and "Compare plans", which opens the plans dialog with that plan chosen. No prices in the popover. No "Try free for 7 days" button yet: starting a trial from a row is new checkout work (follow-up).
- Address group: "Aero address" and "Your own domain" ("Use your own address, like app.yourname.com"). The custom domain is Solo, per PRICING-FACTS.
- The per-block upgrade banners on the Aero site page are dropped. The one card left is the Free plan clock (7 days live, or offline), drawn from the existing free-plan states. The page does not say paid sites never go offline.
- Site page: one Update block with three tiles (files, prompt, Figma link) replaces Drop a new version, Update with a prompt and Site source; "Publish uploads straight away" sits under it. A Tests section holds Test this site. The ⋯ menu has Visit site, Copy address, Test this site and Delete (no Download files: the app has no such action). "Visit site" is the prominent button.
- Visits: four headline numbers that switch one chart, and three lists (where from, country, device), only from the data api/plausible.js already returns. Solo and above; Free and Basic see a plain locked skeleton with no sample numbers.
- Test page: preview at the top of Setup using the site page's preview small, a thumbnail by the title, a ⋯ menu, the page centres on Sessions as sessions arrive; tasks are plain white rows that autosave with "Saved". Tests row reads "3 sessions · 2 new": one value per column, "2 new" in ink with an --aero-accent dot (the blue was off-brand).

## 4 Nov 2026: handoff screens, recording pill, subscribers by brand
- The recording pill is its own glass pill at the top centre of the tab, apart from the task panel; the panel header only says "Test". Every pill state is in the style guide's Tester section (`RecordingPill`).
- The three screens between Figmafolio and Aero follow the v3 look: "Figmafolio is now Aero" (rows Publish, Test, Review), the "Try it on Aero" gate (words unchanged), and "Signing you in" at /redeem (the Aero lockup, the blue dot as the loader). All use the real `GlassButton` (ink and glass). While the handoff runs the button shows the dot and says "Taking you to Aero"; the gate stays open and cannot be dismissed or clicked twice.
- The Figmafolio sign-up button shows its loading state while the account is made.
- Style guide: everything above "Earlier components" is the decided v3 system; the earlier glass fills (grey, aero-lt and the rest) stay documented below it until their screens move.
- Aero and Figmafolio sell the same plans at the same regional prices from one Stripe account. No duplicate Aero plans (30 more prices and three ID lists to keep in step, and no history for existing subscribers). Instead each new checkout is labelled `brand: aero | figmafolio` in the subscription metadata, and the nightly rollup counts paying subscribers by that label (`globalStats/current.paidByBrand`). Older subscriptions are shown as unlabelled, split by sign-up product. Record: `docs/PRICING-REGIONS.md`.
- Screens show the Aero logo or the blue dot, never both. /redeem ("Signing you in") has the dot and no logo, because it is quick.
- Yearly price rule: monthly x 12, less 20%, rounded down (US Pro is a round $199 on purpose). TW Pro ($130 shown) and JP Pro ($168 shown) broke it; Stripe's $124 and $153 follow it, so the shown prices were corrected to Stripe's. Firestore `config/pricing` is a manual console edit.
- Admin: the onboarding-modal variants A, B and D are gone. The migration test is control vs aero only, and `/admin/ab-preview` shows the one "Figmafolio is now Aero" screen. User rows show "Solo: Aero" or "Solo: Figmafolio" for paying users (estimated from sign-up, and marked "est.", for subscriptions that pre-date the label); the overall numbers add Paid on Aero, Paid on Figmafolio and Paid, unlabelled.

## 4 Nov 2026: Figma links (issue 304, "Prototype not found")
- One logic for Figmafolio and Aero, two looks: converting links, the sharing check, the polling guide and all the words live once (`utils/figmaPaste.js`, `useFigmaLinkRows.js`, `useSharePolling.js`, `figmaLinkCopy.js`). Each brand has its own note and guide (Aero's: `AeroFigmaLinkNote`, `AeroShareGuideModal`, `AeroFigmaLinkField`).
- A pasted design, file or branch link is turned into a prototype link for the user, with a quiet line that says so and no Undo. Converted links fit to width, like every pasted prototype link. A page-only link gets no start point.
- The sharing check runs for one site at a time: when a link is pasted, when the owner opens that site's settings page, and while the guide is open. Never from the dashboard or in bulk, so an admin with 50 sites does not send 50 requests. It never blocks Save or Preview, and shows nothing when it cannot run.
- One animated guide, not two videos: go back to your file and click Share, choose Anyone and View, then come back here. No copy and paste step (the link does not change), no progress bar, and one short line at the bottom (the admin may have turned off public links). It checks again by itself (every few seconds, when the tab regains focus, and once more when the guide is closed) and closes when the prototype is shared. It draws a simplified share dialog in HTML and CSS (`ShareDialogMock`), with the person's own file name and account name, not screenshots of Figma.
- Sharing is about access, not about which screen opens. Access (Anyone, View) belongs to the file, or to the prototype on paid plans (Figma keeps them separate). The link only decides which flow or frame opens first. The guide talks only about access; the start screen comes from the link (we convert design links, and a later "Opens at" line can show it). The guide goes through the file's Share because that is what Figma's own help describes for the file link and it is the simplest path; the check tests the prototype link, so it says whether it worked.
- A Figma site's own page shows the live prototype, not the stored snapshot (which is only the file's cover thumbnail and does not follow the link). Snapshots stay in lists until they are captured from the live page.
- Breakpoints (Figmafolio and Aero, one editor): a new site shows one row, "All screens". "Add breakpoint" opens a short menu (Phone, Tablet, Large desktop, Custom width). Rows run smallest first (Phone on top, as before); the biggest row is the one the others borrow from, with no "primary" label. (Webflow and Framer list largest first; we kept our existing order.) An empty row says "Same as Desktop" (clear the field to go back to that; there is no Reset button). Every width chip is a visible, editable box, including the smallest row's "up to 767px", which moves the start of the row above it. Adding a Tablet puts it in the middle and moves Desktop up to 1024px, so nothing changes for visitors until a link is pasted. A width can be used once; making a row bigger than the next one moves it. The phone link's help says to copy the link to the phone flow's starting frame in Figma: sharing never mentions flows. The mobile editor keeps its own rows for now.
- A Figma site's thumbnail on the Sites list is a capture of its live page (the saved links are part of the signature, so a link change recaptures), falling back to Figma's file cover when the page capture fails or is blank. Figma tests keep the file cover.
- A site's own page shows the stored snapshot first (a screenshot of the real page at desktop size, the same picture as the list), not the live iframe: it opens instantly and has the shape a visitor sees. "Try it live" swaps in the iframe; a small line says how fresh the picture is ("Preview updated 2 minutes ago", "Updating preview…") and "Refresh preview" asks for a new one. Without a snapshot (new sites, password-protected sites) the live site shows. Same for HTML and Figma sites.
- The Sites list shows the newest change first (updated, else created), not alphabetical.
- Figmafolio keeps its own save code for now. The shared embed helper adds a second scaling to responsive links, so one helper for both brands waits until that difference is a decision (frozen in `figmaEmbedUrl.parity.test.js`).

## 3 Nov 2026: the free plan, offline sites and upgrade routes
- The free plan's 7 days start with the project (the first site going live), not at sign-up. Figmafolio and Aero count the same way, everywhere: the site gates, the dashboards, Settings and the cleanup job that deletes old test sessions.
- One rule for who is online, in every product and on every address (Figma sites, HTML sites, custom domains): a paid subscription (active, trialing or past due), a one-time payment, or an admin plan override on a paid tier keeps a site online. A "free" override never takes a paying customer offline.
- One set of words on every "unavailable" page in both brands: "This site is unavailable. Please contact the site owner for access to this content." Each brand keeps its own look. The custom-domain page gets the branded page too.
- Owner-facing word is "offline" in both brands (Figmafolio's bar said "private").
- Aero's note to the owner on their own Free site is an Aero bar (days left, and offline), and its Upgrade opens Settings' plan picker, not Figmafolio billing.
- Aero Sites cards and the site page say "Offline: free plan ended" and "Free plan: N days left" instead of "Live".
- The Figmafolio dashboard tile follows the Aero card layout in Figmafolio's own styles (issue 305): the preview opens the site's settings, the live address is a link shown as figmafolio.com/slug, the menu sits on the preview, an offline tile links Upgrade.

## 26 Oct 2026: after the app phases
- Match the product demo in the app: chevron breadcrumbs, sessions easy to find ("N new" in the sidebar, tests open on Sessions), Test this site.
- "Test this site" is a real copy: its own link, its own versions ("Upload to this test"), several tests per site. Build it now.
- "New sessions" marks are remembered per browser for now.
- The test page's old side column (Sentiment, progress, themes) goes; Insights covers it.
- The main sidebar folds to the icon rail during session review (stopgap until the rest of the app has dark mode); the user can open it again.
- Onboarding popup for Figmafolio users: align it with the new marketing website (video, Publish/Test/Review, features), keeping the experiment's arms and counters.
- "Made with Aero" label on free sites uses the final glass.
- The phase 7 sweep is split into smaller PRs (7a settings and popups, 7b states, 7c visitor pages).

## 25 Oct 2026 (night): app phases 2 and 3
- Phase 2 (sidebar, Home, new blue and Geist) merged (#270). Favicon: lighter A, sharp @2x bitmaps (#269, landing #10).
- Site and test previews are a stored snapshot of the real page, not an iframe and not a letter: captured once, saved, and loaded from the cache so lists open fast. Applies to both Sites and Tests.
- The gradient wash stays behind each preview, but its colours come from the captured image.
- Until a snapshot exists, show the initial on the default wash.
- New site is a full page, not a modal (as in the agreed Create design).
- Figma previews use Figma's public link preview, with no per-user Figma token.
- Previews are on for everything, automatically: not a customer setting and no manual switch. Existing sites and tests are filled in by themselves.
- Feature parity: everything the hero video, website and mockups show must exist in the app (session review and Insights are the biggest gap).
- Build the missing features now rather than hiding them on the website (parity audit: research/app-v3/PARITY.md).
- Severity words: Critical, Major, Minor everywhere (old high/medium/low map across).
- Insights start at 2 analysed sessions and refresh after each new session.
- Dark mode: build it as a real theme with a Light/Dark control, starting with session review (dark by default there), then the rest of the app later.

## 25 Oct 2026 (evening): after go-live
- Update the favicon.
- Hero buttons (Start free, See pricing) literally centred, on their own row if needed.
- Apply the decided design system (final glass buttons, v3 app designs as used in the video) to sign-in and then the whole app. Rolled out in phases, one PR each: foundation and sign-in first.

## 25 Oct 2026: go live
- Transcripts and summaries are on every plan, Free included (PRICING-FACTS updated).
- Go live: merge the new site (aero-landing-page #7) and the app routing change for /use-cases and /guides (figmaApp #266) together.
- Glass: blend the tester glass into the final. The tester glass has a light frosted background behind its text, so buttons read more clearly (more black and white). Final glass = between the current final and that.
- The video is better now. "Implement this right away, no more showing me": build the website in aero-landing-page and put it live, with decisions recorded so everything can be changed later.
- Before going live, features the app doesn't have yet come out of the website visuals (first-name field, word highlight, Private and "Taking new sessions" switches, free Preview as tester runs), per the truth rules; they go back when they ship.

## 25 Oct 2026: glass final, and round 7 feedback
**Glass: one final version, no other presets**
- Colour from nearby: yes (as Subtle).
- Caustic: Subtle's (narrower, lower, near the bottom edge, tinted).
- Edge thickness: Subtle's crisper edge.
- Refraction: Subtle's.
- Shadow: off.
- Corners: the less rounded (10).
- Hover: keep the idea of the light changing on the button, but much subtler than Agreed's pointer light, which looked "too obvious and crazy" on the black button and still too much on white. Find a subtler way if the pointer light isn't it.
- Fix in the mockups: the black button looks bigger than the white one, and white buttons such as "Preview as tester" don't look caustic.
- After seeing the final version: a little more colour pickup; colour from above and the sides must reach the button too, as in earlier versions; the transparent white glass should look clearer and more like liquid glass (like the tester UI in the live-test mockups), it's barely visible now; hover is now too subtle, make it noticeable but calm.
- After the clearer glass (25 Oct, 07:25): likes it, but a bit strong on the white hero and section washes, mostly the bottom light. Aim between Final and his 25 Oct settings: slightly less caustic at the bottom, keep the top and side colour. Wants to compare with the tester UI's liquid glass to see if they match.

**Homepage**
- WhatsApp tab is missing its favicon, and WhatsApp Web could look more realistic.
- Maya's screen tilting the other way and panning left to right looks tacky; improve the handover.
- Pasting the prompt into Claude in the loop happens too fast.

**Features page**
- Keep the colour gradients in the boxes' UI backgrounds; only the section titles don't need one.

**Next**
- A final review of the homepage, the Features page and every UI illustration, by a team of roles (video, animation, illustration, copy, UX, UI, UI engineering, motion, brand).

## 25 Oct 2026: feedback on website round 6 (voice notes)
**Homepage hero**
- Prefers the centred layout: headline and subtext centred, so Start free and See pricing are centred too.
- Build the glass buttons so they can be swapped easily (one component, one settings file), since glass is still being refined. Use it on the website now. The buttons inside the hero animation must use the same component, so a glass change updates them too.
- Remove the caption pill ("Claude publishes it to Aero" etc.).
- The animation is "really cool" and about the right speed. Keep the angle, but it mustn't overlap the Publish, Test, Review timeline. Make those three clickable to jump the video to that step.
- The publish part (paste prompt, send, switch tab, it's there, Visit opens a new tab) is the best bit.
- Going back and choosing "User test this site" happens too quickly; show that click clearly. Copying the link is a bit much.
- Sharing idea: open WhatsApp Web and send the link to someone; they receive it in their own WhatsApp Web on another screen, angled the other way, with different people in it. That's how to show it's someone else.
- Maya: no laptop frame. Use a second screen tilted the other way.

**Other sections and pages**
- The other homepage sections are good for now.
- Features page: too many blue gradients. Section titles get no gradient background (almost no background). At most 6 boxes per section: group features (e.g. upload methods as one, tasks and welcome messages as one) while still mentioning each.

## 24 Oct 2026 (late): feedback on website round 5
**Glass**
- Round 5's caustic looks stronger than the one agreed before, and the slab shows a very thick line of glass. The caustic may be getting confused with the lighting.
- Wanted: a control panel with the buttons and nav in place, where Duane sets the strength of each effect himself (caustic, key light following the mouse, lift, edge thickness...), with a note on how each one works.
- The nav's refracting strip over scrolling content looks too thick.
- First setting from the control panel (25 Oct, "what I have so far"): Subtle with the bottom wall, rim reflection and drop shadow off, white fill a touch clearer. Saved in `website-v5/glass-panel/saved/`. Too many settings: the panel now has a simple mode with 8 sliders.

**Homepage**
- Remove the hero's pause button: it clashes with the test interface.
- The video is a bit too fast, but he likes it overall.
- The task panel should be on the left. Show the voice as the real tester UI does.
- Make it a proper loop: after the review, go back to the main UI, go to Publish, copy and paste the prompt again.
- No gradient behind the hero: white. Tighten the title, subtext and links; they take up a lot of space.
- It isn't clear that Maya is on a different computer. Make the whole video easier to follow for a newcomer, for example Visit opens a new tab and then the page loads.

## 24 Oct 2026 (evening): feedback on website round 4
**Glass and buttons**
- Buttons: go back to the slab of thick glass (rounded rectangle with depth), not the rounded pill.
- Bring back the caustic effect: the button picks up light and colour from what is near it, as in the decided V3 glass. Round 4's buttons lacked it.
- Hover: combine "key light follows" and "Lift". Tone the key light down to a slight effect. It suits the white glass button; it doesn't look good on the black button.
- The top nav must be glass. Round 4's wasn't.

**Homepage hero**
- Go back to the earlier liked hero: the screen at an angle with no background panel behind it. Show one screen, not floating windows.
- Layout still open: maybe buttons under the headline with the description to the side.
- The animation has the right steps but runs a little too fast. Add a cursor for the person's own actions, and highlight each effect at the moment it happens.
- After Claude publishes, show the site in Aero and the live site in a browser. Then back in Aero, go to Test.
- Test must read clearly as a user test. Maybe a phone alongside, maybe a webcam (Aero records screen and voice, never the camera, so a webcam can't be shown).

**Sections and content**
- Round 4's Publish, Test and Review animations were broken (they collapsed while playing), so they still need reviewing.
- No "Coming from Figmafolio?" strip. Put Figmafolio's features (custom domain, password, versions, testing) under their own sections.
- Price comparison must include Maze, and compare like with like in the same unit (always per month).

## 24 Oct 2026: feedback on the homepage rework (round 3 of the homepage)
Rounds named: 1 = round 5 A (liked), 2 = rework on round 5 A's structure, 3 = the previous round.
**Hero**
- The hero animation must tell the **three steps, quick and dynamic, showing all the features** (as round 1 did), not one slow screen: (1) Publish: someone in the Claude app with their site in the preview on the right, one prompt, then it's live on Aero; (2) Test: share the link, another browser window, someone opens it and does the test, their voice shown; (3) Review: the analysis (today's session screen), **in dark mode**; the rest of the page light. Keep the **progress bar along the bottom** showing which stage it's at. Pace: quicker than round 2 (too slow, prototype didn't move).
- No "Example session" or "Recorded replay" labels on the homepage: simple and confident.
- Rework the whole hero area; buttons maybe not under the headline.
- Under the hero: keep the small blue icon and text for the three steps, but as lines that fill in blue like a timeline (all black is too much).
**Proposition and copy**
- "Watch people use it" sounds weird. Review the whole proposition: speed, one prompt to publish, an easy place to manage your work, use it as a website, test it straight away ("get feedback on it instantly", "test it immediately"). Avoid cliché ("in seconds"). The ethos: less time on tedious things; "I can't think of a quicker way to publish something and then test it, with very little set-up, on one platform: fast, simple, cheap, even free."
- Writing: round 2's copy is closest.
- "From prompt to first session" section may no longer be needed (the hero tells it).
- "Priced for one designer" (not a corporate) is liked; move it elsewhere.
- Homepage pricing: compare competitors' self-serve prices like for like (not panels), rather than only our own plans.
- "For people who make things": think through archetypes; each step has its own advantage (publish: no tech knowledge, no hosting or domain jargon; test: user-testing pain points removed, no software for testers; review: no hours going through recordings, automatic, still a good reading experience).
- Use cases and scenarios, from real pain points (Reddit, forums): e.g. a portfolio from a folder of work via one prompt; a product idea the night before, a prototype sent to 3 people, insights by morning.
- Everything Figmafolio offers, Aero has; say so, even briefly: custom domain, password protection, testing.
- Study Maze and competitors' copy and language.
**Sections**
- Publish, Test, Review sections: round 1's layout (big hero then text and image per section) is the nicest, but not all on one UI element; round 2 too zoomed out with needless labels; round 3 lazy (two UI elements stacked). Each section's image is a **subtle, targeted animation** of its specific UI: pasting the prompt then published; sharing the link then someone opening it and recording; the session voice then all sessions (more abstract). Each has its own sell: one prompt to publish (also HTML upload and Figma, in text or UI); just share a link, no software for testers; transcribed automatically, insights ready, synthesis across sessions.
- **Step colours change: Publish blue, Test green, Review (analysis) orange.** Possibly a coloured pill label per section (Publish in the blue pill), since the washes are subtle and each step has many features.
- Gradients can change per section; maybe they slowly move or shift over time (even in the app), if not too much with the animations.
- The Questions section wastes white space; tighten it.
**Type and brand**
- Headline full stops: use the logo's round dot (Geist's own full stop is square). The logo's blue dot can be slightly bigger. No blue dot on small labels ("Example session", "Prototype hosting and user testing").
- Round 3 of the brand rounds used the blue dot in headers well.
**Buttons and glass**
- The caustic (V3) glass stays decided; it must be visible: use it where it reads (the top nav, Sign in as it scrolls over the page, buttons on gradients). Buttons don't need to get bigger. Explore hover options where the light refracts differently as if the button lifted, without moving or resizing (e.g. the cursor moving the light). Options, plus a simple one.
**Site structure and SEO**
- Every top menu item is its own page (Features, not Product). Features lists every feature of the app, grouped under Publish, Test, Review.
- A blog like HeyBooking's: dated posts for features shipped over time, so the site looks active. Now or later, don't forget it.
- Keep the hundreds of SEO task pages in the plan.
**Product ideas noted**
- AI follow-up questions for tasks during a test (not built).

## 23 Oct 2026: next phase, the website
- **Next: a homepage round on the v3 UI**, then the video storyboard, one feature page and the SEO template, then the build in aero-landing-page.
- **Rotating headline**, as HeyBooking did: the made-with part changes ("Publish your Claude artifact", "...your Figma prototype", "...your Lovable app", "...your HTML site"), so people see what they can bring. The rest of the line stays ("Watch people use it.").
- ~~Hero: one big real app window with a short calm loop (published, then a session arriving).~~ Replaced 23 Oct: **keep round 5 A's hero**, the whole app at an angle with someone's session being reviewed (true to the app: no cursor, no live typing). **Publish, Test, Review each show a large real app screen**; the timeline is not a headline feature. Never mention `claude mcp`: "one prompt to publish".
- **Node 20 upgrade** opened as its own PR now (deadline 30 Oct).

## 23 Oct 2026: answers on the questions page
- **Home:** layout A, what's new first with sites and tests beside it.
- **Sample project: personalised.** A silly one-page site made from the person's name and what we know, plus a finished test on it. Labelled Example, deletable.
- **Private is not password.** Password protection is its own feature. Private means people from outside (not signed in to the account) can't open the address.
- **Test link: short**, as today (today's form is the app address, the test name and `?test=1`).
- **Custom domain and favicon on tests:** paid plans only.
- **Keep a switch to stop taking new sessions** on a test.
- **After "Now test it",** the test opens on Setup.
- **Your own "Preview as tester" runs are free** and kept out of Insights; they show as "You".
- **Figma prototype link** offered under New site and under Tests.
- **Sessions newest first** (numbers never change).
- **Insights ranks by severity first** (Critical, Major, Minor), then how many testers.
- **Sessions open in Watch**, then remember each person's last choice.
- **Tasks can have an optional description.**
- **Tester screen light or dark is automatic**, from the prototype's background colour.
- **No timer for testers.** Keep a recording indicator ("just helpful to know it's being recorded"), in the new style; time is still recorded.
- **Recent tests (up to 5) listed under Tests** in the sidebar.

## 23 Oct 2026: after the app UI v2 board ("overall looks amazing")
- **Sidebar: improve today's**, don't replace it. "Aero." at the top with the collapse arrow; the account stays bottom left; no separate workspace name at the top.
- **A sample site and a sample test in every account by default** (open: personalised or fixed, see the questions page). It affects the first run; the first-run page still looks good.
- **Gradients must be nailed**: the three step washes match the marketing material (Publish, Test, Review), drawn to the standard of the OpenAI-style references from round 3; an uploaded site's own colour can tint its wash.
- **Site page:** no "Test it if you like" push (testing lives in the site's menu, e.g. "User test this site"). After publishing, go to the site's page in Aero, not the live site.
- **"Open as tester" becomes "Preview as tester".**
- **Tester task panel:** a square panel the tester can move out of the way, with a separate timer, and both "Done" and "Couldn't do it".
- **Sessions list needs filters**, also in the all-sessions view.
- **Session review:** looks good; tidy the transcript (cleaner, more even).
- **Insights timeline:** better UI, aligned with the session timeline.
- **Marketing:** the component versions suit feature pages; general marketing keeps the earlier real-UI pages he liked.
- **Questions page** for the open product questions, with pictures and inline answers.

## 23 Oct 2026: after the UI directions board
**Look**
- **A (Studio) is the base.** "Looks great, feels like Figma, which isn't bad." Round 5 versions were too busy.
- **Dark mode too**, especially for session review (video, prototype, sound); demos and videos of session review in dark.
- **Buttons: ink.** Fully rounded pill only where it's needed (a floating task pill), rounded rectangle elsewhere. Still a little glassy: the V3 glass agreed earlier, kept subtle. Soft graphite "isn't bad" as a fallback.
- **Logo: "Aero." in Geist 500 with the blue dot.** Blue is the secondary or tertiary colour: the dot can become the loader, the playhead, the video player accent.
- **B's colour is too much**: end-to-end colour, gradients and coloured tiles feel basic and assume every project is linear (someone may only have a site). A subtle wash is fine: Publish wash before upload, and after upload the wash could pick up the site's own colours very slightly.

**Structure**
- **Sites and Tests stay separate.** Combining them is more confusing. Sites come first naturally; a site can become a test (its own test link). People can also go straight to a test. Both should get custom domain, favicon and so on.
- **Site to test copies** (Duane, 23 Oct): "Test this site" makes the test its own copy with its own link; the test is then updated from the test, never affecting the live site. The reverse works the same way ("Publish as a site" copies). Simpler than keeping versions in sync. Both keep their own versions.
- **Going straight to Test** hosts the prototype under the test (versions, domain, favicon), shown only under Tests.
- **New sites are public by default** (anyone with the address), with a switch to make them private.
- **Lists:** sites as blocks with a real preview (screenshot, cached iframe); tests as a status line (sessions, live or not). Tests can show a preview too.
- **Sidebar:** keep it collapsible (today's arrow). Maybe the workspace name at the top instead of the logo. Maybe show a single site or test in the sidebar when there is only one.
- **Empty states must teach the features without overwhelming.** None of the empty states so far convinced; D's empty player didn't make sense.
- **Home "what's new"** as a timeline of events is interesting (could include site visits); check it can be built.

**Sessions and review**
- **Each session is a tester with a name.** Ask testers their name at the start (today it says "Anonymous Tester"); when the owner tests with "Open as tester", record "You".
- **Each session gets a summary**: per task when tasks were set, a plain session summary when not, and a clear "no audio" state. A big button to go deep into the session with video. Show all the details (browser, time, device).
- **Cross-session analysis is its own overall place**, not under the Sessions tab (maybe its own tab, maybe Home; needs an empty state). Views by task, by theme, by priority; longest task, most friction; summary and scores first, detail after. Keep links to each session.
- **Session review:** A's layout "looks really cool", dense. Tasks on the player timeline; tags beyond friction (good, delight, critical) with filters; word highlight in the transcript; click a line to jump; flexible layout (video small or big, a reading mode with notes vs a video mode). Keep "Download transcript" and "Download video". Research how pro tools lay out transcript, video and insights before deciding.
- **Liked:** C's lead quote; D's sound bite with waveform, playable inline (one play control, not two); D's task timeline and quote cards with play; "4 of 5 testers". D's shared-clock bars and B's session side panel were not clear.
- **The prompt flow is a prompt**, not a connector (true in the code: the prompt calls Aero's API with a key). Don't ask to publish before there is a link, file or prompt.
- **Create:** one guided flow per source (pick Figma, HTML or prompt, then that flow; switching goes to the other flow). C's "Done" steps plus round 5's radio choice. B's create is too much.
- **Upload:** A liked. B's guidance and "Now test it" setting the test up straight away liked. Settings (name, badge, domain) can sit on the site's one page. E's update and free 7-day notes liked; its "Run test" button too big.

## 23 Oct 2026: after the app UI round
- **A step was missing: UI directions before components.** Before tightening components, show each main screen (home, sessions, session review, publish from a prompt, upload HTML, review across sessions) drawn in each direction (A, B, C, D) next to the app UI round and today's app; decide what works and what doesn't; then do the detailed components. The app UI round is good work to reuse and tighten after that decision.
- **Marketing versions of components are still to do:** the real component, simplified and bigger, for the website, videos and cards.
- **Primary button colour not decided.** Black "looks nice", but explore button options in the directions stage first.
- **Logo not decided.** "Aero." with the blue dot is still the favourite, but earlier mockups used "Aero" in full and other forms; explore in use.
- **Avoid patterns that look AI-made:** white cards with a coloured stripe down one side; icons sitting in pastel rounded boxes.
- **Work as a team of roles** (marketer, brand, copywriter, UX, UI, information architect, animator, graphic designer), as in round 5.

## 23 Oct 2026: after the round 5 mockups
- **UI first, then the website.** Design the whole app UI and the shared design system first; the homepage, content pages and videos are rebuilt on it afterwards.
- **One design system, two repos.** It lives in figmaApp (`docs/brand/` and `src/styles/aero-design-system.css`). The same files are copied into aero-landing-page as we go. Every synced file carries a `version:` header; whoever touches it takes the newest version in either repo, ports any newer change back, then copies it across. See `DESIGN_SYSTEM_PLAN.md`.
- **Marketing components are simplified real components.** The website, animations, videos and illustrations use the app's own components in a demo mode with example data, not hand-drawn copies, so UI changes flow through.
- **Direction to iterate:** A (Studio) as the base: one big hero showing the real app. Then three sections, **Publish, Test, Review** (not Watch/Read), each on a soft gradient of its own colour (B's clarity, A's softness, no colour in the nav). A little real context from C (one tester, one Sunday morning), not the full story.
- **Logo:** A's "Aero." in Geist with the blue full stop is the favourite. B's Funnel Display is out.
- **Keep these lines:** "One prompt and it's live." "Made for people who make things." "In their own words." "From prompt to first session."
- **Video:** follow A's in-app style, slower, as separate scenes: the Aero dashboard (a made-up studio name, never Duane's) → Claude building the page (Claude's own UI, accurate but simplified) → one prompt → back in Aero, published at a real-looking URL → create a test → someone else, on their own computer, takes the test → results. Keep D's progress line along the bottom and C's voice highlight with insights.
- **Be true to the app** in every mockup and video (Duane's point, 23 Oct). For example:
  - The transcript is made after the session. Highlighting words while a recorded session plays is true, and liked: keep it.
  - Tab recordings show no mouse today. Can it be recorded? Yes, with work: see `research/cursor-recording.md` (full cursor for HTML sites through our overlay script, clicks and misclicks for Figma through Figma's Embed API). Until that ships, don't show a moving cursor in a replay.
  - Keep Aero's interface and Claude's interface visibly separate.
  - Use real-looking URLs (name.aeroapp.ai, aeroapp.ai/...).
- **No stock photos.** They look fake; use illustration and animation instead.
- **Must design:** the tester screen (what testers see), with tasks over prototypes of any colour, and every variation: no tasks, which tab opens after creating a test, and so on.
- **More guidance everywhere:** explain how transcription and insights work, in the app and in content pages.
- **SEO:** hundreds of task pages later (publish a Claude artifact, publish a Lovable app, publish a Figma prototype, test a Figma prototype...). Only keep a "who it's for" section if it earns its place for SEO.
- **Glass:** the V3 glass ("Snell-law capsule refraction, Fresnel edge reflection, key-light specular") is the pick, pill or rounded rectangle depending on the design. It must work inside the app too.

## 22 Oct 2026: brand rounds 1 to 4
- Round 1 rejected. Timecode looked like audio software, Contrail like an airline, Redline like a wireframe; Cobalt was closest but old school.
- Round 2: Index looked like a train; the set felt too space-related; caustic buttons were "too much". Full stop (today's "Aero." refined) "looks expensive".
- Round 3: liked the Full stop logo and its blue dot, the pocket.aeroapp.ai window, Precision's dark angled app window (and a light version), Plain's colour-wash cards, a little of Canvas's colour. Disliked the Dot (dot matrix) direction and the search bar. Unsure about round versus square buttons.
- Round 4: Studio's sticky note forced and Caslon too elegant; the sans liked but the headline too bold; cursor name tags forced; options too similar. Asked for real mockups of homepage, app and content by a team of roles.
- Glass: buttons must take colour from what is near them, subtly, by distance and amount, like his original engine. V3 picked.

## 22 Oct 2026: strategy (from the research dossier)
- Homepage lead: the loop. "Publish your prototype. Watch people use it. Same link."
- Free sites: keep the 7-day window, say it clearly.
- Test sessions: move to a monthly allowance and keep history (proposed 3 / 10 / 30 / 100, to confirm when built). Not live yet.
- Upload your own video: later, hidden inside a test, paid plans only, about 60 minutes, consent box.
- Fix-soon list: separate small changes, each approved by Duane.
- Site counts per plan: enforce them; people already over keep their sites but can't add more.
- Scope: website plus the app dashboard and first run.
- Pro extras: keep priority support, drop the portfolio review.
- No founder or "one person" on the site. An About page, if useful for SEO: made by UX and UI designers with airline, banking and travel app backgrounds; no names or places.
- Change Aero files freely; flag anything shared with Figmafolio (Clark owns Figmafolio) before merging.
- AI stays in the background: named only on the way in ("built with your AI tool") and the way out ("transcribed and summarised").

## 21 Oct 2026: repair
- AI back on OpenRouter with a fallback list (GLM flash, then Qwen flash); synthesis runs Qwen first.
- Transcription runs once per session (transaction claim).

## 26 Oct 2026: site tests in one tab
- Site tests run in one tab for sites Aero hosts: the site sits in a full-viewport frame, one Start press shares this tab (Chrome's "share this tab" prompt, no Window or Screen option, no macOS Screen Recording dialog) and asks for the microphone.
- The two-tab flow stays only as a fallback (test page not on an aeroapp.ai host, or a browser that is not Chromium), and asks for tabs only.
- **One tester panel only (28 Oct).** There must never be a second or backup panel. In a one-tab test the panel is drawn on the test page above the frame (movable frosted glass, tasks, end the test), so it survives outside links, 404s and sites that rewrite their own page, and it is in the tab recording. The site's overlay only reports page loads there; it draws a panel only in the two-tab fallback. The panel starts bottom left. Board with every state and the open picks: `app-ui/tester-panel.html`.
- Setup labels are sentence case; "Customise" not "Customize"; "From: <site>" appears once (the header).

## 26 Oct 2026: core pages, Figma and tests (later the same day)
- Test page tabs: Sessions, Insights, Setup. No Share tab.
- Site page becomes one page (sections, not tabs); old tab links scroll to their section.
- /t/ short test links: low priority, in TODO.
- Figma route: paste the link first; converting and the plugin sit under "Other ways". One Figma link to start; screen-size links later in Settings.
- Guide people to set Figma sharing to "Anyone with the link can view" so testers need no Figma account. Figma breakpoints for Aero: later, in TODO.
- Onboarding popup: one design for everyone (no layout A/B), "Figmafolio, upgraded" upsell copy, video zoomed in.
- Tester UI matches the website demo: a separate glass "Recording" pill, the frosted task panel, flat switches on settings pages.
- A silent session says "Nothing was said", never "Transcript arriving".
- New site page: heading "How is your site made?" (neutral, not conversational), no subtitle; tiles in this order: Upload HTML, Claude or ChatGPT, Figma. Tiles on top, the chosen way below, fields and "What happens next" in the right column; no Back or Close.
- The prompt path needs no name: the site keeps its generated address and can be renamed later. Say "prompt", not "agent", in the UI.
- Drafts: only saved after real input, shown in one "Unfinished" row, never as cards in the Sites grid. Bigger site cards, closer to the demo.
- Work runs on Sonnet agents by default, conservative with tokens.
