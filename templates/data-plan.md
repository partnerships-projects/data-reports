<!-- Notes inside these marks are for the writer. They never appear in a data plan. An empty table gets one row that says "None yet". -->
<!-- This file says how every number is pulled, tested and calculated. The plan says what each thing means: a rule that changes here changes in the plan first. -->

# Data plan: [topic]

Made by /report-data from the plan and the workbook. Version [n], [date].

- **Pulls:** [how many, and how far each is: planned / tested / pulled]
- **Waiting:** [data points and what each waits for, or "nothing"]
- **Decide:** [what the person has to decide now, or "nothing"]

## 1. Pulls

<!-- A pull is one pass over one source that many data points are counted from. Few pulls, many numbers. -->

| # | Pull | Source | Window | Platforms | Feeds | Stands |
|---|---|---|---|---|---|---|
| P1 | [Topic] posts | ClickHouse: [tables] | | | D1 D2 D3 D4 | planned / tested [date] / pulled [date] |
| P2 | Creators behind the posts | ClickHouse: [table] | Latest reading | | D6 D7 | |
| P3 | [What the data team pulls] | Data team file | | | D9 D10 | asked [date] / arrived [date] |

## 2. Matching rules

<!-- One block per pull that matches posts. Exact values: every hashtag, account and phrase, as it is searched. -->

### P1 · [topic or brand]

| Signal | Counts | Exact values | Searched in |
|---|---|---|---|
| Official account tagged or mentioned | alone | @[account], id [found in scope] | |
| Hashtag | alone | | |
| Phrase | alone, as whole words | | Caption / title |
| Ambiguous name | only with a second signal | | |
| Never counts | | | |

- **Left out:** [the official accounts by id, fan accounts, and why]
- **Kept on every row:** which signal matched, and the exact word, tag or handle
- **Plan's definition:** [the term in the plan's section 8]. Same wording: yes / changed on [date]

## 3. Tables and columns

<!-- Every table and column a pull uses, checked against clickhouse-queries CLAUDE.md. Nothing from memory. -->

| Pull | Table | Columns | In the known schemas |
|---|---|---|---|
| P1 | | | yes / asked on [date] |

## 4. Data points

| ID | Workbook table | From | Counted | Filter | Grouped by | Base | Left out | Stands |
|---|---|---|---|---|---|---|---|---|
| D1 | T_D1 | P1 | Posts | | Platform | | Official accounts | ready / waits for Q3 / filled [date] |

## 5. Scope: one day

| Pull | Platform | Day | All posts | Matching posts | Creators | By signal | Left out by the second-signal rule | For the whole window |
|---|---|---|---|---|---|---|---|---|

All posts per month, to see holes in what is collected:

| Platform | [month] | [month] | [month] |
|---|---|---|---|

How filled the columns are:

| Platform | Column | Filled | Needed for |
|---|---|---|---|

## 6. Sample: rows read

| Pull | Platform | Signal | Rows read | Wrong | Share wrong | What was wrong | Decision (who, when) |
|---|---|---|---|---|---|---|---|

Top posts read: [how many per platform, how many wrong, what was done]

## 7. Full pull

| Pull | Script | Run on | Took | Files | Rows | Where the files are |
|---|---|---|---|---|---|---|

## 8. Checks on the saved files

| Check | Result | What is done about it |
|---|---|---|
| Totals per platform | | |
| The scope day against the scope count | | |
| Posts found in more than one file | | |
| Days with no file, or far fewer rows than the days around them | | |
| Last complete day | | |
| Rows from the official accounts | | |
| Broken values | | |
| How filled each column is | | |
| Creators found | | |

## 9. Checks on the numbers

| Check | Result |
|---|---|
| Parts add up to their total | |
| Shares add up to 100 on their base | |
| The same number in two tables | |
| No base bigger than its total, nothing negative | |

Counted a second way:

| Number | In the workbook | Second count | How it was counted | Gap, and why |
|---|---|---|---|---|

## 10. Data notes

What was found about the data. A note the next report can use is proposed for `reference/data-limits.md`.

| Date | Note |
|---|---|

## 11. Change log

| Date | Change | Why |
|---|---|---|
| [date] | Version 1: first data plan | |
