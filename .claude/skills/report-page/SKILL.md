---
name: report-page
description: Builds a report's page from its plan. Stage 1 makes the bare structured page, with every section and data point as a placeholder. Stage 2 designs it on sample data: a visual for each data point, picked from the section catalogue. Use after the report plan has its OK.
---

# Report page

| | |
|---|---|
| Run | /report-page |
| When | After the plan has its OK. Again when the plan's sections or data points change |
| Reads | The report's `plan.md`. Stage 2 also reads `reference/section-catalogue.md` and `examples/report-page/` in data-reports |
| Writes | Nothing in a repo or on Vercel until the OK; the page shown for review is a private link. Then `index.html` in the report's own repo and on the report's Vercel project; after stage 2 also `kit.css`, `kit.js` and `data.js`. Never in data-reports |
| Touches live systems | yes: Vercel, only after the OK |

## Stage 1: structure

1. **Find the plan.** `plan.md` in the report's repo, with its OK. No plan, or no OK yet: say so and stop.
2. **Check a page is wanted.** The plan's "Steps that apply" row skips the page: say so and stop.
3. **Make the page.** `node [path to data-reports]/.claude/skills/report-page/scripts/plan_to_structure.js [plan.md] [scratch folder]/index.html`. The script places every section and data point in the plan's order, each with a placeholder box. Nothing is added, dropped or designed. For a test or demo, add a note as a third argument, such as "Made-up example".
4. **Check it against the plan.** The script prints how many sections and data points it placed. Both must equal the plan's. A difference: fix the plan's tables, not the page.
5. **Show it once.** Publish the page as a private link so it opens from the chat. The session can't: send the file and say why. In the chat give the link, the two counts and the ask for the OK.

## After the OK

- Save the page as `index.html` in the report's repo. No report repo in the session: say so.
- Put it on the report's Vercel project. No project yet: ask before creating one. A page with a client's name goes up only behind a password.
- Put the page's link in the plan's "Where it lives" table.
- When the plan changes: make the bare page again from the plan.

## Stage 2: design

Works on the stage 1 page. Also reads `reference/section-catalogue.md` and the example page in `examples/report-page/`, both in data-reports.

1. **Start from stage 1.** No bare page with its OK, or the plan changed since: run stage 1 first.
2. **Pick a kind for every data point.** Use the plan's "Kind of data" column, its assumptions and definitions, and the catalogue's rules. An assumption can change the visual: "no combined total across platforms" means a card or a switch per platform. The same kind for each platform: one block behind the platform switch (`tabs` in `kit.js`), not a block per platform; totals stay as one row per platform. An open question or open definition that changes the page: build with its "If no answer" and list it in the chat message. Data points that one kind shows together share a block. Key findings and "About this report" have their own kinds.
3. **Nothing fits, or the topic calls for something different.** First see what the kind can take: the comment above it in `kit.js` lists its switches, unit word and optional parts. Still nothing: propose a new visual in the same look and say why. Its code goes in its own file, `extra.js`, next to the page. It is marked "new" in the chat message.
4. **Build the page.** In a `page` folder inside the scratch folder. Copy `kit.css` and `kit.js` from the example page unchanged, and `us-states.js` only for a US map, `world-countries.js` only for a world or Europe map. Write `index.html`: the header, then the plan's sections in the plan's order with the plan's titles and questions, one block per pick. Every block names its kind, its entry in `data.js` and the plan's data points it shows (`data-points="D3 D4"`). Write `data.js` in the shape the example uses for each kind.
5. **Fill it with placeholder data.** Made-up numbers that fit the topic, never real ones and never a number from the brief. Creators are `@example.name`. Brands the client named keep their names. No brand list yet: invented brand names, and the chat message says so. The tag at the top says "Sample data: every number on this page is made up". Findings and written analysis are sample sentences.
6. **Keep the look.** No change to fonts, colours or card design. What can change per report: the handwritten label, an icon, which map. A client's own branding only when the person says so, and only through the settings at the top of `kit.css`.
7. **Check it.** Every data point of the plan is on the page and no block is without one; name any exception. Open the page at desktop width and at phone width (390 wide): no errors, nothing off the side, no empty block, and look at each section once. Press every switch, chip and picker once: no errors and no empty state. The session can't open a browser: say so.
8. **Show it once.** Publish the page as a private link. In the chat: the link, one table (section, kinds used, what is interactive), anything new or left out with the reason, and the ask for the OK. "Use another visual for X": offer the other kinds that fit that kind of data, change it, show it again.

### After the OK of stage 2

- Save `index.html`, `kit.css`, `kit.js` and `data.js` in the report's repo, in place of the bare page. Also `extra.js` when there is one.
- Put the page on the report's Vercel project behind a password. No way to set one: say so and stop.
- The person sends the link to the client. The skill doesn't.
- The client asks for another section or data point: the plan changes first, then stage 1, then this stage for what changed. Only a visual: change the page.
- A new kind the person wants kept: show its catalogue row and its code for the example page, and add both to data-reports after their OK.

## Done when

- Every section and data point of the plan is on the page, in the plan's order.
- The person making the report opened the page and gave the OK.
- Nothing was written to a repo or to Vercel before the OK.
- After stage 2: every data point of the plan is on the designed page, and the person gave the OK for it.

## Rules

From "from now on" corrections. One line each, dated.

- 2026-12-10: The bare page is made from the plan by a script, so it always matches the plan. Structure first, design second.
- 2026-12-10: The page is shown as a link that opens from the chat, never as a file to download.
- 2026-12-10: The bare page is for us and never goes to the client; the client sees the designed page. It shows no sources: table names stay in the plan.
- 2026-12-14: Every report uses the same fonts, colours and card design, for now. Which sections and visuals appear follows the data.
- 2026-12-14: `kit.js` and `kit.css` are the same files in every report. What one report needs on top goes in `extra.js`.
