---
name: report-page
description: Builds a report's page from its plan. Stage 1 makes the bare structured page, with every section and data point as a placeholder. Stage 2 designs it on sample data: a visual for each data point, picked from the section catalogue. Stage 3 fills the approved page with the workbook's checked numbers. Use after the report plan has its OK, and again when the workbook's tables are checked.
---

# Report page

| | |
|---|---|
| Run | /report-page |
| When | After the plan has its OK. Again when the plan's sections or data points change. Stage 3: when a person has set the workbook's tables to Checked |
| Reads | The report's `plan.md`. Stage 2 also reads `reference/section-catalogue.md` and `examples/report-page/` in data-reports. Stage 3 also reads the report's workbook, as today's export |
| Writes | Nothing in a repo or on Vercel until the OK; the page shown for review is a private link. Then `index.html` in the report's own repo and on the report's Vercel project; after stage 2 also `kit.css`, `kit.js` and `data.js`; after stage 3 also `make_data.js`. Never in data-reports, and never in the workbook |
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

- Save every file of the page folder in the report's repo, in place of the bare page: `index.html`, `kit.css`, `kit.js`, `data.js`, and `extra.js` and the map's shapes file when the page has them.
- Put the page on the report's Vercel project behind a password. No way to set one: say so and stop.
- The person sends the link to the client. The skill doesn't.
- The client approves the page: the person says so, and the status of the Page row in the plan's "Where it lives" reads "approved by the client on [date]". /report-workbook and stage 3 look there.
- The client asks for another section or data point: the plan changes first, then stage 1, then this stage for what changed. Only a visual: change the page.
- A new kind the person wants kept: show its catalogue row and its code for the example page, and add both to data-reports after their OK.

## Stage 3: real numbers

Works on the approved page of stage 2 and on the workbook. Also reads the plan.

1. **Check it applies.** The client has not approved the page of stage 2: say so and stop. No workbook, or none of its tables is Checked: say so and stop.
2. **Read the workbook.** Export the Sheet as .xlsx through the Drive connector, today, into the scratch folder. `python3 [path to data-reports]/.claude/skills/report-page/scripts/workbook_tables.py [workbook.xlsx] [scratch folder]`. It writes `tables.json` and prints each table with its status. Read the first tab's lists too. A line under "Decisions made" that changes a definition and is not in the plan: say so and stop; the plan is brought in line first.
3. **Match blocks to tables.** A block's tables are the ones that hold its data points (`data-points`). The header takes "Header numbers" and Key findings takes "Key findings", both on the Summary tab. A block is ready when every one of its tables is Checked. Filled is not Checked: a person sets Checked in the workbook, the skill never does.
4. **Blocks that aren't ready: the person decides.** Wait, or leave the block out for now. Left out means: commented out in `index.html` with the date and the reason, and its entry taken out of `data.js`. A section with no block left goes too, with its link in the header. A page never shows sample numbers next to real ones. A line under "Still open" that is about a block's table goes to the person the same way: wait, leave out, or show with a note.
5. **Write `make_data.js`.** In the scratch folder, with a copy of `page_data.js` from this skill's `scripts` folder next to it, so it still runs from the report's repo. The new page is a copy of the approved one in its own folder, every file of it, with `kit.css` and `kit.js` taken again from the example page, unchanged: stage 3 needs their current version. A later run starts from the report's filled page, so what the first run settled stays: the blocks left out and `extra.js`. It starts from the approved page's `data.js` and replaces every entry from the checked tables. No figure of the report is typed in it. A text that carries one, such as a title's "12 brands", is rebuilt from the tables. Names come from the workbook too: brands, creators, months, countries. A text that states a definition (a foot line, a tier rule) follows the plan and the table's note. A part of a block the workbook doesn't hold, such as an example post or a cell left empty: leave the part out when the kind allows it, and name it in the chat. A part the workbook holds and the approved page lacked, such as a post's link: put it in when the kind takes it.
6. **A figure the page works out itself** (growth against the average, a gap, a total): where the workbook holds the same figure, `make_data.js` works it out the way the page does and stops when the two differ. Then the block's setting or its caption changes, never the workbook. The comment above each kind in `kit.js` lists its settings. A share the workbook holds is passed to the block as it is (`s` in kinds 10 and 27), not worked out again.
7. **The page's own words.** The "sample data" tag at the top is removed, and "sample data" and "made up" go from the title and the description. The header's text and "About this report" no longer speak of what was left out; when something was left out, one row says what is not in this version. An example number in "About this report" comes from a checked table. Once `about.json` from /report-methodology is next to `make_data.js`, the rows of "About this report" are its rows, read by `make_data.js`.
8. **Check it.** `node [path to data-reports]/.claude/skills/report-page/scripts/check_page_data.js [approved page folder] [new page folder] [scratch folder]/tables.json`. It must print "ready to show". Then read its lists: numbers that are not in the block's tables, names from the sample data, columns of checked tables that are mostly not on the page, texts of "About this report" that read as on the sample page. Each item is fixed or explained in the chat. Open the page and press every control, as in stage 2, step 7. An empty state that is true to the numbers, such as a brand with no post on one platform, stays and is named in the chat.
9. **Show it once.** A private link. In the chat: the link, one table (block, its tables, filled or left out with the reason), the checker's last line, its lists with a word on each item, and the ask for the OK.

### After the OK of stage 3

- Save the page's files and `make_data.js` in the report's repo. `tables.json` and the export are scratch files and stay out of git.
- The page the client approved on sample data stays in the report's repo as `approved-page/`. `make_data.js` and /report-check read it.
- Put the page on the report's Vercel project behind a password. No way to set one: say so and stop.
- The person sends the link to the client. The skill doesn't.
- A number changes: the workbook first, through /report-data and the person's Checked, then steps 2 to 9 again. `data.js` is never edited by hand.
- A block that was left out and is Checked now: steps 2 to 9 again.

## Done when

- Every section and data point of the plan is on the page, in the plan's order.
- The person making the report opened the page and gave the OK.
- Nothing was written to a repo or to Vercel before the OK.
- After stage 2: every data point of the plan is on the designed page, and the person gave the OK for it.
- After stage 3: every block on the page is filled from checked tables or left out with its reason, the checker printed "ready to show", and the person gave the OK.

## Rules

From "from now on" corrections. One line each, dated.

- 2026-12-10: The bare page is made from the plan by a script, so it always matches the plan. Structure first, design second.
- 2026-12-10: The page is shown as a link that opens from the chat, never as a file to download.
- 2026-12-10: The bare page is for us and never goes to the client; the client sees the designed page. It shows no sources: table names stay in the plan.
- 2026-12-14: Every report uses the same fonts, colours and card design, for now. Which sections and visuals appear follows the data.
- 2026-12-14: `kit.js` and `kit.css` are the same files in every report. What one report needs on top goes in `extra.js`.
- 2026-12-15: The page takes its numbers from tables a person set to Checked, through a script. A page never shows sample numbers next to real ones.
