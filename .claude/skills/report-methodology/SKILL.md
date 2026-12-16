---
name: report-methodology
description: Writes a report's methodology from its plan, its data plan and the workbook's checked tables. It says in plain words, for a reader outside the team, how the posts were selected, classified and counted, with every hashtag, account and word in an appendix. The same run makes the short version for the page's "About this report". Use when a person has set the workbook's tables to Checked.
---

# Report methodology

| | |
|---|---|
| Run | /report-methodology |
| When | When a person has set the workbook's tables to Checked. Again when a rule or a number changes, or when a section that waited gets its checked tables |
| Reads | The report's `plan.md` and `data-plan.md`, and its workbook as today's export. `templates/methodology.md` in data-reports |
| Writes | Nothing in a repo or in Drive until the OK; the text shown for review is a private link. Then `methodology.md` and `about.json` in the report's own repo, and a Google Doc in the report's Drive folder. Never in data-reports, and never in the workbook |
| Touches live systems | yes: Google Drive, only after the OK |

The plan says how each thing is defined. The data plan holds the exact values. The workbook holds the numbers. This skill writes them up for the reader; it decides nothing.

## Steps

1. **Check it applies.** The plan's "Steps that apply" row skips the methodology: say so and stop. No table of the workbook is Checked: say so and stop. A job with files and no page: the same steps with `--files-only`: a short text, with "What is in the files" and no short version for a page.
2. **Read the three sources.** The plan: all of it, above all Basics, Assumptions, "For the data team" and every row of "8. Definitions". The data plan: the matching rules with their exact values, any new wording it holds for the plan, and the data notes. The workbook: today's export, read with `python3 [path to data-reports]/.claude/skills/report-page/scripts/workbook_tables.py [export.xlsx] [scratch folder]`, which gives `tables.json`. From it: the Checked tables with their bases and notes, the first tab's "Decisions made" and "Still open", and the About tab.
3. **Stop on what doesn't agree.** The plan's Definitions and the data plan, or a decision on the first tab, say different things about what counts: say so and stop; the plan is brought in line first. The data plan only holds more exact values for a rule the plan words, such as a longer word list: go on; the appendix takes them and the chat message names them. A definition the text uses that the plan still marks "proposed" or "open": name it in the chat message. The methodology follows the plan, never a note.
4. **Write the text.** Fill in `templates/methodology.md` as `methodology.md` in the scratch folder. One section per group of definitions the report shows, each in the template's order: the rule, the exact values or the formula, what it is measured on, what it gave. A group whose tables are not Checked gets no section.
5. **Plain words.** The reader is outside the team. "Our database", never the name of a table, a column, a file or a tool; a model's name stays. A rule the plan or a note words with such a name is said again without it. No names of people at the client.
6. **Numbers.** Only from tables a person set to Checked, written as the workbook holds them. None is worked out in the text: no sum, no share, no rounding of its own. A count the data plan holds, such as what a rule left out, may be used. A formula comes with its inputs and where each comes from. A source the three files don't hold, such as where a CPM comes from: ask, and never fill one in.
7. **Limitations.** One bullet for each thing that changes how a number reads: the "Still open" lines about tables in the text, the notes on those tables, the plan's assumptions and what it marks as only partly possible, the data plan's notes and checks, and what is not in this version yet. Say what it means for the number. A line that is a task for us (to ask, to tell the client) goes in the chat message, not in the text.
8. **Appendix.** Every hashtag, account, word and phrase from the data plan's matching rules, complete, one table per rule.
9. **The two parts for the script.** "On the page": the short version, one row for each rule a reader of the page needs to read its numbers right, starting from the rows of "About this report" in the page's `data.js`; a row that no longer holds is written again. "Where each definition is": one row per term of the plan's Definitions, with its section or "Not in this report" and the reason.
10. **Run the script.** `node [path to data-reports]/.claude/skills/report-methodology/scripts/methodology_build.js [scratch folder]/methodology.md [plan.md] [data-plan.md] [scratch folder]/tables.json [scratch folder]/out`. It stops on a missing section, a placeholder left in, a definition without a row, and a number that is only in a table that is not Checked. Read its lists: a number it couldn't find is taken out or traced; a number found only in the plan or the data plan is a threshold or a count of what a rule left out, never a figure of the report; a square bracket is an exact value, never a label nobody filled in; a word that looks like a table, column, file or tool name is said in plain words; each "Still open" line is under Limitations, in the chat message, or not about this text; the terms the About tab words differently go in the chat message as a task for /report-workbook. The script knows that a number is in a checked table, not which label it stands next to: read each number against its table once.
11. **Show it once.** Publish `out/preview/index.html` as a private link. In the chat: the link, the sections, the script's line of counts, what is "Not in this report" with the reason, what a person has to judge, the tasks from step 7, and the ask for the OK.

## After the OK

- Save `methodology.md` and `about.json` next to the plan in the report's repo.
- Make the Google Doc "[Client name] methodology" in the report's Drive folder from `out/methodology.html`. No Drive in the session: send the file and say so. Put the Doc's link in the plan's "Where it lives" table.
- The page: with `about.json` next to `make_data.js`, stage 3 of /report-page is run again from step 5, so "About this report" reads as the short version.
- A files-only job: `out/README.md` goes next to the files. No Google Doc unless the person asks for one.
- The person sends the Doc to the client. The skill doesn't.
- A rule or a number changes: the plan or the workbook first, then the section is written again, the script is run again and the Doc is made again. The Doc and `about.json` are never edited by hand.
- A section that waited and has its checked tables now: steps 2 to 11 again.

## Done when

- Every term of the plan's Definitions is explained in a section, or named with the reason it is not in this report.
- Every number in the text is in a checked table, the plan or the data plan, or a person judged it.
- No table, column, file or tool name is in the text.
- The person making the report read the preview and gave the OK.
- Nothing was written to a repo or to Drive before the OK.

## Rules

From "from now on" corrections. One line each, dated.

- 2026-12-16: The methodology is written from the plan, the data plan and the workbook's checked tables, and checked by a script. A wrong rule is fixed in the plan and a wrong number in the workbook, never in the text.
- 2026-12-16: The methodology is for a reader outside the team: plain words, the exact rules, every value in the appendix, and what each rule gave.
- 2026-12-16: The page's "About this report" is the methodology's short version, made by the same run, so the two can't drift apart.
