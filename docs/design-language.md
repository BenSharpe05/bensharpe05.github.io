# Design language

How this site is laid out, and why. Read this before adding a project or a page, and keep it
up to date when Ben agrees a change. The exact values (colours, sizes, spacing) live in
`src/styles/tokens.css`; this file is about how they are used.

## The core idea: same frame, unique middle

Every project page uses **the same frame**. Only **the middle is unique** to each project.

- **Why the frame stays the same:** a recruiter skims several projects. On the first page they
  learn where the answer, the demo and the personal story are, and every later page then reads
  instantly. One frame also means a new project is just a new content file, and a fix to the frame
  reaches every page at once. With around 6 projects (more later), a different layout per page
  would look inconsistent and multiply upkeep.
- **Why the middle is unique:** the overview picture and the demo are what make each project
  memorable, so each gets its own design (Collinson: the extraction and the app; translation: the
  heatmap; Order Planner: the replay). Variety lives *inside* the frame's slots, never in the
  frame itself.

Agreed with Ben on 2026-12-04 (he picked mockup "C" of three and asked for this rule).

## The project page frame

Top to bottom (template: `src/pages/work/[slug].astro`):

| # | Part | Width | Background | Same on every page? |
| --- | --- | --- | --- | --- |
| 1 | **Opening**: back link, type and year, title, one line saying what it is, "Built for", optional buttons and big stats | Reading width (760px); title and stats may run wider | Page | Yes |
| 2 | **Overview band**: a heading (`leadTitle`, default "How it works") and the project's overview picture | Full width | Shaded (`--surface`) | Frame yes, picture unique |
| 3 | **Demo**: "See it work" (the biggest section heading: it's the main event), its one-line instruction, then the demo. A project may add more demo parts here (e.g. "Try the app", "What the score missed") with the same heading style | Full content width | Page | Frame yes, demo unique |
| 4 | **Reading column**: optional write-up, then "How it's built" (closed panel for engineers) | Reading width | Page | Yes |
| 5 | **Behind band**: "Behind the project" (role, labelled first-person passages, Skills and Tech chips), then the small note | Reading width | Shaded | Yes |
| 6 | **Next project**: the same card as a project on the home page (edge, headline number, "Open →") | Full content width | Page | Yes |

**A project with no demo worth building** skips parts 2 and 3 and still looks complete. If it
has one strong picture or result, it can go in the overview band instead of a demo.

## The home page

Clarity matters most here, so it stays simple (Ben, 2026-12-05):

- **Headline first:** the claim ("My AI system saves a tile business 10 hours of admin a week.")
  is the big white headline (`--t-4xl`); Ben's name sits above it at `--t-3xl` (Ben found a
  smaller label too small), with the role line under the name.
- **Proof on the first screen:** the first project in the list is featured beside the headline,
  with its big numbers and "Open the project →".
- **Projects on a shaded band**, like the project pages. Each project is a card with a visible
  edge, year and type, title, outcome, its headline number (`stat`) and "Open →", so it reads as
  clickable without hover. Every new project should have a `stat`, and two or three big `stats` for its page opening
  (Ben, 2026-12-05: every project page shows its key numbers, like Order-reading AI). The card's line (`outcome`) says *what the project does*;
  the number says *the result*. Don't repeat the number in the line (Ben, 2026-12-05).
- The hover preview panel shows on wide screens only; phones go straight to the list.

## Footer

Every page ends on the same closing card (contact invite, email and CV buttons) in the shape of
the home page's featured card, then one quiet row: small print on the left, links on the right.
No divider lines.

## Rhythm: width and background, not lines

- Sections are separated by **space** (`--s-8` between sections) and by **alternating shaded
  bands**, never by full-width divider lines. Ben found section, line, section repetitive.
- Lines are only for rows *inside* something: lists, tables, the labelled passages.
- Widths alternate on purpose: narrow for reading, full width for things to look at and use.
  Text is always left-aligned to the same edge as the logo.
- Something sitting on a shaded band doesn't need its own box. Cards on a band use the darker
  page colour (`--bg`) so they stand out.

## Type and shape

- Smallest text is 12px (`--t-xs`): small labels are mono capitals at that size. Captions are 14px.
- Headings: page title `--t-display`; "See it work" and other demo parts `--t-3xl`; other section
  headings `--t-2xl`. Big stats sit one step below the title (`--t-3xl`).
- Chips use the body font (skills aren't code).
- Pills only for things you choose (tabs, chips, tags). Every action is a rectangle button,
  including the "All projects" back link.
- Navigation and footer links: 14px body font; the current page is underlined.

## Motion and demos

- Nothing moves while the visitor is idle. Overview pictures play once when scrolled into view;
  demos play only when the visitor presses the button.
- Demos never open on an empty box: they rest on their finished result shown quietly (grey
  text, faint squares), and the button replays it bright.

## Other standing rules

See `CLAUDE.md` (Design rules, Privacy rules) for the rest: dark mono palette with no accent
colour, no dot grids or textures, clarity first, 44px tap targets, no horizontal scroll at 360px,
reduced motion respected.

## The CV page

Agreed with Ben on 2026-12-05 (mockup "D", a mix of a sidebar and cards). The words are his PDF
CV word for word; only the presentation is the site's.

- **Opening:** "CV" label, the name, and the Download PDF button beside it. No contact links
  (the footer card has them).
- **Shaded band** of three figures lifted from the CV's own words, marked like a project's stats.
- **Short sticky sidebar** (jump links and skills). It must fit on one screen: Ben disliked a
  sidebar so tall that its end only showed at the bottom of the page. Phones drop the jump links
  and put skills below the CV.
- **Every entry is a card** (dates top right), in one column; clubs sit three across. Plain text
  in a right-hand column looked like it floated.
- Ends on the same "Next" card as the About page.
