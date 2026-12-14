---
name: report-workbook
description: Makes a report's empty workbook from its plan and its approved page, in the shape of the final sports league workbook. Fill status, Summary, one tab per section and About, with one table per data point and every cell to fill in yellow. Use after the client approved the page on sample data.
---

# Report workbook

| | |
|---|---|
| Run | /report-workbook |
| When | After the client approved the page on sample data. Again when the plan gains a section or a data point |
| Reads | The report's `plan.md` and its page (`index.html`, `data.js`) in the report's repo. `templates/workbook-layout.md` in data-reports |
| Writes | Nothing in a repo or in Drive until the OK; the workbook shown for review is a private link. Then the workbook as a Google Sheet in the report's Drive folder, and `workbook.md` in the report's own repo. Never in data-reports |
| Touches live systems | yes: Google Drive, only after the OK |

The plan says how each number is defined. The workbook holds the numbers. This skill makes the workbook empty; /report-data fills it.

## Steps

1. **Check it applies.** The plan's "Steps that apply" row skips the workbook: say so and stop. The client has not approved the page yet: say so and ask whether to go on. A Basics row of the plan that the approved page has settled (the window, the platforms, the brand list) still reads as open: the plan is brought in line first, because the script copies those rows to the first tab.
2. **Read the plan and the page.** From the plan: the sections, the data points with their definitions, the window, the platforms, and every list it names (brands, events, markets). From the page: which block shows each data point (`data-points`), and in `data.js` every number that block needs, in every state of its switches.
3. **Write the layout.** Fill in `templates/workbook-layout.md` as `workbook.md` in the scratch folder. One tab per section of the plan that has numbers, in the plan's order, each with a short plain name; the Key findings section's tab is called Summary. One table per data point; data points that share their rows share a table.
4. **Shape each table from what the page shows.** One row per thing (a month, a platform, a brand, a size), one column per measure. Two things: one as rows, the other as columns. Three or more, or several switches on one block: one long table with a row per combination. A share comes with the count behind it and with its base, the number it is measured on, in a column of its own. A ranking gets numbered empty rows, as many as the page shows.
5. **Labels, never numbers.** A label that is known goes in: the months of the window, platforms, tiers, sizes, the brands the client named. A label that is not known yet goes in square brackets, such as `[brand 1]`. Known means the plan names it, or it is a fixed part of the block (tiers, sizes, sentiments). A label that only the page shows is sample data. No number from the page goes in: the page's numbers are made up.
6. **Which numbers get a cell.** Every number the page reads from `data.js`. A number the page works out from those (a sum, a gap, a % against the average) gets none. A share gets one table with its count and its base; columns the page doesn't show are named in the note "Not on the page: [columns]". A data point the plan keeps for the workbook only gets a table on the same tab, with the note "Not on the page".
7. **Make the workbook.** `python3 [path to data-reports]/.claude/skills/report-workbook/scripts/layout_to_workbook.py [plan.md] [scratch folder]/workbook.md "[scratch folder]/[Client name] workbook.xlsx" [scratch folder]/preview/index.html`. The script adds the first tab, "Fill status", the list of tabs on Summary and the last tab, "About", which holds the plan's definitions. It copies each data point's definition from the plan, colours the cells to fill and gives each table a name. It stops when the layout names a section, data point or list that doesn't exist: fix the layout, or the plan's tables when the plan is wrong.
8. **Check it.** The script prints the data points without a table: none, or each one is named with its reason. Every block of the page has the numbers it reads from `data.js` in a table, in every state of its switches. Open the preview and look at each tab once. The session can't open a browser: say so.
9. **Show it once.** Publish the preview as a private link. In the chat: the link, one table (tab, tables, data points), the script's counts, anything left out with the reason, and the ask for the OK.

## After the OK

- Upload the .xlsx to the report's Drive folder as a Google Sheet named "[Client name] workbook". No Drive in the session: send the file and say so.
- Put the Sheet's link in the plan's "Where it lives" table. Save `workbook.md` next to the plan in the report's repo.
- From here the Sheet is the workbook. The .xlsx and the preview are scratch files.
- A definition changes: the plan first, then its row on the About tab.
- The plan gains a data point: the plan changes first, then the page, then the table is added to the Sheet and to `workbook.md`. While every table is empty the workbook can be made again. Once numbers are in, never.
- Nothing is deleted from the workbook. A table the page no longer shows stays, with the note "Not on the page since [date]".

## Done when

- Every data point of the plan has a table, or is named with the reason it has none.
- Every number the page reads from `data.js` has a cell.
- The person making the report opened the preview and gave the OK.
- Nothing was written to a repo or to Drive before the OK.

## Rules

From "from now on" corrections. One line each, dated.

- 2026-12-14: The workbook follows the final sports league workbook: Fill status, Summary, one tab per section, About, the same three colours, and long tables with the base in a column.
- 2026-12-14: The workbook is made from the plan and the approved page by a script, so its names and definitions match the plan.
- 2026-12-14: The workbook shows no table names. A source reads "ClickHouse", "Data team", "Calculated" or "Client"; the rest stays in the plan.
- 2026-12-14: Three colours: yellow to fill, green real and checked, orange a note the reader must see. Four statuses: Empty, Filled, Checked, Not available. Only a person sets Checked and Not available.
