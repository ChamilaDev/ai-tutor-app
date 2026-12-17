# Parley: routes and behaviour

## `/` Showcase (desktop) or redirect (phone)
Same pattern as the other mobile projects:
- Phone (and no `?desktop=1`): redirect to `/app`.
- Desktop: white page, max-width 1200, two columns.
  - **Left:** Parley logo, h1 "Parley", one line ("Learn a language by actually talking: short conversations with an AI tutor who gently fixes your mistakes."), 5 feature lines (Real conversations, Gentle corrections, Build your own scene, Words from your scenes, Speak or tap), a QR panel (`QRCodeSVG` of `${origin}/app`, navy on a soft-blue card), "Scan to open it on your phone. No install needed.", Copy link, an install tip, "Built with React, Vite and Tailwind", and a back link to the portfolio (`VITE_PORTFOLIO_URL`).
  - **Right:** PhoneFrame: an iframe of `/app?embed=1` at 390×844 in a light device body (radius 56, 12px #e3e8f0 bezel, soft blue-grey shadow, no fake notch or status bar), scaled to fit. Chips under it jump to Welcome, Today, Scenes, Conversation, Review, Words, Progress.

## `/app` Welcome + onboarding (reference/Main.dc.html)
- Intro: logo + "I have an account" (→ /app/today), the mic illustration with floating hello bubbles (Hola, Bonjour, こんにちは, Ciao!, Hallo, ¿Qué tal?), h1 "Learn a language by actually talking.", sub line, **Get started**, "Free for 7 days. Spanish, French, Japanese, Italian and German."
- 4 steps with a back button and a 4-part progress bar:
  1. **Which language?** 5 cards (Spanish, French, Japanese, Italian, German) with a greeting badge, a scene count and a check circle.
  2. **What's it for?** multi-select chips: Travel, Work, Family, Moving abroad, School, Just for fun.
  3. **How much do you know?** 3 cards, each showing a sample sentence you could say, with signal-style level bars.
  4. **Your daily goal:** big number + 5/10/15/20 min chips + a pace note ("About two scenes a day…").
- Final CTA **Start my first conversation** (coral) → /app/today. Save answers in store/app.ts.

## `/app/today` (reference/Home.dc.html)
- "Thursday, 17 December", "Buenos días, Kavindu", streak pill (23); tap it to show a week strip (Mon–Wed done, Thu today).
- Today's goal ring: 9 of 15 min, "One more scene and you're done."
- **Continue card** (blue): "Continue · Scene 3", "At a café in Madrid", objective dashes, "1 of 3 goals", white Continue pill → /app/chat.
- **Also today:** 3 tickable tasks (Review 18 words, Listen: weekend plans, Say it out loud) with "x of 3 done".
- **A note from Lucía** (sky-soft card) about the un/una mistake.

## `/app/scenes` (reference/Scenes.dc.html)
- "Spanish · Unit 3 of 6", "A week in Madrid", progress 2 of 8 scenes.
- **ScenePath:** 8 nodes zig-zagging down (x positions 8/150/236/150/…, 108px apart), a solid blue line through finished scenes and a dashed line after. Done nodes are blue with a check and 3 stars, the current node is coral with a mic and a pulsing ring, locked nodes are grey with a lock. Labels sit beside each node.
- Tap a node → **SceneSheet**: avatar, "Scene n · x min", title, who you talk to, the 3 objectives (ticked if done), a sample line with a speaker button (speaks it), and Continue / Practise again, or "Finish 'At a café' to unlock" when locked.
- **Make your own scene:** textarea + idea chips (Returning a jacket, Lost my phone, Job interview) → "Build this scene" → 1.6s "Lucía is setting the scene…" → a blue card with title, who, 3 goals and Start talking (→ /app/chat?scene=custom). Uses `tutor.buildScene(text)`.

## `/app/chat` (reference/Chat.dc.html), pushed screen, no tab bar
- Header: back, Lucía avatar with online dot, "Barista · Café Luna, Madrid", a translate-all toggle. Under it, the 3 objective pills (Drink, Food, Pay) that turn blue as they're done.
- Messages (newest kept in view):
  - **Tutor bubble** (white, bordered): Spanish text, an optional English line under a dashed rule, and Play voice (speechSynthesis; animated mini waveform while speaking) and Translate buttons.
  - **Learner bubble** (blue): text, with a mistake shown as a tappable yellow wavy underline. Under it, a small note ("1 small fix · tap the underline" in coral, or "Said out loud · clear pronunciation" / "Nice, that's natural Spanish" in green).
  - **Typing dots** for 1.2s before each tutor reply.
- Composer: "Say one of these, or anything you like" + suggestion chips (scroll sideways); hint button (yellow bar with a pattern to use); big coral **Tap to talk** (pulsing ring) that becomes a blue Listening bar with a live waveform; a keyboard button that opens a text input (16px) with send.
- Free text or speech is matched by `tutor.reply(sceneId, turn, text)`: it returns the tutor's reply, an optional correction and which objectives are now done. Scripted matching: normalise accents and case, match keywords per turn (tomate / mantequilla / recomiendas; aquí / llevar; tarjeta / efectivo); anything else gets a friendly "¿Perdona? Try: …" reply with a hint.
- **CorrectionSheet** (tap the underline): "Small fix", struck-through wrong form → correct form, a one-line reason, a "Same pattern" box, a "Sounds more natural" tip, and Save to words (toast) / Got it.
- After the last turn: a green "Scene complete" card with 3 stars and "See how you did" → /app/review. Mark the scene done in store/scenes.ts and unlock the next one.

## `/app/review` (reference/Review.dc.html), pushed screen
Close (×) button, "At a café · 6 min", 3 stars popping in, "¡Muy bien, Kavindu!", stats (4 things said, 94% understood, 1 fix), **How it sounded** (Grammar 4/5, Vocabulary 5/5, Pronunciation 4/5, Fluency 3/5 as 5-segment bars with notes), Listen to your answers (plays the learner's lines with speechSynthesis, with a progress bar), **Fix next time** (expandable cards: Grammar un tostada → una tostada; More natural Quiero un café → ¿Me pones un café?), **New words** (selectable chips with English) + "Add n to my review deck" (toast; adds to store/words.ts), then Again (→ chat, resets the scene) and **Next: Hostel** (→ scenes).

## `/app/words` (reference/Words.dc.html)
- "Words", "486 learned · picked from your scenes", a progress bar "6 of 18 left".
- Flashcard stack (two cards peeking behind): front has the scene tag, the word, the word type and "Tap to see the meaning"; back (blue) has "Means", the English, an example from your scene with its translation, and a history line. Tap flips it.
- Grade buttons: Again (in 10 min, coral-soft), Hard (tomorrow), Got it (in 4 days, green). The card flies left or right and the next one pops in. Swiping the card left or right does the same (motion drag).
- "Hear it said slowly" speaks the word at rate 0.75.
- Done state: "Review done for today" with the tally and "Go through them again".
- Your decks: At a café 24/31, Metro and travel 38/42, Meeting people 51/52.

## `/app/progress` (reference/Progress.dc.html)
- Level card (blue): ring 64% to B1, "A2 → B1", "About 9 weeks to B1 at 15 minutes a day."
- **Minutes talking** with a Week / Month toggle, total (62 min this week / 284 min in December so far), bar chart with a dashed coral goal line (15 a day / 105 a week); today's bar is coral; tap a bar to show its minutes.
- Skill rings: Speaking 72, Listening 81, Reading 68, Grammar 59.
- December streak calendar (Mon-first; Dec 1 2026 is a Tuesday) with done days in yellow and today outlined in coral; "23-day streak".
- **What Lucía noticed this week** (from 9 conversations): un/una mix-ups, past tense clicking, numbers slow you down.
- Settings button → Sheet with Daily goal, Speaking speed (Normal / Slower), Show translations by default (switch) and **Reset demo**.
