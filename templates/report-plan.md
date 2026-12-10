# Report plan: [topic]

Version [n], [date]. Status: draft / agreed with [who] on [date].

- **For the data team:** [how many items are in section 6 and what they are, or "nothing"]
- **Partly possible:** [or "nothing"]
- **Decide first:** [question numbers]
- **Dates:** [client's date, working days left, what has to come from the data team before then / no date given]

## Part 1: read and answer

### 1. Basics

| Item | Detail |
|---|---|
| Client | Company and contact |
| End client | Who the client is doing this for, if anyone |
| Used for | What they do with it: a pitch, a buying decision, a comparison with another provider |
| Kind of job | Insight report / brand mentions by tier / list pull / demo / feed |
| Window | From, to. Checked against what is collected: yes / not yet |
| Platforms | Blended, or one column per platform |
| Markets | Countries, regions or languages |
| Client's date | When they present or need it |
| Our dates | Set by the person making the report: structure on placeholder numbers · data team answer needed by · final |
| Delivered as | Page / workbook / CSVs. Raw data wanted: yes / no |
| Compared against | Their own records, another provider, or nothing |

### 2. What the client asked

| # | Ask, word for word | Who, when |
|---|---|---|
| A1 | "" | |

An ask is what the client wants to know or receive. A new ask in a later message gets its own number. "Later changes" holds changes to an ask already listed.

| Date | From | What changed |
|---|---|---|

Conditions and remarks: format, markets, window, platforms, and anything else the client said that shapes the work.

| What | Quote | Who, when |
|---|---|---|

### 3. Sections

| # | Section | Answers | Question it answers | Kind of data | Possible? |
|---|---|---|---|---|---|
| S1 | Key findings | All | | Single numbers | |
| S2 | | A1 | | | What stands in the way, in a few words |

Files only, no page: the sections are the files and their columns, and Key findings, Top posts and About this report are left out.

Extra angles (optional, not asked for)

| Idea | Why it's worth showing | Needs |
|---|---|---|

### 4. Open questions

For the client and the person making the report. Only what blocks work or changes the shape of the report; how many depends on the brief. Grouped by who can answer, so each group is one message.

| # | Question | Who can answer | If no answer | Blocks |
|---|---|---|---|---|
| Q1 | | client / report maker | | S2, D4 |

### 5. Assumptions

Everything else the brief doesn't say. Each stands unless someone says otherwise.

| # | We assume | Affects |
|---|---|---|
| X1 | | |

New intake questions (proposed for `reference/intake-questions.md`): [or "none"]

### 6. For the data team

This table is the one message to the data team: everything that isn't in ClickHouse today, and everything marked "to check". Nothing is dropped here; a "no" is written only when the data team gives one.

| Data point | What's needed (window, platforms, fields, how many accounts) | What happened last time | Answer (who, when) |
|---|---|---|---|

## Part 2: reference for the build

### 7. Data points

One row per number, table or list on the page.

| ID | Section | Data point | Definition in one sentence | Source | Possible? |
|---|---|---|---|---|---|
| D1 | S2 | | | ClickHouse [table] / data team pull / calculated | yes / partly / to check / data team |

### 8. Definitions

Anything judged or calculated. Each row ends up in the methodology.

| Term | Rule | Status |
|---|---|---|
| | | standard / proposed / agreed / open |

### 9. Where it lives

| What | Link | Status |
|---|---|---|
| Report's Drive folder (holds the brief, the plan as a PDF, the workbook and the methodology) | | not created / created [date] |
| Brief (Google Doc) | | not created / created [date] |
| Client's files (lists, earlier exports) | | |
| Report repo (plan, scripts, page code) | | |
| Page | | |
| Workbook | | |
| Methodology | | |
| Raw data files (on the machine that runs the scripts, never in git) | | |

### 10. Change log

| Date | Change | Why |
|---|---|---|
