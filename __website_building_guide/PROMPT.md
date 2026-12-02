I'm preparing for my end-semester exam in <<FILL IN: subject name and course code, e.g. "Computer Networks (PCCST501), KTU S5, 2024 scheme">>.

The syllabus, model question paper(s) and any notes are in: <<FILL IN: path to Materials>>.
A finished reference guide built the same way for another subject is in: <<FILL IN: path to reference src/ folder, e.g. ./src>>.
<<OPTIONAL: Top-bar branding / logo assets (see ./assets/), papers link, or deployment subpath e.g. "/courses/<slug>/" — omit if standalone>>.

WHAT I WANT
Build me one detailed, interactive, visual study guide that teaches every concept in this syllabus, as a single self-contained web page (`index.html`). I have enough time, so do it properly rather than quickly. I will practise the model question papers myself; the guide is for learning the concepts well enough to solve them.

BEFORE YOU START
1. Read the syllabus completely and list every module and every sub-topic it names. That list is the scope: cover all of it, nothing major outside it.
2. Read the model question paper(s) to learn which concepts, numericals and kinds of questions are asked, and how deep they go. Use this to decide what to emphasise, but do not copy the questions (see rules below).
3. Inspect the reference guide folder: read `src/build.sh`, `src/head.html`, `src/shell-top.html`, `src/shell-bottom.html`, `src/style.css`, `src/js/core.js`, `src/content/cheatsheet.html`, `src/content/mocktest.html`, and one module pair (`src/content/m1.html` + `src/js/m1.js`) to see the shell layout, command-palette search, step player, Challenge/Focus modes, live auto-rebuilding benches, drawing helpers, sync modal, and widget registry. Reuse the engine architecture freely; design new content and new visuals for THIS subject. Do not copy DAA content or DAA-specific subpaths.
4. If anything about format or scope is unclear, ask me a few short questions first (format, depth, which extras I want). Otherwise use the defaults below.

DEFAULTS (my preferences)
- Format & Navigation: one interactive single-page web app with:
  - Top bar: subject/home brand link, `Ctrl+K` Search modal (searches topics, modules, and keywords), quick links to Mock Test and Cheat Sheet, Light/Dark theme toggle (persisted in `localStorage`, updating `<meta name="theme-color">`), and mobile menu button.
  - Collapsible sidebar: desktop edge toggle (`Ctrl+B`), mobile slide-out drawer with backdrop, module accordion, completion ticks, and overall progress bar.
  - Views: a Home overview (module cards, "how to use" strip, and exam pattern summary), one view per syllabus topic with breadcrumbs and Previous/Next buttons, a consolidated Cheat Sheet view (`#cheatsheet`) with live filtering/search, and a Mock Test view (`#mock-test`) for timed/interactive practice.
- Depth: close to "from scratch" in simple language: intuition first, then the formal definition / algorithm / formula, then a worked example. Cover exactly what the syllabus asks for. Do NOT add "how to write this answer for 3 marks vs 9 marks" advice.
- Examples: use FRESH worked examples with different numbers from the model papers, so I don't see the MQP answers before I attempt them (same rule for topic quizzes and Mock Test questions).
- Visual first: wherever a picture explains a mechanism better than words, draw it (inline SVG or canvas): diagrams, timelines, state changes, before/after comparisons, labelled figures. Use clean superscripts/subscripts (proper SVG `<tspan>` offsets, never misaligned Unicode/CSS hacks) and tabular numerals in tables.
- Interactive "Try it" widgets (benches): wherever the subject has a procedure, numerical, algorithm, calculation or process, build a stepper or calculator that takes MY OWN input and shows the result step by step, with a one-line explanation per step.
  - Live auto-rebuild: do NOT add redundant "Run / Build / Compute" buttons—rebuild automatically on input/select/slider/checkbox changes (debounced ~350ms on text inputs, immediate on sliders, selects, Enter, and `.chip[data-fill]` preset buttons), and flush any pending edit before player actions.
  - Step player controls: First (`⏮`), Back (`◀ Back`), Step counter, Next (`Next ▶`), Last (`⏭`), Play/Pause, range scrubber slider, and a **Challenge** (`💡 Challenge`) active-recall toggle that hides step explanations (> step 1) behind a "Predict on paper first → Reveal" prompt.
  - Focus mode: include a `⛶ Focus` (`Esc` to exit) toggle on `.bench` panels so complex steppers/diagrams can expand full-screen.
  - Correctness: I will use these to check my hand-worked MQP answers, so make sure they are mathematically and algorithmically exact.
- Topic quizzes: 3–4 click-to-answer questions with explanations at the end of every topic.
- Progress & Sync: a "mark as done" button per topic, ticks in the sidebar and a progress bar, saved in `localStorage` (wrapped in `try/catch`), plus a Sync/Backup dialog supporting a 1-click `?sync=<base64>` transfer URL and JSON file export/import.
- Mobile & Theme: must work cleanly on phones (320px–480px) as well as laptops, in both light and dark mode. Prevent page-level horizontal scroll—wrap wide tables, SVGs, and stages in locally scrollable containers, and keep touch targets comfortable.

IDEAS FOR WIDGETS BY KIND OF SUBJECT (pick what fits; invent better ones)
- Algorithms / data structures: step-through of the algorithm on my input (trees, graphs, tables filling in).
- Networks: protocol timelines (sender/receiver arrows, losses, timeouts), subnet/CIDR calculators, CRC/Hamming/checksum calculators, sliding-window simulators, routing table builders, signal/line-coding waveform drawers, Nyquist/Shannon calculators.
- Machine learning / maths-heavy: interactive plots (move points, change parameters, watch the model/decision boundary update), step-by-step numerical solvers (gradient descent, k-means, decision-tree entropy, Bayes, confusion matrix metrics).
- Microcontrollers / hardware / digital: register and flag simulators, instruction tracers (show registers/memory after each instruction), timing diagrams, pin/port diagrams, addressing-mode explainers, number-base converters, timer/baud-rate calculators.
- Theory / memory-heavy subjects (law, constitution, management): timelines, comparison tables, concept maps, flashcards with spaced self-test, "which article/clause/feature is this?" quizzes.

HOW TO BUILD IT (so the page stays correct and maintainable)
- Keep sources split and assemble them with `src/build.sh` into one self-contained `index.html`:
  - `src/head.html` (meta tags including `viewport-fit=cover` and `interactive-widget=resizes-content`, optional subpath `<base href>` if configured, Google Fonts)
  - `src/style.css`
  - `src/shell-top.html` and `src/shell-bottom.html` (navbar, sidebar, `<main>`, Search `<dialog>`, Sync `<dialog>`)
  - `src/js/core.js` (helpers, live-rebuilding `initWidget`, `makePlayer` with Challenge mode, drawing helpers, widget registry, router, progress + sync, quizzes, search, cheat sheet & mock test wiring)
  - One HTML file (`src/content/m1.html`, ...) and one JS file (`src/js/m1.js`, ...) per module, plus `src/content/cheatsheet.html` and `src/content/mocktest.html`.
- Put the guide in a new folder next to the syllabus files (e.g. `<Subject>_Interactive_Guide/`), not in a temp directory, so it can be kept and shared.
- Inline all CSS and JS into `index.html`. Only fonts (e.g. Atkinson Hyperlegible, Bricolage Grotesque, JetBrains Mono) may come from Google Fonts. No external images; draw everything inline unless local logo/branding assets from `./assets/` are used.
- Initialise each widget lazily only when its topic is first opened.
- Validate inputs and show a clear inline error message (`.err`) instead of crashing.
- Every algorithm/calculator must be verified: check outputs against a hand-worked example, and where possible against a brute-force or second method computed in code.

TESTING BEFORE YOU HAND IT OVER
- Serve the folder locally (e.g. `python3 -m http.server`) and open it in the browser if you have browser tools.
- Visit every topic, test live input edits and preset chips on every widget, toggle Challenge and Focus modes, and jump to the last step of every stepper; collect any JavaScript errors or error messages and fix them.
- Test `Ctrl+K` search, Cheat Sheet filtering, Mock Test, Light/Dark toggle, and Sync export/import.
- Check mobile viewport (~375px) as well as desktop, and verify nothing makes the page scroll sideways.
- Check the final answers of every widget's default example by hand.
- Tell me honestly what you tested and what you could not test.

DELIVERY
- Give me the path to `index.html` so I can open it in a browser.
- Give me a short summary: the topic list, what each kind of widget does, and anything you were unsure about in the syllabus.
- Keep my personal details out of the page and out of any external request.
