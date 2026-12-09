---
name: report-plan
description: Turns a client brief or email thread into a report plan with the asks, the sections, the kind of data in each, what is in ClickHouse and what needs the data team, and the open questions. Use when a new report request arrives, or when the client changes what they asked for.
---

# Report plan

| | |
|---|---|
| Run | /report-plan |
| When | At the start of a report chat, once the brief or email thread is in the chat. Again when the client changes the ask |
| Reads | The brief or thread in the chat · `templates/report-plan.md` · `reference/intake-questions.md` · `reference/data-limits.md` · clickhouse-queries `CLAUDE.md` (attach it read-only if it's missing) |
| Writes | Nothing until the OK. Then `plan.md` in the report's own repo, never in data-reports |
| Touches live systems | no |

## Steps

1. **Get the brief.** Read the whole brief or thread. None in the chat: ask for it and stop.
2. **List the asks.** Everything the client asked for, word for word, with who and when, numbered A1, A2. A later message that changes an ask goes under "Later changes".
3. **Fill the basics** from the thread only. What it doesn't say stays empty and becomes an open question.
4. **Fill "Where it lives"** with what already exists. The rest says "not created".
5. **Name the kind of job** from the table below. Say which skills apply.
6. **Propose the sections.** One per ask, general before detail. Key findings first; Top posts and About this report last. Up to three extra angles, in their own table, marked optional.
7. **Describe each section.** The question it answers and the kind of data: single number, comparison, share, trend, ranking, map or list. No chart choices; /report-page makes those.
8. **List the data points.** One row per number, table or list a section needs, defined in one sentence.
9. **Check each data point** against `reference/data-limits.md` and the clickhouse-queries schemas. Mark it yes, partly or data team, with the source: a ClickHouse table, a data team pull, or calculated. Never mark it "no". Not sure a column exists: write "to check" and add a question for the data team.
10. **Fill "For the data team".** Every data point that isn't in ClickHouse today: what's needed, and what happened last time according to the data limits list.
11. **Write down the definitions.** Anything judged or calculated (what counts as a match, a tier, a score, a group like "family creator") gets a row with the rule so far and its status.
12. **Collect the open questions.** Go through `reference/intake-questions.md`, using the rows that apply to this kind of job. Each one the thread doesn't answer becomes a question with who can answer it (report maker, data team or client) and the default we'd use. A question this brief needs that the list doesn't have: ask it, and propose adding it to the list.
13. **Show the plan in the chat.** Open with three lines: what needs the data team, what is only partly possible, which decisions come first. Then the filled template.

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
- Every section has a kind of data. Every data point has a definition, a source and yes / partly / data team.
- Every open question has one owner and a default.
- Nothing is invented: no numbers, no column names, no client facts the thread doesn't state.
- Nothing was written before the OK.

## After the OK

Save the plan as `plan.md` in the report's repo. No report repo in the session: say so and leave the plan in the chat.
When the ask changes: run again, add a row to "Later changes" and to the change log. Earlier rows stay.

## Rules

From "from now on" corrections. One line each, dated.

- 2026-12-09: Questions go to the person making the report, tagged by who can answer. The skill never contacts the client or the data team.
- 2026-12-09: Quote the client word for word. No paraphrased asks.
- 2026-12-09: Extra angles are optional and stay in their own table until agreed.
- 2026-12-09: The plan holds client names, so it is never saved in data-reports.
- 2026-12-09: Nothing is written off. Data that isn't in ClickHouse becomes a question for the data team; only a person says no, and it's recorded with who and when.
