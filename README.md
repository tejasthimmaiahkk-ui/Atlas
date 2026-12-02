# Engineering Atlas

An explorable curriculum for software engineering, agentic engineering and game engineering. It is one static page: a 3D glossary of about 300 terms, a skill-tree course map, study guides for five books, flashcards and quizzes, and Godot and Blender challenges. Progress is saved in your browser.

Inspired by the interview "How to Actually Code with AI" (NetworkChuck with Matt Pocock) and by the interaction style of The AI Coding Dictionary. No code or assets were copied from either; the graph engine, layout and styling here are original.

## What is inside

| Part | Count | Where it lives |
| --- | --- | --- |
| Tracks | 8 | `content/tracks.md` |
| Glossary terms | 314 | `content/terms/*.md` |
| Lessons (the skill tree) | 80 | `content/lessons/*.md` |
| Book study guides | 5 (93 chapters with notes, 5 cheat sheets) | `content/books/*.md` |
| Challenges (Godot, Blender, engine-agnostic) | 51 | `content/challenges/*.md` |
| Quiz questions | 49 | `content/quiz/questions.md` |

The eight tracks are Software Design, Agentic Engineering, Human Edge, Game Core, Performance, Shaders and VFX, Behavior and Feel, and Blender to Engine.

The books are A Philosophy of Software Design, The Pragmatic Programmer, Working Effectively with Legacy Code, Refactoring and Extreme Programming Explained. Each guide has a one-screen summary, core ideas linked to glossary terms, key notes for every chapter (written in original words from the published tables of contents), exercises tied to your own code, and a cheat sheet. Chapters can be ticked off.

## Run it

You need Node 20 or newer.

```bash
npm install
npm run dev        # build content, then start Vite with hot reload
npm run build      # validate content, type-check, write dist/index.html
npm run check      # validate content only (fast; exits 1 on errors)
```

`dist/index.html` is a single self-contained file (fonts, styles, script and data are inlined). Open it straight from the disk or host it anywhere that serves static files.

## Using the site

- **Glossary** is a 3D map of every term. Drag to orbit, scroll or pinch to zoom, click a node to read it, and use the previous and next buttons in the panel to walk through terms. Double-click to clear a track filter and return to the full view.
- **Course map** is the same view laid out as a skill tree. Lessons unlock when their prerequisites are done.
- **Books** holds the five guides. **Review** runs flashcards (five spaced boxes) and quizzes. **Build** lists the practical challenges with pass criteria.
- Keys: `/` or Ctrl/Cmd+K search, `c` track colours, `t` dark mode, `m` interface sounds, `Esc` closes things. Search opens an A to Z list of every term and lesson that you filter as you type, so nothing depends on the 3D view.
- Every term, lesson, book and challenge has its own address, for example `index.html#terms-coupling` or `#books-aposd`, so you can bookmark or share a page.
- Progress (lessons, flashcard boxes, challenge checks, chapters, quiz scores and your settings) is stored in `localStorage` under `engineering-atlas.v1`. Clearing site data resets it.

## How it is built

- Vite 6 and strict TypeScript, bundled to one file with `vite-plugin-singlefile`. There is no runtime dependency on a 3D library.
- `src/graph/engine.ts` is a small Canvas 2D engine written for this project: orbit camera with damped motion, perspective projection, depth sorting, a thin-lens depth-of-field effect that turns near and far nodes into soft discs, beaded links from the selected node, and a selection ring. `src/graph/layout.ts` holds the force layout for the glossary and the tiered arc layout for the skill tree.
- All content is plain Markdown that `scripts/build-content.mjs` validates and compiles into `src/generated/content.json`. See `AGENTS.md` for the format and the authoring rules.
- Fonts are Archivo, Newsreader and JetBrains Mono from the open-licence `@fontsource` packages. The paper grain is an SVG filter defined in `src/styles.css`.

## Layout of the repository

```
content/        Markdown source for every term, lesson, book, challenge and question
scripts/        build-content.mjs (validator and compiler), check-links.mjs (offline Godot link check)
src/            main.ts (app and routing), views.ts (books, review, build pages), ui.ts, store.ts,
                graph/engine.ts, graph/layout.ts, styles.css, types.ts, generated/content.json
dist/           index.html (the built single file)
AGENTS.md       how to add and change content safely
```

## Sources and honesty notes

- Definitions, lessons and book notes are written in original words. Books are summarised from their published tables of contents plus the authors' own public pages; they do not reproduce the text.
- Reference links are generated from short forms such as `godot:...` or `wiki:...` (see `AGENTS.md`). Godot links are checked offline against `scripts/godot-doc-pages.txt`.
- Known gaps: nine Blender manual deep links could not be machine-checked because the manual blocks automated requests, and about sixty-five Wikipedia titles were not individually opened. Open them once in a browser and fix any that 404.
- Book notes cover the main argument of each chapter at the level of detail the contents pages allow. For the finer points, read the books.
