---
name: report-data
description: Fills a report's workbook with real, checked numbers. Writes the data plan, tests every pull on one day and on a sample of rows, runs the full pull, checks the saved files, then calculates each table and puts it in the workbook. Use after the workbook exists and the plan's questions about data are answered.
---

# Report data

| | |
|---|---|
| Run | /report-data |
| When | After /report-workbook. Again when a rule, the window or a data point changes |
| Reads | The report's `plan.md` and `workbook.md`, and the workbook. clickhouse-queries `CLAUDE.md` and `ch_template.py`. `reference/standard-definitions.md`, `reference/data-limits.md` and `templates/data-plan.md` in data-reports |
| Writes | Nothing in a repo or in the workbook until the OK of the stage. Then `data-plan.md`, the scripts and `numbers.json` in the report's own repo, and the numbers in the workbook. Never in data-reports or clickhouse-queries |
| Touches live systems | yes: ClickHouse, SELECT only. The workbook in Google Drive, only after the OK |

Four stages. Each ends with something for the person to read and an OK. A pull whose rule changes goes through stages 2 to 4 again.

**Running a script.** The session can reach ClickHouse: run it and read what it prints. It can't: paste the whole script in the chat for the person to run on the machine that has access, and wait for what it prints. Scripts print counts and short examples, never whole tables. The files they save stay on that machine and out of git.

## Stage 1: the data plan

No query runs in this stage.

1. **Check it applies.** No plan with its OK: stop. The plan's "Steps that apply" row skips the data: say so and stop. The job has a workbook and it doesn't exist yet: /report-workbook first. A job with files only: stages 1 to 3 as written, and stage 4 delivers the files.
2. **Read the rules first.** clickhouse-queries `CLAUDE.md`, all of it, every time: the database rules, the limits, the known schemas, what is not available. Then the plan's data points, definitions, assumptions and the data team's answers, `workbook.md` for the tables, and the two reference lists.
3. **Sort the data points.** Ready: the definition is agreed and the source is known. Waiting: an open question, an open definition, a data team answer or a file from the client. Each waiting one is named with what it waits for. The rest goes on.
4. **Group them into pulls.** A pull is one pass over one source that many data points are counted from: the topic's posts, a brand's posts, the official accounts' posts, the creators behind the posts, a data team file. Posts are pulled once and wide: every column a later number may need is saved, so nothing is scanned twice.
5. **Write the matching rule of each pull.** What counts alone, what counts only together with a second signal, what never counts, and which accounts are left out. Start from the plan's definitions, `reference/standard-definitions.md` and the client's own lists. Every row keeps which signal matched it. A rule the plan doesn't settle is a question, not a guess.
6. **Check every table and column.** Each one a pull uses is in the known schemas of clickhouse-queries `CLAUDE.md`. One that isn't: ask the person to run `SHOW CREATE TABLE` and paste the result. Never guessed. A join matches the platform as well as the id.
7. **Write each data point's recipe.** Which pull it comes from, what is counted (posts, creators, views), the filter, what it is grouped by, the base of a share, what is left out, and which workbook table it fills. A calculated measure uses the plan's formula. No formula in the plan: the data point waits.
8. **Show it once.** Fill in `templates/data-plan.md` as `data-plan.md` in the scratch folder. In the chat: the pulls (source, data points, the rule in one line), what waits and for what, and the ask for the OK.

## Stage 2: test on one day, then on a sample

1. **Write the scope script.** Start from `ch_template.py` and keep its connection block as it is. One ordinary day inside the window; for a report about an event, the event's day as well. Counts only, per platform: all posts that day, matching posts and creators, matches by each signal alone, posts that only a "needs a second signal" signal hit, and a few short example texts of each. In the same run: the official accounts' ids, looked up by username; all posts per month across the window; how filled each column is that a data point needs. It saves nothing.
2. **Read what it printed.** Per platform: matches per day and what that means for the whole window (rows, run time), which signal brings most matches, months with far fewer posts than the others, columns that are mostly empty. A thin month or an empty column changes "Possible?" in the plan to "partly" with the reason, or becomes a question for the data team.
3. **Write the sample script.** Per platform and signal: matching posts picked at random. Also the posts with the most views, at least as many as the page's top list shows, and posts the rule left out by a narrow margin. Posts that didn't match, from the accounts with the most matching posts: they show words the rule misses. A rule that sorts matched posts, such as the tiers, is tested like a signal: 25 rows per marker. Each row: the text, which signal matched, the date, the views, the post's link or id. The rows come back as a small file, or printed when short.
4. **Read every row.** Each is right, wrong or unclear, with the reason for a wrong one. Per signal: rows read, wrong, the share. The top posts are judged one by one: they are what the page shows.
5. **Propose for each signal: keep, tighten, drop, or show as its own line.** A spelling or account the rule left out and the sample shows is right: propose to add it. The person decides. A changed rule: steps 1 to 4 again for that signal only.
6. **Write the result down.** The rule as it stands, the counts and the decision go in `data-plan.md` with the date. A rule that now differs from the plan's definition: show the new wording. The plan changes first, after the OK.

## Stage 3: the full pull

1. **Write the pull scripts.** Use `pull_helpers.py` from this skill's `scripts` folder, copied next to the script: one file per platform and day, holding every scrape; days already saved are skipped, and a query over the memory limit is split in half. One row per post is made after loading all the files, from its newest scrape. A number the newest scrape lacks and an older one has, such as Instagram views, comes from the newest scrape that has it; say for how many posts. Say how long the run should take, from the scope counts, and that it can be stopped and started again.
2. **Look up the creators** behind the posts, in chunks of ids. Ids that aren't found are looked up in the platform's own profiles table before they are counted out. A creator found only there may lack what the report filters on, such as country: count their posts apart and ask the person whether they stay in. Those still not found are remembered and counted.
3. **Files from the data team or the client.** When one arrives it gets steps 3 to 5 of stage 2 on a sample, and step 4 below, before it is used. What came differs from what was asked (fewer accounts, another window, ids only): say so before using it.
4. **Write the check script.** No database: it reads the saved files and prints. Totals per platform. The scope day against the scope count. Posts found in more than one file. Days with no file, or far fewer rows than the days around them. The last complete day. Rows from the official accounts. Broken values, such as a video longer than 48 hours, a negative count or unreadable text. How filled each column is. How many creators were found.
5. **Read what it printed and settle each oddity.** One line each in `data-plan.md`: what, how many rows, what is done about it. A choice that changes what a number means is the person's: it goes in the chat as a question.

## Stage 4: numbers into the workbook

1. **Write the numbers script,** `make_numbers.py`. A script named `numbers.py` breaks Python's own imports. No database: it reads the saved files. One block per workbook table, following the recipe. It writes `numbers.json`: for each table the headings, the rows, the base and a note, under the table's range name from the workbook's first tab. No number is typed by hand, in the script or in the chat. A count is a whole number. A share is a number from 0 to 100 with one decimal, measured on its base. Bases, notes and the lines for the first tab are in plain words: no table or column names.
2. **Cross-check inside the script.** Parts add up to their total. Shares add up to 100 before rounding. The same number in two tables is the same. A base is never bigger than its total. Nothing is negative. A failed check is printed with both numbers.
3. **Count a few numbers a second way.** At least a total, one month and one top post, each with a short query of its own, straight on the database. They agree, or the gap is explained. The top posts that go in the workbook are read one by one again. With "Compared against" in the plan: the creators both sides have, side by side.
4. **Check the numbers against the workbook.** Export the workbook as .xlsx. `python3 [path to data-reports]/.claude/skills/report-data/scripts/fill_workbook.py check [workbook.xlsx] [numbers.json] [scratch folder]/fill`. It stops when a heading or a label differs, or a table has no room. A table a person set to Checked or Not available is left alone.
5. **Show it once.** In the chat: one table (workbook table, rows, base, note), the cross-checks and the second counts, what stays empty and why, and the ask for the OK.

## After the OK of stage 4

- Write `fill.json` to the workbook, range by range, through the Google Sheets connector. No connector, or it can't open the workbook: send `filled.xlsx` for the person to import, and say so.
- Read it back. Export the workbook again: `fill_workbook.py verify [workbook.xlsx] [scratch folder]/fill/fill.json`. It must print 0 differences.
- The status is set to Filled, with the base, the date, who and the note. Checked and Not available are set by a person.
- The Summary tab comes last. Once the person has set tables to Checked: propose the header numbers and the key findings in the chat, from those tables only. Write them after the OK.
- Save `data-plan.md`, the scripts and `numbers.json` in the report's repo.
- A rule changed during the work: the plan's definition and change log first, then the workbook's About row, and a line under "Decisions made" on the first tab.
- Something new about what the database holds, or a rule the next report can reuse: show the row for `reference/data-limits.md` or `reference/standard-definitions.md`, and add it to data-reports after the OK.

## Done when

- Every data point is Filled in the workbook, or named with what it waits for.
- Every rule was tested on one day and on a sample before its full pull, and the person decided each signal.
- The read-back after filling printed 0 differences.
- Every rule in `data-plan.md` reads the same as in the plan.
- Nothing was written to the workbook or to a repo before the OK.

## Rules

From "from now on" corrections. One line each, dated.

- 2026-12-15: Every pull runs as scope, then sample, then full pull. No full pull on a rule nobody read rows for.
- 2026-12-15: The database rules come from clickhouse-queries `CLAUDE.md`, read at the start of every run. Nothing of it is copied here.
- 2026-12-15: The skill sets Filled. Only a person sets Checked and Not available, and a table a person checked is not written again unless they ask.
- 2026-12-15: Numbers reach the workbook from a file through a script, never typed. After filling, the workbook is read back and compared cell by cell.
- 2026-12-15: How many rows a sample needs depends on the rule. The game launch report found a rule that was half wrong in 25 rows, so start there for each signal and read more when a signal is unclear.
