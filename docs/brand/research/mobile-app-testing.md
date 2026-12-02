---
brand-sync: figmaApp docs/brand is the source. Copy this file unchanged to aero-landing-page/docs/brand/.
version: 2026-12-01.2
---

# Can Aero user-test mobile apps? (research, 1 Dec 2026, task 453)

Question from Duane: what works on a phone today, what a web port would lose, whether there is an easy way to test a real native app, and whether our own event tracking would help. Research only. No code changed.

## Short answer

Partly. Aero tests prototypes and sites in a browser tab. On a phone that works today only for Figma tests, and only the voice is recorded. HTML site tests are blocked on phones. A real native app cannot be tested in Aero today, and I found no simple connect-and-go API for it. The nearest route is streaming the app into a browser tab (Appetize) so Aero's existing recording works from a computer. Building our own tester app is large and not recommended.

## Already decided or answered

- **Open, not decided:** `docs/TODO.md` has "App fact to settle: HTML/site tests are blocked on phones... Decide whether phone testing of sites is wanted." This note gives the facts for that decision.
- **Known and recorded:** `research/strategy-dossier.md` and `research/app-ux-review.md` say HTML tests are desktop only and Figma tests on a phone record voice only. `research/proposition-research.md` records that Lookback's iOS testers and Lyssna's mobile recording need an app installed, and that Aero's testers install nothing.
- **Covered elsewhere:** the tester's cursor and clicks are in `research/cursor-recording.md` and the backlog ("Cursor and clicks for HTML tests").
- **Not covered before this note:** native app testing, phone accessibility settings, and our own analytics. Nothing in `docs/brand/DECISIONS.md` mentions phones or apps.

## 1. What works today on a phone

**Figma test opened on a phone** (`WelcomeFlow.js`, `UserTestingTester.js`):

| Recorded | Not recorded |
|---|---|
| Voice, and the transcript after the session | The screen. Phone browsers cannot share a tab |
| Task done or stuck, and the difficulty rating | Taps, scrolls and swipes (the Figma embed sends no events today) |
| Device facts at the start: device type, browser, OS, language, screen and window size, country, region, city (`sessionMetadata.js`) | The camera (never used, by rule) |

**HTML site test opened on a phone:** blocked. The tester sees "Open this link on a computer" (`UTHtmlController.js`), so nothing is recorded.

**Why the screen is missing:** `getDisplayMedia`, the browser call that shares a tab, is not available in Chrome for Android or Safari on iOS ([web platform status](https://web-platform-dx.github.io/web-features-explorer/features/screen-capture/), [Can I use](https://caniuse.com/wf-screen-capture)). That is a browser limit, not an Aero choice. The microphone does work on both.

**Phone accessibility settings, what a web page can read:**

| Setting | Can we read it? | Notes |
|---|---|---|
| Dark mode | Yes | `prefers-color-scheme` |
| Reduce motion | Yes | `prefers-reduced-motion` |
| Contrast | Yes | `prefers-contrast` (check support per browser) |
| Text size | Roughly, as an estimate | Firefox on Android scales page text with the system setting. Safari on iOS does not unless the page uses `font: -apple-system-body` ([Adrian Roselli](https://adrianroselli.com/2026/02/honoring-mobile-os-text-size.html)). Google measures a test element to work out the iOS size ([CSS Working Group explainer](https://drafts.csswg.org/css-env-1/explainers/env-preferred-text-scale.html)). Chrome on Android has its own text scaling setting ([Discourse thread](https://meta.discourse.org/t/accessibility-automatically-selecting-a-larger-text-size-for-visually-impaired-users/203618)) |
| Screen reader | No | Browsers do not tell pages whether a screen reader is running, on purpose, for privacy ([BOIA](https://www.boia.org/blog/analytics-tools-cant-track-screen-readers-and-shouldnt)). Native apps can ask, a web page cannot |

- **Effort:** small. A few lines in `collectSessionMetadata()` plus a row on the session page. Works for Figma phone tests today, because the tester page (Aero's) reads these settings, not Figma.
- **Truth rule:** show text size as "estimated", never show a screen reader flag as measured. If a screen reader matters, ask the tester a plain question instead (optional, on the welcome screen).
- **Privacy:** these flags can point to a disability. Tell the tester on the welcome screen, store coarse flags only, and decide who sees them.

## 2. Port to the web, or use Responsive

Responsive (the Figma plugin and the Responsive page) makes phone-size frames and breakpoints. A tester can open that on a phone or in a phone-width frame on a computer.

**What the real app has that a web version loses:** native gestures and haptics, the system keyboard and back behaviour, safe areas and notches, permission prompts, notifications, camera, biometrics, deep links, switching between apps, real performance, and VoiceOver or TalkBack and system text size working as the app intends. A browser also adds its own address bar and controls.

**What the port is good for:** layout, flow, copy and first impressions. It is poor for anything that depends on the phone itself.

| Option | What testers do | Recorded | Effort |
|---|---|---|---|
| A. Figma phone frames, as today | Open the link on their phone | Voice and task results, no screen | Done |
| B. Same prototype in a phone-width frame on a computer | Open the link on a computer | Screen and voice, as a normal test, but not a real phone | Small |
| C. Let HTML site tests run on phones | Open the link on their phone | Voice, tasks, and (once built) a tap and scroll track, still no screen picture | Medium for the track, large if a picture is wanted (a DOM replay) |

**To decide:** whether phone testing of sites is wanted (the open backlog item). My view: not yet. Ship the cursor and click track first (it is already in the backlog), then reuse it for touch.

## 3. A real app on the phone

I searched for a Zernio-style option: connect once, and it just works. I did not find one for recording a tester using a native app. The options are below.

### A. Stream the app into a browser tab (Appetize)

- Appetize runs real iOS and Android builds on cloud devices and streams them to a browser, with nothing to install ([Appetize docs](https://docs.appetize.io), [embedding](https://docs.appetize.io/platform/embedding-apps)). The app goes in an iframe, and a JavaScript SDK can control it ([SDK](https://docs.appetize.io/javascript-sdk)).
- A tester on a computer would open an Aero link, and Aero would record the tab and the voice exactly as today. The stream is just pixels in the tab, so no new recorder is needed. There is no cursor, same as now.
- **Effort:** small to try, medium to build in properly. The trial needs no code: publish a one-page HTML site that holds the Appetize iframe, then run an ordinary Aero test from a computer. I have not tried this. A proper version adds an "App" source to the create flow and stores the Appetize link or key.
- **Limits and costs I could not confirm:**
  - Entry pricing from third-party listings ranges from about $40 to $89 a month for 500 streaming minutes and 3 active devices ([Techjockey](https://www.techjockey.com/us/detail/appetize), [DEV Community](https://dev.to/pratiksha_patil_2422d808e/the-cheapest-way-to-embed-your-native-app-in-the-browser-for-testing-1g24), [Gappsy](https://gappsy.com/tools/appetize/)). One listing puts "Embed your apps" on a $449 a month Premium plan ([SpotSaaS](https://www.spotsaas.com/compare/appetize-io-vs-appect)). I could not load Appetize's own pricing page, so check it before anyone plans on this.
  - It is a simulator or emulator in the cloud, not the tester's phone. It will not show real touch feel, camera, sensors or push notifications.
  - The designer uploads their build to a third party. That matters for unreleased apps.
  - Build requirements for iOS (a simulator build, not an App Store file) need checking in Appetize's iOS upload guide.

### B. A tester app on the phone (what other tools do)

| Tool | How it works | Source |
|---|---|---|
| Maze | Testers install the Maze Participate app. An "App Test" block gives them a link or instructions. Records screen and voice. iOS 16.5 or later and recent Android | [Maze help](https://help.maze.co/articles/2133745485-mobile-testing-with-maze), [Maze mobile testing](https://maze.co/features/mobile-testing/) |
| Lookback | Testers install Lookback Participate, which records the whole device screen while they use your app. The iOS SDK also records touches | [Lookback help](https://help.lookback.io/en/articles/3851086-how-to-test-apps-with-lookback), [CocoaPods](https://cocoapods.org/pods/LookbackSafe) |
| UserTesting | Testers install the UserTesting app, which records the screen, gestures and voice. iOS builds go through TestFlight | [UserTesting mobile testing](https://www.usertesting.com/solutions/use-cases/mobile-testing), [help](https://support.usertesting.com/hc/articles/4405237675539) |
| UXtweak | Testers install a recorder app next to your app (App Store, TestFlight, Google Play, APK, prototype or web view) | [UXtweak](https://www.uxtweak.com/?p=1268) |

- Every one needs the tester to install something. That breaks Aero's promise that testers install nothing (`research/proposition-research.md`).
- Aero building its own would mean a native iOS screen-broadcast extension, an Android screen-capture service and two store reviews. **Effort: large.** Not recommended.
- None of these offered a small public API I could find that Aero could call to run a native test for its users.

### C. An SDK inside the designer's own app

- Microsoft Clarity is free and has mobile SDKs for Android, iOS, React Native, Flutter, Cordova and Ionic (iOS not for Cordova and Ionic). It records taps and rebuilds the session as a walkthrough-style video ([Clarity docs](https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview)). Data can take 30 minutes to 2 hours to show.
- PostHog has mobile replay for Android, iOS, React Native and Flutter, with screen recordings, network requests, logs and touches ([PostHog docs](https://posthog.com/docs/session-replay/mobile)). UXCam captures screen snapshots and touch events ([UXCam docs](https://developer.uxcam.com/docs/how-session-recording-works)).
- These watch real users of a shipped app. They do not run a task-based, think-aloud test, and the designer has to add code to their app. **Effort for Aero:** small (a guide page), but the data would live in the other tool and it does not fit "paste a link, send it, review".

### 3b. Follow-up: could Aero ship its own tester app? (added 1 Dec, evening)

Duane asked for a clearer answer on the first idea: an Aero app on the tester's phone that records the screen and voice, against adding code to the designer's app.

**Short answer: yes, it is possible, and it is what Maze, Lookback, UserTesting and UXtweak do.** It is two native apps (iOS and Android) plus the upload and review side Aero already has. It is not a connected API.

**How it works on iOS**
- Recording another app's screen goes through ReplayKit and a Broadcast Upload Extension, a separate process. In-app capture only sees your own app ([Fora Soft](https://www.forasoft.com/blog/article/how-to-implement-screen-sharing-in-ios-1193)). ReplayKit cannot record just one view or app ([Apple forums, DTS reply](https://developer.apple.com/forums/thread/842905)).
- The tester must start it themselves from the system broadcast picker, with a consent prompt each time ([Apple Platform Security](https://support.apple.com/guide/security/seca5fc039dd/web)). Apple's forums say there is no way to start it in the background ([thread](https://developer.apple.com/forums/thread/839450)). Maze and UserTesting both ask the tester to pick their app in that list and press Start Broadcast ([Maze help](https://help.maze.co/hc/en-us/articles/37592125330707), [UserTesting help](https://support.usertesting.com/hc/en-us/articles/4405237024531-How-do-I-use-the-UserTesting-App-for-iOS)).
- The extension has a hard 50 MB memory limit. Teams downscale to about 720p and use the hardware H.264 encoder ([Fora Soft](https://www.forasoft.com/blog/article/how-to-implement-screen-sharing-in-ios-1193), [Twilio](https://github.com/twilio/video-quickstart-ios/blob/master/ReplayKitExample)). Vendors publish lighter building blocks for this ([AWS IVS](https://aws.github.io/amazon-ivs-broadcast-docs/1.7.1/ios/Classes/IVSReplayKitBroadcastSession.html)).
- Touches are not in a system screen recording on iPhone and iPad ([Apple Community](https://discussions.apple.com/thread/256040221)). So on iOS expect screen and voice, no taps.

**How it works on Android**
- The MediaProjection API captures the screen. The OS asks for consent, and the token is one use ([Android docs](https://developer.android.com/media/platform/av-capture)). From Android 14 the tester can share a single app instead of the whole screen ([Android docs](https://developer.android.com/media/grow/media-projection?hl=en)).
- The app needs a foreground service of the media projection type, declared in Play Console with a description of what it does ([Google Play help](https://support.google.com/googleplay/android-developer/answer/13392821)).
- Taps: UserTesting asks testers to switch on "Show taps" in Developer options so taps appear in the video ([UserTesting help](https://support.usertesting.com/hc/en-us/articles/4405196389011-How-to-show-taps-on-your-Android-device-during-an-App-test)). Its Android app also asks for a permission so it can draw gestures on screen ([UserTesting help](https://support.usertesting.com/hc/en-us/articles/4405202074771-What-permissions-do-I-need-to-allow-on-Android)).
- I did not research Android's accessibility service rules, which is the other way to see taps. Check Google Play policy before relying on it.

**What the tester goes through (all of them):** install the tester app, allow the microphone, allow screen recording each session, open the app under test (a TestFlight, store or APK link given in the task), then come back. Maze redirects desktop visitors to a QR code ([Maze help](https://help.maze.co/articles/4392491970-testing-on-the-maze-participate-mobile-app)). Maze says its app updates go through store review that takes days ([Maze help](https://help.maze.co/articles/9806022301-understanding-mobile-app-testing-limitations)). Aero's "testers install nothing" promise would not hold for app tests.

**What Aero would build:** an Android app and an iOS app (with the extension) that open from a test link, record screen and voice, and upload to the storage and transcript path that already exists; a link and QR flow; an "App test" task that holds the build link. Effort: large. The first proof (record screen and voice to a file and upload it on one platform) is medium.

**Own tester app against code inside the designer's app**

| | Aero tester app | SDK in the designer's app |
|---|---|---|
| Designer adds code | No | Yes, and ships a build |
| Tester installs | Aero app, plus the app under test | The designer's build only |
| Task-based, think-aloud test | Yes | No, it watches real use |
| Taps | Android yes (Show taps), iOS no | Yes, with coordinates ([UXCam docs](https://developer.uxcam.com/docs/how-session-recording-works)) |
| Fits "paste a link, send it" | Closer | No |

**Cheaper than Appetize, if streaming is still wanted**
- Appetize's own pricing page lists 30 minutes a month and 3-minute sessions on the free plan, then 500 minutes and $0.06 a minute after that on paid plans, with "Embed your apps" as a plan feature ([Appetize pricing](https://appetize.io/pricing)). One review puts white-label embedding on Premium and above ([Tech Insider](https://tech-insider.org/appetize-io-vs-genymotion-cloud-vs-browserstack-2026/)). The plan columns did not load clearly, so confirm which plan includes embedding.
- tapflow is open source and self-hosted: iOS simulators and Android emulators in a browser, with a REST API, but the agent must run on a Mac ([README](https://raw.githubusercontent.com/jo-duchan/tapflow/main/README.md)). NativeBridge claims $19 a month in its own promotional post, so treat that as unverified ([DEV Community](https://dev.to/pratiksha_patil_2422d808e/the-cheapest-way-to-embed-your-native-app-in-the-browser-for-testing-1g24)). Genymotion Cloud and BrowserStack App Live are aimed at developers and do not offer white-label embedding ([Tech Insider](https://tech-insider.org/appetize-io-vs-genymotion-cloud-vs-browserstack-2026/)).
- All of these are simulators or emulators, not the tester's own phone, and need a build uploaded.
- I found no service that records a tester's real phone and hands the recording back through an API Aero could call.

## 4. Our own analytics

Building our own event tracking would help phone web sessions in one useful way: on a phone the data worth having is taps, swipes, scroll depth, window size, rotation and the accessibility flags above, not mouse movement, which only exists on desktop. rrweb, the library most session replay tools use, records touch events as well as mouse events, although PostHog found its touch handling needed fixes for mobile ([rrweb guide](https://www.github.com/rrweb-io/rrweb/blob/master/guide.md), [PostHog](https://posthog.com/blog/mobile-session-replay)). It would only cover pages Aero serves (HTML sites through the overlay script), not Figma embeds (clicks only, through Figma's Embed API) and not native apps, and the first slice of it is the cursor and click track already in the backlog (`research/cursor-recording.md`, option 1), saved as one file per session. Until cursor tracking ships, no replay, mockup or video shows a moving cursor or tap marks, and the same rule would apply to touch.

## Recommendation

1. **Native app testing is possible; the real route is an Aero tester app (see 3b).** It is two native apps and a large piece of work, so decide it on purpose. Streaming (Appetize or a cheaper copy) is the only no-install route and covers simulators only.
2. **Smallest useful first step:** add dark mode, reduce motion, contrast and an estimated text size to session metadata and show them on the session page. Small, helps every phone session, and nothing to buy.
3. **First proof for a tester app:** a spike that records screen and voice on one platform and uploads to the existing storage path. Android first is my view, since direct installs and taps are easier there. It shows whether the experience is good enough before committing to both apps.
4. **One cheap experiment:** try Appetize with one real app, from a computer, using a published HTML page with the iframe. It tells us whether the idea is worth building. It needs Duane to open an Appetize trial, and to check the embed pricing first.
5. **Keep phone Figma tests as they are** (voice only). The UX review saw the live Share tab saying testers can open a test "on any device" while the repo says phones record voice only, so check the live wording.
6. **Order the bigger work:** cursor and click track, then touch, then decide on phone HTML tests.
7. **Website:** do not claim mobile app testing anywhere.

## What Duane needs to decide

1. Is phone testing of sites wanted? (The open backlog item. My view: after the click track.)
2. Add the accessibility flags, and should designers see them?
3. Run the Appetize trial? (Needs his account, and a check of embed pricing.)
4. Is native app testing a goal? If yes: build an Aero tester app (large), or stay with streaming for simulators (cheaper to try, not real phones)?

## Sources

- OS recording: [Fora Soft on ReplayKit](https://www.forasoft.com/blog/article/how-to-implement-screen-sharing-in-ios-1193), [Apple Platform Security](https://support.apple.com/guide/security/seca5fc039dd/web), [Android MediaProjection](https://developer.android.com/media/grow/media-projection?hl=en), [Google Play foreground service rules](https://support.google.com/googleplay/android-developer/answer/13392821)
- Tester apps: [UserTesting Android taps](https://support.usertesting.com/hc/en-us/articles/4405196389011-How-to-show-taps-on-your-Android-device-during-an-App-test), [Maze Participate](https://help.maze.co/hc/en-us/articles/37592125330707)
- Appetize and alternatives: [pricing](https://appetize.io/pricing), [tapflow](https://raw.githubusercontent.com/jo-duchan/tapflow/main/README.md), [docs](https://docs.appetize.io), [embedding](https://docs.appetize.io/platform/embedding-apps), [JavaScript SDK](https://docs.appetize.io/javascript-sdk)
- Maze: [mobile testing](https://help.maze.co/articles/2133745485-mobile-testing-with-maze), [features](https://maze.co/features/mobile-testing/)
- Lookback: [how to test apps](https://help.lookback.io/en/articles/3851086-how-to-test-apps-with-lookback), [iOS SDK](https://cocoapods.org/pods/LookbackSafe)
- UserTesting: [mobile testing](https://www.usertesting.com/solutions/use-cases/mobile-testing), [iOS install help](https://support.usertesting.com/hc/articles/4405237675539)
- UXtweak: [mobile app usability testing](https://www.uxtweak.com/?p=1268)
- Microsoft Clarity: [mobile SDK](https://learn.microsoft.com/en-us/clarity/mobile-sdk/mobile-sdk-overview)
- PostHog: [mobile replay](https://posthog.com/docs/session-replay/mobile), [how it was built](https://posthog.com/blog/mobile-session-replay)
- UXCam: [how recording works](https://developer.uxcam.com/docs/how-session-recording-works)
- Screen capture support: [web platform status](https://web-platform-dx.github.io/web-features-explorer/features/screen-capture/), [Can I use](https://caniuse.com/wf-screen-capture)
- Accessibility settings: [Adrian Roselli on text size](https://adrianroselli.com/2026/02/honoring-mobile-os-text-size.html), [CSS Working Group explainer](https://drafts.csswg.org/css-env-1/explainers/env-preferred-text-scale.html), [BOIA on screen readers](https://www.boia.org/blog/analytics-tools-cant-track-screen-readers-and-shouldnt)
- rrweb: [guide](https://www.github.com/rrweb-io/rrweb/blob/master/guide.md)
- Appetize pricing as listed by others (not the vendor): [Techjockey](https://www.techjockey.com/us/detail/appetize), [SpotSaaS](https://www.spotsaas.com/compare/appetize-io-vs-appect), [Gappsy](https://gappsy.com/tools/appetize/)
