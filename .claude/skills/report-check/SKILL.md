---
name: report-check
description: Checks a report before it goes out. Follows each thing the client asked through the plan, the workbook, the page and the methodology, runs the page and methodology checkers again on today's workbook, and writes one list of what doesn't agree, what is still open and what a person has to judge. It approves nothing and fixes nothing. Use when the page is filled and the methodology is written, and again after every round of fixes.
---

# Report check

| | |
|---|---|
| Run | /report-check |
| When | When the page is filled from the workbook and the methodology is written, before anything goes to the client. Again after every round of fixes |
| Reads | The report's `plan.md`, `data-plan.md`, `methodology.md` and `about.json`, its page, the page the client approved on sample data, and its workbook as today's export. `templates/check-read.md` in data-reports |
| Writes | Nothing in the report, in Drive or in data-reports. The check list is a scratch file, shown as a private link |
| Touches live systems | no. The workbook is read as an export |

The list says what was found. A person decides what happens with each line, and whether the report goes out. The skill never writes "approved", "ready" or "can go out".

## Steps

1. **Check what applies.** No plan with its OK: stop. The plan's "Steps that apply" row says which parts this report has; the parts it skips go to the script as `--skip`. A part that applies and doesn't exist yet: go on without it; the list names it.
2. **Take today's export of the workbook** and read it with `report-page/scripts/workbook_tables.py`. Never a `tables.json` from an earlier day: the check is about what the workbook holds now.
3. **Run the script.** `scripts/report_check.js` in this skill's folder, with every part that exists. It follows each ask to its sections, data points, tables and blocks, runs the page checker and the methodology checker on the same export, and compares what should read the same.
4. **Read what no script can compare.** Fill in `templates/check-read.md` as `check-read.md` in the scratch folder. Open the page and the methodology as a reader would, one row per thing read. "Found" starts with "Nothing", or with "Not read:" when the part isn't there yet, or says what differs and where; a second finding gets a row of its own. The second table is the person's and stays as it is.
5. **Run the script again** with `--read check-read.md`, so one list holds everything.
6. **Read the list as the person will.** Every line of "Doesn't agree" and "Still open" says what, where and who can settle it. Two lines with one cause: say so in the chat message. A line that is wrong because the script misread a file: say so in the chat message; the list is not edited by hand.
7. **Fix nothing.** Not a typo, not a number, not a link. A fix goes through the skill that owns the file.
8. **Show it once.** Publish `out/preview/index.html` as a private link. In the chat: the link, the script's line of counts, the rows of "Doesn't agree" in a line each, the asks that are not fully shown, and what was not checked. No verdict.

## After the person has read it

- A fix goes through the skill that owns the file: the plan through /report-plan, a number through /report-data and a person's Checked, the workbook's first tab and About tab through /report-workbook, the page through stage 3 of /report-page, the text through /report-methodology. Then /report-check again, on a new export.
- A line the person decides to leave as it stands is listed again next time. The list reports; it keeps no decisions.
- The person sends the report. The skill doesn't.
- The list is kept only when the person asks: as `check-[date].md` next to the plan.

## Done when

- Every ask of the plan has a row in the list, and every part the plan doesn't skip was read or is named as not given.
- The list was made on today's export of the workbook.
- The person making the report opened the list.
- Nothing in the report, in Drive or in data-reports was changed.

## Rules

Dated "from now on" corrections. One line each, dated.

- 2026-12-16: The check lists. It never approves and never fixes.
- 2026-12-16: Every part is checked against today's export of the workbook, so a number that changed after the page or the text was made shows up.
- 2026-12-16: The numbers are not counted again against the database here. /report-data checks them when it fills the workbook, and a person sets each table to Checked.
