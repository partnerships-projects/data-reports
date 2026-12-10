---
name: report-page
description: Builds a report's page from its plan. Stage 1 makes the bare structured page, with every section and data point as a placeholder. Stage 2, the design, is not built yet. Use after the report plan has its OK.
---

# Report page

| | |
|---|---|
| Run | /report-page |
| When | After the plan has its OK. Again when the plan's sections or data points change |
| Reads | The report's `plan.md` |
| Writes | Nothing in a repo or on Vercel until the OK; the page shown for review is a private link. Then `index.html` in the report's own repo and on the report's Vercel project. Never in data-reports |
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

Not built yet. It works on the stage 1 page: a visual for each data point, what is interactive, and the look.

## Done when

- Every section and data point of the plan is on the page, in the plan's order.
- The person making the report opened the page and gave the OK.
- Nothing was written to a repo or to Vercel before the OK.

## Rules

From "from now on" corrections. One line each, dated.

- 2026-12-10: The bare page is made from the plan by a script, so it always matches the plan. Structure first, design second.
- 2026-12-10: The page is shown as a link that opens from the chat, never as a file to download.
- 2026-12-10: The bare page is for us and never goes to the client; the client sees the designed page. It shows no sources: table names stay in the plan.
