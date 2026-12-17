# Parley: prompts for Claude Code

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\`. You get a folder called `parley`.
2. Check that `CLAUDE.md` sits directly inside that folder, not one level deeper.
3. Open a terminal there and run `claude`. It reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order, checking each in the browser (`npm run dev`) in Chrome DevTools device mode (iPhone 14 / Pixel 7).
5. Don't rename `design-system`, `data` or `reference`.

This project has **no photos**: avatars are initials and the illustrations are drawn in code, so there's nothing to download. Voices use the browser's built-in speech, so there are no paid services either.

Tip: plan mode (Shift+Tab twice) for prompt 1; `/clear` between prompts if the session gets long.

**How it reaches visitors:** phones open the app full screen in the browser (no install) and can "Add to Home Screen" for a true full-screen app. Desktop visitors see a Showcase page with the app running in a phone frame and a QR code. See the table in CLAUDE.md.

---

## Prompt 1: Project setup, PWA and Netlify
```
Read CLAUDE.md, DESIGN.md and PAGES.md first.

Set up the project in this folder (keep the existing docs and folders):
- React + Vite + TypeScript (react-ts template, in the current folder), Tailwind CSS v4 with @tailwindcss/vite, and the "@/" alias to src.
- Install react-router-dom, zustand, motion, lucide-react, clsx, tailwind-merge, qrcode.react, and dev dependencies vite-plugin-pwa and @vite-pwa/assets-generator.
- Replace src/index.css with design-system/globals.css. Copy data/demo.ts to src/data/demo.ts and design-system/motion.ts to src/lib/motion.ts.
- index.html: DESIGN.md "App feel checklist" items 1–2 (add interactive-widget=resizes-content to the viewport), theme-color #ffffff, title "Parley", a meta description and Open Graph tags.
- Icons: public/favicon.svg from the Parley logo in reference/Main.dc.html (a blue speech bubble with two yellow lines), then generate pwa-192.png, pwa-512.png, maskable-512.png and apple-touch-icon.png with @vite-pwa/assets-generator (white background).
- vite-plugin-pwa (registerType "autoUpdate"), manifest: name "Parley: AI language tutor", short_name "Parley", start_url "/app", scope "/", display "standalone", orientation "portrait", background_color and theme_color "#ffffff", the icons (one maskable). Runtime-cache Google Fonts (CacheFirst).
- netlify.toml: build "npm run build", publish "dist", SPA redirect "/*" → "/index.html" 200, no-cache headers for /sw.js and /index.html, long cache for /assets/*.
- src/lib/utils.ts (cn), src/lib/device.ts (isPhone, useIsPhone, isEmbed, forceDesktop), src/lib/haptics.ts (tap(): navigator.vibrate?.(8)).
- App.tsx with <MotionConfig reducedMotion="user"> and routes.tsx: "/" (Showcase, or redirect to /app on phones), "/app" Welcome, "/app/today", "/app/scenes", "/app/chat", "/app/review", "/app/words", "/app/progress", 404. Placeholder pages for now.
Run npm run build and npm run lint, fix every error, and show me the folder tree.
```

## Prompt 2: App frame, UI kit, tab bar and transitions
```
Open reference/Home.dc.html and reference/Scenes.dc.html (buttons, chips, cards, the tab bar, the sheet, the toast).
1. components/app/AppFrame: .app-frame (100dvh, safe areas). Wide screens without ?embed=1: centre in a 430px column with a hairline border and soft shadow on a #f3f6fb page; with ?embed=1 fill the iframe.
2. components/ui: Button (primary blue, outline, coral; 52px pills, sm 40; .press), IconButton (44px circle, aria-label required), Chip (selected = blue-soft with a blue outline), Segmented (animated pill, motion layoutId), Switch (role="switch"), Card (.card), Avatar (initials + tint), Ring (SVG ring that draws in), ProgressBar, Toast (store-driven, aria-live, blue), Sheet (bottom sheet: backdrop, slide up, drag down past SHEET_CLOSE_DRAG to close, Escape, focus trap, background scroll locked).
3. components/app: TabBar exactly as the reference (Today, Scenes, centre 58px coral Talk button → /app/chat, Words, Progress; active tab blue), ScreenHeader, TypingDots, Waveform (n bars, animated; static under reduced motion), Stars.
4. TabLayout (screen + TabBar) for today/scenes/words/progress, PushLayout for chat/review. AnimatePresence route transitions: tabScreen with direction from tab order, pushScreen for pushed screens. Only .app-scroll scrolls.
5. store/app.ts (persist to sessionStorage) with onboarding answers, signedIn, tasks ticked and reset() that clears every store.
Check in device mode that nothing zooms, bounces or flashes when tapped. Build and lint.
```

## Prompt 3: Welcome and onboarding
```
Open reference/Main.dc.html and build /app per PAGES.md.
- Intro: logo, "I have an account" link, the mic illustration (yellow circle, blue mic body with a white inner ring, blue stand) with six hello bubbles that pop in one by one and float at different speeds (wrap each bubble in a positioned div and animate the inner one, so float never fights the position), headline, sub line, Get started, the small print line.
- Steps 1–4 with the step variants, a back button, a 4-part progress bar and "n/4": language cards with check circles, reason chips (multi-select), level cards with sample sentences (lang="es") and level bars, daily goal number + chips + pace note.
- Final "Start my first conversation" (coral) saves the answers and goes to /app/today. If already signed in this session, skip to /app/today.
Build and lint.
```

## Prompt 4: Today and Scenes
```
Open reference/Home.dc.html and reference/Scenes.dc.html and build /app/today and /app/scenes per PAGES.md.
- store/scenes.ts (persisted): scene status from SCENES, conversation logs, objectives done, custom scenes.
- Today: header with the streak pill and its week strip popover, goal Ring (9 of 15), the blue Continue card (cup illustration with floating steam on a yellow circle, objective dashes, white Continue pill → /app/chat), tickable tasks with "x of 3 done" and tap(), the note from Lucía.
- Scenes: unit header and progress, ScenePath (SVG: solid blue line through done scenes, dashed after; nodes from PATH_X / PATH_STEP_Y; done = blue + check + 3 stars, current = coral + mic + pulsing ring, locked = grey + lock; labels beside each node, on the left for the right-hand nodes), SceneSheet on tap (speaker button speaks sampleLine later via lib/speech; use a stub for now), and CustomSceneCard (textarea, idea chips, Build this scene → "Lucía is setting the scene…" for SCENE_BUILD_MS → the generated scene card with Start talking). Read the custom scene from CUSTOM_SCENE_IDEAS by keyword for now.
Build and lint.
```

## Prompt 5: Speech and the scripted tutor
```
Build the two modules the conversation needs, with no UI yet:
1. src/lib/speech.ts:
   - speak(text, { lang = 'es-ES', rate = 1 }): Promise that resolves when done; picks an es-ES voice (then any "es" voice, then default), cancels anything already speaking. Also isSpeaking state via a tiny subscribe API.
   - isListenSupported(): SpeechRecognition or webkitSpeechRecognition exists.
   - listen({ lang = 'es-ES', onInterim }): Promise<string> with the final transcript; stop(); handles no-speech, permission denied and errors by rejecting with a friendly reason.
2. src/lib/tutor.ts (scripted, the only file a real AI would replace):
   - opening(sceneId) → messages for the start of a scene (from CAFE.opening; other scenes get a short generic opening from their sampleLine).
   - reply(sceneId, turnIndex, learnerText) → Promise<{ reply: TutorLine, correction?: Correction, objectivesDone: number[], suggestions: string[], hint: string, done: boolean }>. Normalise (lower case, strip accents and punctuation), match each option's keywords for that turn; no match → CAFE.fallback + the turn's hint; resolve after TYPING_MS.
   - correctionFor(text) → the CAFE.correction when the text contains "un tostada", else undefined.
   - buildScene(text) → Promise of a scene from CUSTOM_SCENE_IDEAS by keyword (jacket / phone / interview), else a generic "Your scene" with 3 goals, after SCENE_BUILD_MS.
   - review(sceneId, log) → the REVIEW object.
Add small unit tests with Vitest for the matching (tomate, "con TOMATE por favor!", "para llevar", an unknown sentence → fallback). Build, lint and test.
```

## Prompt 6: The conversation
```
Open reference/Chat.dc.html and build /app/chat per PAGES.md using lib/tutor.ts and lib/speech.ts.
- ChatHeader (back, Lucía avatar with online dot, translate-all toggle, objective pills that fill as they're done).
- Message list that keeps the newest message in view: tutor bubbles (Spanish with lang="es", optional English, Play voice with a mini waveform while speaking, Translate), learner bubbles (blue; a mistake from the correction as a yellow wavy-underlined button that opens the CorrectionSheet; the note under it), TypingDots while waiting. New messages use the message variant and are announced in an aria-live region.
- Composer: suggestion chips (tap = send that line), HintBar toggle, the coral "Tap to talk" button with a pulsing ring:
  - if isListenSupported(): listen() with interim text shown in the Listening bar (waveform), then send the transcript; on error show a toast and fall back to the next step.
  - otherwise: the scripted Listening bar for LISTEN_FALLBACK_MS, then send the first suggestion marked "Said out loud".
  - keyboard button opens a text input (16px) with a send button.
- CorrectionSheet with the struck-through wrong form, the right form, why, the pattern box, the "sounds more natural" tip, Save to words (toast, adds to store/words.ts) and Got it.
- Finishing the scene shows the green "Scene complete" card → /app/review, marks the scene done and unlocks the next one. Disable the mic while Lucía is typing.
Build and lint, then walk through the whole café scene three ways: tapping suggestions, typing, and the mic.
```

## Prompt 7: Review and Words
```
Open reference/Review.dc.html and reference/Words.dc.html and build both per PAGES.md.
- Review: stars that pop in (middle one higher), stats, How it sounded (5-segment bars that fill in turn; blue for 4, green for 5, yellow for 3), Listen to your answers (speaks the learner's lines one after another, progress bar), Fix next time (expandable), New words (selectable chips) + Add to deck (toast, tap()), Again (resets the scene) and Next: Hostel.
- store/words.ts (persisted): queue from FLASHCARDS, grades, saved words (saved words join the queue).
- Words: progress "n of 18 left", the stacked Flashcard with a 3D flip, grade buttons that fly the card off (left for Again/Hard, right for Got it) and pop in the next, swipe to grade with motion drag past SWIPE_THRESHOLD (with the card tilting as you drag), "Hear it said slowly" (speak at rate 0.75), the done state with the tally, and Your decks.
Build and lint.
```

## Prompt 8: Progress and settings
```
Open reference/Progress.dc.html and build /app/progress per PAGES.md: the blue level card with the ring drawing in, Minutes talking (Week / Month segmented, total, bars growing from the bottom with the dashed coral goal line, today in coral, tap a bar to show its minutes), skill rings, the December streak calendar (Dec 1 in column 2), What Lucía noticed, and the settings Sheet (daily goal chips, speaking speed Normal / Slower used by lib/speech, show translations by default, Reset demo with a confirm step that clears every store and returns to /app). Build and lint.
```

## Prompt 9: Desktop Showcase with phone frame and QR code
```
Build "/" per PAGES.md (Showcase).
- useIsPhone(): phones (and not ?desktop=1) redirect to /app; everyone else sees the Showcase.
- PhoneFrame: light device body (radius 56, 12px #e3e8f0 bezel, soft blue-grey shadow, no fake notch or status bar) with an iframe of /app?embed=1 at exactly 390×844, scaled to fit the viewport height minus 80px (recalculate on resize), title "Parley app preview", and chips under it that change the iframe src to each screen. Add allow="microphone" on the iframe so the mic works in the preview.
- QrPanel: QRCodeSVG of `${window.location.origin}/app` (navy on a blue-soft card, level "M", 168px), "Scan to open it on your phone. No install needed." and Copy link.
- Left column copy, install tip, "Built with React, Vite and Tailwind", back link from VITE_PORTFOLIO_URL (hidden when empty; add it to .env.example). Under 900px wide, stack the columns.
Build and lint.
```

## Prompt 10: App polish and phone testing
```
Go through every screen against DESIGN.md "App feel checklist" and fix anything missing (safe areas, 100dvh, only .app-scroll scrolls, no zoom on input focus, no tap flash, 44px targets, :active styles, the composer staying above the keyboard).
- Reduced motion: typing dots, waveforms, float and flips become static; speech still works.
- Check that no colour in the app is black (#000 or near-black); the darkest is navy #26324a.
- Lighthouse (mobile): aim for 90+ on Performance, Accessibility and Best Practices, and make the PWA installable. Lazy-load each page with React.lazy.
- Then run `npm run build && npx vite preview --host` and tell me the network URL so I can test on my phone over Wi-Fi (speech recognition needs HTTPS or localhost, so the mic will use the scripted fallback over the network URL; that's expected). List anything you could not check.
Build and lint.
```

## Prompt 11: Deploy to Netlify
```
Prepare for Netlify: confirm netlify.toml, write README.md (what Parley is, live link placeholder, phone vs desktop, how to install it as an app, the scripted tutor and how to switch to a real model, tech stack, run locally), initialise git if needed, commit, and tell me the exact steps to connect the repo in Netlify (or deploy with `npx netlify deploy --prod`).
```

---

## Optional Prompt 12: Connect a real AI tutor (good AI-engineering practice)
Only do this after the scripted version is live. It costs money per message, so it is off by default and the portfolio demo keeps working without it.
```
Add an optional live tutor behind lib/tutor.ts without changing any UI:
- A Netlify Function netlify/functions/tutor.ts (TypeScript) that takes { sceneId, scene, history, learnerText } and calls an LLM with the API key from a Netlify environment variable (never in the browser). Use LangChain (@langchain/core with @langchain/anthropic or @langchain/openai, whichever key I have) with structured output validated by zod:
  { reply: { es, en }, correction?: { wrong, right, kind, why, natural? }, objectivesDone: number[], suggestions: string[3], hint: string, done: boolean }.
- System prompt: you are Lucía, a friendly barista in Madrid; reply in short, natural Spain Spanish at A2 level; stay in the scene; correct at most one mistake per turn, kindly; tick objectives only when the learner actually did them; end the scene after the last objective.
- Safety and cost: max 300 output tokens, a per-IP rate limit (e.g. 20 requests per 10 minutes using Netlify Blobs), learnerText trimmed to 300 characters, a 10 s timeout.
- lib/tutor.ts: if import.meta.env.VITE_TUTOR_MODE === 'live', call the function; on any error, fall back to the scripted reply and show a small toast "Switched to demo mode".
- Add VITE_TUTOR_MODE=scripted to .env.example and explain in README.md how to turn it on in Netlify.
Build, lint and test the function locally with `npx netlify dev`.
```

## After it's live
- **Portfolio card:** link to the Netlify URL. Desktop visitors get the Showcase; phones go straight into the app.
- **Screen recording (recommended):** 30–60 seconds on your phone: onboarding → Today → the café conversation (use the mic once, tap the underline) → Review → a few flashcards → Progress.
- **Case study angle:** explain the scripted-tutor seam (lib/tutor.ts) and, if you do Prompt 12, the structured-output LangChain function. It fits your AI engineering goal.
