# Reference designs

The approved Parley screens (390×844 phone boards), exported from the design canvas. Open any `.dc.html` file in a browser; each loads `parley.css` from this folder. Use device mode or a narrow window to see them at phone size.

| File | Route |
|---|---|
| Main.dc.html | /app (Welcome + 4-step onboarding) |
| Home.dc.html | /app/today |
| Scenes.dc.html | /app/scenes |
| Chat.dc.html | /app/chat (the conversation with Lucía) |
| Review.dc.html | /app/review |
| Words.dc.html | /app/words |
| Progress.dc.html | /app/progress |

There is no reference for the desktop Showcase page (`/`); build it from PAGES.md in the same style.

They are a visual and copy reference only. `{{…}}`, `<sc-for>` and `<sc-if>` are the canvas's template syntax, so some text shows as placeholders when opened directly; the data and state for each screen are in the script at the bottom of its file (class `Component`, method `renderVals`). Rebuild with React + Tailwind using `src/data/demo.ts`. If anything here differs from `demo.ts`, `demo.ts` wins.
