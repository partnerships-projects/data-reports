---
name: report-plan
description: Turns a client brief or email thread into a report plan with the asks, the sections, the kind of data in each, what is in ClickHouse and what needs the data team, and the open questions. Use when a new report request arrives, or when the client changes what they asked for.
---

# Report plan

| | |
|---|---|
| Run | /report-plan |
| When | At the start of a report chat, once the brief is in the chat. Again when the client changes the ask |
| Reads | The brief: text pasted in the chat, an uploaded file, or a Google Doc link · `templates/report-plan.md` · `reference/intake-questions.md` · `reference/data-limits.md` · `reference/standard-definitions.md` · clickhouse-queries `CLAUDE.md` (attach it read-only if it's missing) |
| Writes | Nothing in a repo or in Drive until the OK; the PDF shown for review is a scratch file. Then `plan.md` in the report's own repo, and in the report's Drive folder the plan as a PDF and the brief as a Google Doc if it isn't one yet. Never in data-reports |
| Touches live systems | yes: Google Drive, the plan's PDF and one new doc for the brief, only after the OK |

## Steps

The steps are the order of the work. The plan is shown in the template's order: Part 1 is what a person reads and answers, Part 2 is reference for the build.

1. **Get the brief.** Read all of it: the pasted text, the file or the Google Doc. None given: ask for it and stop. The thread mentions a file that isn't in the chat: carry on, and make it an open question for the person making the report.
2. **List the asks.** What the client wants to know or receive, word for word, with who and when, numbered A1, A2. A new ask in a later message gets its own number. A later message that changes or narrows one listed ask goes under "Later changes", with that ask's number. Conditions (format, markets, window, platforms) and remarks that shape the whole report are quoted under "Conditions and remarks", not numbered as asks. An ask is always quoted whole. When its sentence also holds a condition, the condition is listed too, with only its own words.
3. **Fill the basics** from the brief only. What it doesn't say stays empty, with the number of the question or assumption that covers it.
4. **Fill "Where it lives"** with what already exists: look in the session's repos, and in the "Data reports" folder on Drive only when Drive is connected. The rest says "not created". Drive not checked: say so.
5. **Name the kind of job** from the table below: one kind per report. Write the skills that apply, and the ones skipped, in "Steps that apply". A report can still hold a section of another kind; mark that in the section's "Kind of data".
6. **Propose the sections.** One per ask, general before detail. Key findings first; Top posts and About this report last. An ask with two questions can be one section. An ask that isn't shown on the page, such as a check against the client's own numbers or a file, still gets a row, and its "Kind of data" says where it ends up: workbook only, or a file. Up to three extra angles, in their own table, marked optional. If the client asked for files only, ask the person making the report whether a page is wanted. Without a page, the sections are the files and their columns, and Key findings, Top posts and About this report are left out.
7. **Describe each section.** The question it answers and the kind of data: single number, comparison, share, trend, ranking, map, list, or tiered brand mentions. No chart choices; /report-page makes those.
8. **List the data points.** One row per number, table or list a section needs, defined in one sentence. Key findings and About this report reuse other rows and get none of their own.
9. **Check each data point** against `reference/data-limits.md` and the clickhouse-queries schemas. Give it one status: yes, partly, to check or data team. Never "no". Name the source: a ClickHouse table, a data team pull, or calculated. "To check" means it can't be judged yet. The schemas don't settle it: it gets a row in "For the data team". Something from the client is missing, such as a file or a list: it points to the open question that asks for it. Part in ClickHouse and the rest not: the status is partly, and the data point also gets a row in "For the data team". A section's "Possible?" says in a few words what stands in the way, for example "partly: a full year of posts", not one label.
10. **Fill "For the data team".** This table is the one message to the data team. One row per need, not per data point: a row names every data point it serves, and the header counts the rows. It holds every data point marked data team or to check, and every partly one whose missing part isn't in ClickHouse: what's needed, and what happened last time according to the data limits list. Don't repeat any of it as an open question. A question for the client on the same topic is not a repeat when it asks something else: for impressions, the data team is asked whether an estimate is possible, the client whether views are enough.
11. **Write down the definitions.** Anything judged or calculated (what counts as a match, a tier, a score, a group like "family creator") gets a row. Where `reference/standard-definitions.md` has a rule, use it and mark it "standard". Otherwise write the rule so far and mark it proposed or open. Never make up a formula.
12. **Check the dates.** In the header, state the client's date, the working days left, and what has to come from the data team before then. Working days are Monday to Friday: today counts, the client's day doesn't, holidays aren't taken out. Say the rule next to the count. Several client dates: each gets its own count. Never set our own dates: if the brief doesn't give them, ask the person making the report. No date in the brief: say so in the header.
13. **Sort what the brief doesn't answer.** Go through `reference/intake-questions.md`: the rows marked All, plus the rows whose "Applies to" fits an ask. The key is under the list.
    - **Open questions:** for the client and the person making the report, only what blocks work or changes the shape of the report. The test: would a wrong guess mean redoing a pull or changing a section? Then it is a question, even when we have a default. No fixed number: it depends on the brief. Group them by who can answer, so each group can be sent as one message. "If no answer" holds what we do without one: a default marked "Proposed" is fine there, a made-up formula or a date of ours is not.
    - **Assumptions:** everything else, where a wrong guess is cheap to fix. One row each, finishing the column's "We assume", with what it affects.
    - A question this brief needs that the intake list doesn't have: include it, and name it under "New intake questions".
14. **Write the plan's text.** The filled template, as `plan.md` in a scratch folder outside every repo. The PDF goes in the same folder. Both are how the plan is shown, not saved files: nothing is saved before the OK. Notes inside `<!-- -->` in the template are for the writer and never appear in a plan. An empty table gets one row that says "None yet".
15. **Make the PDF.** Run the script in this skill's folder, with its full path: `node [path to data-reports]/.claude/skills/report-plan/scripts/plan_to_pdf.js [scratch folder]/plan.md "[scratch folder]/[Client name] report plan.pdf"`. It gives the plan the look of the past report briefs. For a test or a demo, add a third argument: a note shown under the title, such as "Made-up example: every name is invented". The text is the source: the PDF only changes how the plan looks.
16. **Check every page**, for example as images made with `pdftoppm`. The title and the client line are right. No table or text is cut off or overlapping. No date is broken across two lines. No writer's note or [placeholder] is left. If the PDF can't be made here, say so in one line and show the plan's text in the chat instead.
17. **Show the plan once.** Send the PDF as a file. In the chat give only: the title and the version line, the four header lines, the open questions table as it is in the plan, and the ask for the OK. With the ask, say where the plan, its PDF and the brief will be saved, and which of those places don't exist yet. Don't repeat the rest of the plan in the chat.

## Kinds of job

| Kind | Looks like | Skills that apply |
|---|---|---|
| Insight report | Several questions about one topic | All |
| Brand mentions by tier | Posts that mention brands, split into paid, campaign, likely, organic | All. The files are the product; the page sits on top |
| List pull | Rows about people or posts, no page | Plan, data, check. The methodology is a short README |
| Demo | A page to show what's possible, on sample data | Plan and page. Every placeholder is labelled |
| Feed | The same data delivered on a schedule | Plan only. It needs its own setup |

## Done when

- Every ask is quoted and points to a section. Nothing is dropped: what isn't in ClickHouse today sits under "For the data team".
- Every section has a kind of data. Every data point has a definition, a source and one status.
- Every open question blocks work or changes the shape of the report, and has one owner. Everything where a wrong guess is cheap to fix is an assumption.
- Nothing is invented: no numbers from data, no column names, no formulas, no dates of ours, no client facts the brief doesn't state. A proposed rule or default is marked as proposed.
- The header says how many items are for the data team, what is partly possible, what to decide first, and the client's date with the working days left.
- The plan was shown as a PDF made from its text, with every page checked, or as text with the reason the PDF couldn't be made.
- Nothing was written to a repo or to Drive before the OK.

## After the OK

- Save the plan as `plan.md` in the report's repo. No report repo in the session: say so, and send the plan's text as a file in the chat so it isn't lost.
- Make the PDF again from the saved plan and put it in the report's Drive folder as "[Client name] report plan". No folder yet: say so, and ask before creating one.
- Brief not a Google Doc yet: save it word for word as a Google Doc named "[Client name] brief" in the report's Drive folder, with the date and where it came from. No folder yet: say so, and ask before creating one. Put the link in "Where it lives".
- When the ask changes: run again, add a row to "Later changes" and to the change log, and add the new message to the brief doc. Earlier rows stay. Make the PDF again and replace the one in Drive.

## Rules

From "from now on" corrections. One line each, dated.

- 2026-12-09: Questions go to the person making the report, tagged by who can answer. The skill never contacts the client or the data team.
- 2026-12-09: Quote the client word for word. No paraphrased asks.
- 2026-12-09: Extra angles are optional and stay in their own table until agreed.
- 2026-12-09: The plan holds client names, so it is never saved in data-reports.
- 2026-12-09: Nothing is written off. Data that isn't in ClickHouse becomes a question for the data team; only a person says no, and it's recorded with who and when.
- 2026-12-09: The brief is kept as a Google Doc with the report's other files, so the whole package for a client is in one place.
- 2026-12-09: The brief doc is named "[Client name] brief", not just "Brief".
- 2026-12-09: No fixed number of open questions. How many depends on the case: a question is open when it blocks work or changes the shape of the report.
- 2026-12-10: The plan is shown as a PDF in the look of the past report briefs. The plan's text is the source: the PDF is made again after every change and never edited by hand.
