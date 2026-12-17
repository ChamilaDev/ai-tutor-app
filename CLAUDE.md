# Parley: project rules for Claude Code

Parley is an **AI language tutor**, built as a **mobile web app** for a portfolio (not published to the App Store or Play Store). People learn by having short spoken or tapped conversations ("scenes") with an AI tutor character, **Lucía, a barista in Madrid**, who gently corrects mistakes. It runs full screen in the phone's browser, can be installed to the home screen as a PWA, and is hosted on **Netlify**.

The demo learner is **Kavindu**, learning **Spanish** (A2, aiming for B1) for a week in Madrid. "Today" in the demo is **Thursday 17 December 2026**: hard-code it in demo.ts, never use the real date.

It is **front-end only** at first. All content is in `src/data/demo.ts`. The tutor is **scripted** behind one module, `src/lib/tutor.ts` (replies, corrections, hints, scene generation, scoring), so a real AI model can replace it later without touching the UI (optional Prompt 11). Progress (finished scenes, conversation logs, saved words, flashcard results, ticked tasks) lives in zustand stores persisted to **sessionStorage**, so each portfolio visit starts fresh. A "Reset demo" link sits in Progress → settings.

## How visitors see it
| Visitor | URL | What they get |
|---|---|---|
| Phone (any browser) | `/` | Redirects to `/app`: the app full screen, like a native app |
| Desktop / laptop | `/` | **Showcase page**: the app running live inside a phone frame, a QR code to open it on their phone, a short write-up and an "Add to Home Screen" tip |
| Anyone | `/app/...` | The app. On a wide screen without `?embed=1` it is centred in a 430px column |
| Showcase iframe | `/app?embed=1` | The app with no outer chrome, filling the phone frame |

Detect phones by capability, not user agent: `matchMedia('(max-width: 600px) and (pointer: coarse)')` in `src/lib/device.ts` (`isPhone()`, `useIsPhone()`, `isEmbed()`, `forceDesktop()` for `?desktop=1`).

## Read these first
- `DESIGN.md`: colours, type, components, motion and the app-feel checklist. Follow it exactly.
- `PAGES.md`: every route, its regions and behaviour.
- `design-system/globals.css` → `src/index.css`; `design-system/motion.ts` → `src/lib/motion.ts`.
- `data/demo.ts` → `src/data/demo.ts`. **If a number or line in a reference file differs from demo.ts, demo.ts wins.**
- `reference/*.dc.html`: the approved screens (390×844). Open the matching file in a browser before building a screen and match its layout, spacing and copy. Rebuild in React + Tailwind; never paste the HTML.

## Stack
- **React 19 + Vite + TypeScript (strict)**
- **Tailwind CSS v4** (`@tailwindcss/vite`), with Parley's own small component set (no desktop-style UI kit)
- **React Router v7**, **zustand** + `persist` (sessionStorage), **motion** (`motion/react`), **lucide-react** (stroke 1.8)
- **vite-plugin-pwa** (manifest + service worker), **qrcode.react** (Showcase QR)
- Browser speech, no paid services: `speechSynthesis` with a Spanish voice (`es-ES`, falling back to any `es`) for "play Lucía's voice" and "hear it said slowly" (rate 0.75), and the Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`, lang `es-ES`) for the mic where the browser supports it. Where it doesn't (or permission is denied), the mic falls back to the scripted "listening" animation and sends the first suggestion, so the demo always works. Put both in `src/lib/speech.ts`.

## Folder structure
```
public/            favicon.svg, pwa-192.png, pwa-512.png, maskable-512.png, apple-touch-icon.png
netlify.toml
src/
  main.tsx, App.tsx, routes.tsx, index.css
  data/demo.ts
  lib/motion.ts, lib/utils.ts (cn), lib/device.ts, lib/haptics.ts (tap()), lib/speech.ts (speak, listen, isListenSupported), lib/tutor.ts (scripted AI)
  store/app.ts        onboarding answers, signedIn, tasks ticked, streak popover, reset()
  store/scenes.ts     scene status, conversation log per scene, objectives done, custom scenes
  store/words.ts      deck, review queue position, grades, saved words
  components/ui/      Button (primary blue / outline / coral), IconButton, Chip, Segmented, Switch, Card, Sheet (drag to close), Toast, Ring, ProgressBar, Avatar
  components/app/     AppFrame, TabBar (Today, Scenes, centre coral Talk, Words, Progress), ScreenHeader, TypingDots, Waveform, Stars
  components/chat/    ChatHeader (tutor + objectives), MessageBubble (tutor / learner with fix underline / typing), SuggestionChips, MicBar, HintBar, CorrectionSheet
  components/scenes/  ScenePath (SVG path + nodes), SceneSheet, CustomSceneCard
  components/words/   Flashcard (3D flip), GradeButtons, DeckRow
  components/progress/ LevelCard, MinutesChart, SkillRings, StreakCalendar, TutorNotes
  components/showcase/ PhoneFrame, QrPanel, InstallTip
  pages/              Showcase, Welcome, Today, Scenes, Chat, Review, Words, Progress, NotFound
```

## Rules
- **No black anywhere.** Text is navy `#26324a`; the main colour is blue `#2d6cf0`; the page background is white. Coral means speaking (mic, Talk button, current scene). Yellow means streaks and stars. Green means correct.
- No purple gradients, no sparkle or magic-wand icons for AI, no emoji, no owl-style mascot. Lucía is shown as an initials avatar.
- Mark Spanish text with `lang="es"` (and other languages with their codes) so screen readers and speech pick the right voice.
- **It must feel like an app**: follow the "App feel" checklist in DESIGN.md on every screen.
- Screen changes animate: tab screens cross-fade with a small slide; pushed screens (Chat, Review) slide in from the right.
- `prefers-reduced-motion`: wrap the app in `<MotionConfig reducedMotion="user">`; typing dots, waveforms and count-ups become static, and speech still works.
- Accessibility: real buttons and links, labelled icon buttons, `aria-live` for new tutor messages, "Lucía is typing", listening state and toasts, visible focus, 44px touch targets, colour never the only signal (fixes are underlined and also announced: "1 small fix").
- `npm run build` and `npm run lint` pass with zero errors after every prompt.
