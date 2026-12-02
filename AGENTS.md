# AGENTS.md: authoring guide for Engineering Atlas

This file is for coding agents (and humans) who add or change content. The site is data-driven: everything you read in the app comes from `content/**/*.md`. You rarely need to touch `src/`.

## Ground rules

1. **Original words only.** Write definitions, lessons, notes and questions yourself. Do not paste text from books, articles, documentation or other sites, and do not quote more than a short phrase. Book notes summarise ideas; they never reproduce passages. Do not copy code, styling or assets from other websites either.
2. **Be accurate.** If you are not sure of a fact, leave it out or say it more generally. Never invent chapter contents, page numbers, quotes or API names. When you add links, only use ones you have checked.
3. **Plain language.** Short sentences, concrete examples, no jargon without a glossary term behind it. Write for a BCA student who builds Android apps and a Godot game, and who works with coding agents.
4. **Never edit `src/generated/content.json` by hand.** It is rebuilt by `npm run content`.
5. **Validate before you stop.** Run `npm run check`, fix every error, then `npm run build`. Warnings do not fail the build, but fix the ones you caused.
6. **Small, reviewable changes.** One kind of change per commit. Do not rewrite existing entries unless asked, and do not rename ids (other files refer to them).

## Commands

```bash
npm run check      # validate only; exit 1 on errors
npm run content    # validate and write src/generated/content.json
npm run build      # content + type-check + single-file build to dist/index.html
node scripts/check-links.mjs   # offline check of godot: slugs
```

## File grammar (all kinds)

```
# kind: terms            header lines come first; kind is required
# track: design          optional default for records in the file

@ some-id                starts a record; ids are kebab-case and unique per kind
name: Some name          key: value
full: First paragraph.   a value continues on the following lines
                         until the next "key:" line; a blank line starts a new paragraph
```

- Files whose names start with `_` are ignored (use them for drafts).
- A continuation line must not begin with one of the kind's own keys followed by a colon (for example a line starting `why:` inside a `full:` paragraph). Rephrase it or start the line with a different word.
- Lists are comma separated (`related: a, b, c`). Source and outcome lists are semicolon separated.

## Kinds and fields

### tracks (`content/tracks.md`)
`name`, `short`, `color` (light mode), `dark` (dark mode), `order`. Do not add a track unless asked; terms, lessons, challenges and questions all point at a track id.

### terms (`content/terms/*.md`)
| Field | Rule |
| --- | --- |
| `name` | Display name. |
| `track` | A track id (or set `# track:` in the file header). |
| `level` | 1 foundation, 2 working knowledge, 3 deep end. |
| `short` | One sentence, under 175 characters. |
| `full` | Two to four sentences of real explanation, a blank line between paragraphs. At least 120 characters. |
| `ai` | Optional. Where agents go wrong, or how an agent changes this idea. Under 260 characters. |
| `related` | Ids of other terms. At least two. Each must exist. Never include the term itself. |
| `src` | Optional sources (see below). |
| `eng` | Optional engine equivalents, `unity=...; unreal=...` (Godot is the default voice of the text). |
| `alias` | Optional other names the term goes by, comma separated. They are searchable. |

Every term should end up inside at least one lesson. The build prints "terms not used in any lesson"; keep it at 0.

### lessons (`content/lessons/*.md`)
`name`, `track`, `level` (1 to 4, this sets the tier in the skill tree), `summary` (one to three paragraphs), `outcomes` (semicolon list, at least two, each starting with a verb), `prereq` (lesson ids; cycles are rejected), `terms` (at least three term ids), `read` (sources), `challenge` (optional challenge id). Prefer one clear prerequisite over many.

### challenges (`content/challenges/*.md`)
`name`, `track`, `engine` (`godot`, `blender`, `both` or `any`), `level`, `goal`, `why`, then repeatable `step:` (at least three), `pass:` (at least three, each checkable by looking at the result), `hint:`, and optional `stretch`, `terms`, `lessons`. A pass criterion that cannot be checked is a bad criterion.

### quiz (`content/quiz/questions.md`)
`track`, `q`, three to five `opt:` lines with exactly one starting `* `, `why` (explains the right answer and why the tempting wrong one fails), `terms`. Write scenario questions ("your game does X, which term applies?") rather than definition recall. Spread the correct answer across positions.

### books (`content/books/*.md`)
One book per file, `# kind: book`, one record whose id is one of `aposd`, `pragprog`, `legacy`, `refactoring`, `xp` (the list is `BOOKS` in `scripts/build-content.mjs`; add a new id there first).

Single fields: `title`, `author`, `year`, `edition`, `pitch` and `why` (two short paragraphs each at most), `brief` (the one-screen summary, two to four paragraphs), `sheettitle`, `sheetintro`, `lessons` (lesson ids), `read` (sources).

Repeatable fields:
- `idea: Title :: body :: term-id, term-id` (at least four; term ids must exist).
- `chapter: n | Title | one-line take` followed by `- ` bullet lines, one note per line, three to five notes. Use the real table of contents of the edition named in `edition`. Notes say what the chapter argues in your own words.
- `apply: Title :: body` exercises that tie the book to the reader's Godot or Android code.
- `sheet: Name :: text` entries of the cheat sheet (red flags, techniques, smells, habits). Keep names to the book's own labels and write the descriptions yourself.

Do not use ` | ` inside a chapter title or take, and do not use ` :: ` inside notes.

## Source shorthands

Used in `src` and `read`, separated by semicolons. An optional `|Custom title` renames the link.

| Form | Becomes |
| --- | --- |
| `wiki:Exact_Article_Title` | Wikipedia article |
| `godot:tutorials/path/page` | docs.godotengine.org stable page (no extension) |
| `blender:modeling/modifiers/generate/array` | Blender manual page (no extension) |
| `gpp:state` | gameprogrammingpatterns.com chapter |
| `fowler:TechnicalDebt` | martinfowler.com bliki entry |
| `refactor:extract-function` | refactoring.com catalogue entry |
| `book:aposd` | a book from the list above (no link, shows the title) |
| `url:Label=https://example.com/page` | any other link |

Check that the page exists before you add a link. Godot slugs are validated offline by `scripts/check-links.mjs`. The Blender manual blocks automated checks, so open those in a browser.

## Style guide

- Terms: `short` says what it is, `full` says why it matters and one concrete consequence, `ai` says what to watch for with agents.
- Use sentence case for names ("Deep module", not "Deep Module") except proper nouns and acronyms.
- Prefer Godot 4 and GDScript for examples. Mention Unity or Unreal only through `eng`.
- Keep lessons about one idea. If a lesson needs more than six terms, split it.
- Use British or American spelling consistently within a file; the existing content leans American.

## Quality checklist before you finish

- `npm run check` prints no errors and none of your new records produce warnings.
- Terms not used in any lesson: 0.
- You opened the new links you added.
- You read your own text once as a newcomer: can they act on it?
- If you changed anything in `src/`, run `npm run build`, open `dist/index.html`, and check the Glossary, Course map, Books, Review and Build views for console errors at desktop and phone widths.

## Good overnight tasks

- Add ten terms to the thinnest track, with related links and a lesson to hold them.
- Write five scenario quiz questions per track, checking the answer positions are spread.
- Add a challenge for any lesson that has none, with three or more checkable pass criteria.
- Verify every `blender:` and `wiki:` link by opening it and fix the slugs that fail.
- Deepen a book guide: more precise chapter notes, or a worked example for one `apply:` exercise. Keep the original-words rule.

## Do not

- Do not add runtime dependencies or a 3D library; the engine is deliberately small and the output is one file.
- Do not import code, CSS, fonts or images from other websites. Fonts come from `@fontsource` packages.
- Do not store personal data. Progress lives only in `localStorage`.
- Do not change ids, the storage key or the address format without migrating saved progress and links. Addresses are `#terms`, `#terms-<id>`, `#course-<id>`, `#books-<id>`, `#review` and `#build-<id>` (letters, digits and hyphens only, because hosting pages pass only that shape of hash to their own address bar). The old `#/terms/<id>` form is still read.
