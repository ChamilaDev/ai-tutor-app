# Parley: design system

Friendly, bright and calm: a white app with a confident blue, warm coral for speaking and sunny yellow for wins. It should feel encouraging, like a good teacher, not like a game full of confetti and not like a corporate tool. **No black**: the darkest colour is navy text.

## Colour (in globals.css)
| Token | Hex | Use |
|---|---|---|
| bg / card | #ffffff | page background, cards (cards get a 1px `line` border + soft shadow) |
| soft | #f3f6fb | inner panels, inputs, sample boxes, future calendar days |
| card-2 | #eef2f8 | segmented track, unfinished pills, empty bars |
| line / line-2 | #e3e8f0 / #c9d2e0 | borders / outlines, unchecked circles, dashed path |
| ink (text) | #26324a | headings and body text (navy, never black) |
| tx-2 / tx-3 / tx-4 | #4b5873 / #66728c / #98a3b8 | secondary text / captions / disabled |
| blue | #2d6cf0 (hover #1f55c9, soft #e8f0ff) | primary buttons, learner chat bubbles, selected states, active tab, finished scenes, Continue card, level card, flashcard back |
| coral | #e4512f (hover #c9401f, soft #ffe8e1, text #b33a1c) | Talk button, mic, current scene, today's bar, fix underline in tutor feedback, "Again" |
| yellow | #ffbf3c (soft #fff3d6, text #7a4b00, icon #e08a00) | streak, stars, calendar days done, fluency bars |
| green | #0f8a68 (soft #dcf5ec, text #0d6b50) | correct, "Got it", ticked tasks, corrected word |
| sky soft | #e8f0ff (text #1e3a7a) | tutor notes, "more natural" tips |
Text on blue is white; small labels on blue use #dbe6ff. On the learner's blue bubble the fix underline is yellow #ffd36b so it stays visible.

## Type
- **Bricolage Grotesque** 500/700/800 for headings, big numbers and flashcard words (letter-spacing −0.03em). h1 30px/700 (welcome 38px), h2 20px/700.
- **Figtree** 400–700 for UI and all conversation text: body 15px, chat bubbles 16px, sm 13.5px, xs 12px.
- Label style: Figtree 11.5px/700 uppercase, +0.06em, tx-3.

## Shape
- Pill buttons: 52px tall (sm 40), radius 999. Icon buttons 44px circles with a 1px line border.
- Cards radius 24 (big feature cards 28, flashcard 30); sheets radius 30 top; chips 40px pills.
- Chat bubbles radius 22 with the corner nearest the speaker at 6px.
- Tab bar 84px with safe-area padding, white at 95% + blur, top hairline. The centre Talk button is a 58px coral circle raised 18px with a white ring.

## Motion (design-system/motion.ts + keyframes in globals.css)
Easing `cubic-bezier(.2,.8,.2,1)`.
- Screens: children rise 14px and fade in, staggered 60ms.
- Welcome: language bubbles pop in one by one, then float gently (each at its own speed); mic illustration rises in.
- Chat: new messages rise in; tutor typing dots for ~1.2s before each reply; listening shows a 12-bar waveform; the Talk button pulses with a coral ring when it's your turn; objectives fill in as they're done.
- Correction sheet slides up; the wrong word is struck through in coral and the right one appears in green.
- Scenes: nodes rise in along the path; the current node pulses.
- Review: three stars pop in with a slight rotate, the middle one higher; skill bars fill segment by segment.
- Words: the card flips in 3D (600ms); grading flies it off left (Again/Hard) or right (Got it) and the next card pops in.
- Progress: the level ring draws in; bars grow from the bottom; switching Week/Month regrows them.
- Toasts rise from the bottom and leave after 2s. Call `tap()` on send, grade, tick and add-word.

## App feel checklist (every screen)
1. `index.html` viewport: `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover`.
2. `<meta name="theme-color" content="#ffffff">`, `apple-mobile-web-app-capable=yes`, `apple-mobile-web-app-status-bar-style=default`, `apple-mobile-web-app-title=Parley`, apple-touch-icon.
3. `html, body, #root { height: 100%; overflow: hidden; overscroll-behavior: none }`; the app frame is `100dvh`; only the screen's content area scrolls (hidden scrollbar, `overscroll-behavior: contain`).
4. Safe areas: top padding `max(16px, env(safe-area-inset-top))`, tab bar and chat composer `padding-bottom: env(safe-area-inset-bottom)`.
5. No blue tap flash (`-webkit-tap-highlight-color: transparent`), `touch-action: manipulation`, `user-select: none` on controls.
6. Inputs at 16px so iOS doesn't zoom.
7. The chat list keeps the newest message in view (column-reverse scroller or scroll to end on new message); the composer stays fixed above the keyboard (`interactive-widget=resizes-content` in the viewport meta).
8. Bottom sheets close on backdrop tap, Escape and a downward drag over 80px.
9. Every hover style also has an `:active` style.
