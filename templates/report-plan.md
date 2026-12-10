<!-- Notes inside these marks are for the writer. They never appear in a plan. An empty table gets one row that says "None yet". -->

# Report plan: [topic]

Version [n], [date]. Status: draft / agreed with [who] on [date].

- **For the data team:** [how many items are in section 6 and what they are, or "nothing"]
- **Partly possible:** [or "nothing"]
- **Decide first:** [question numbers]
- **Dates:** [each client date with its working days left (Monday to Friday, today counted), what has to come from the data team before the first / no date given]

## Part 1: read and answer

### 1. Basics

| Item | Detail |
|---|---|
| Client | Company and contact |
| End client | Who the client is doing this for, if anyone |
| Used for | What they do with it: a pitch, a buying decision, a comparison with another provider |
| Kind of job | Insight report / brand mentions by tier / list pull / demo / feed |
| Steps that apply | All, or which skills are skipped for this kind of job |
| Window | From, to. Checked against what is collected: yes / not yet |
| Platforms | Blended, or one column per platform |
| Markets | Countries, regions or languages |
| Client's date | When they present or need it. Several dates: all of them |
| Our dates | Set by the person making the report: structure on placeholder numbers · data team answer needed by · final |
| Delivered as | Page / workbook / CSVs. Raw data wanted: yes / no |
| Compared against | Their own records, another provider, or nothing |

### 2. What the client asked

<!-- An ask is what the client wants to know or receive. A new ask in a later message gets its own number. -->

| # | Ask, word for word | Who, when |
|---|---|---|
| A1 | "" | |

Later changes to an ask already listed

<!-- A later message that changes or narrows one ask. Start "What changed" with the ask's number. -->

| Date | From | What changed |
|---|---|---|

Conditions and remarks

<!-- Format, markets, window, platforms, and anything else the client said that shapes the whole report. -->

| What | Quote | Who, when |
|---|---|---|

### 3. Sections

<!-- Files only, no page: the sections are the files and their columns, and Key findings, Top posts and About this report are left out. Say so in one line above the table. -->

| # | Section | Answers | Question it answers | Kind of data | Possible? |
|---|---|---|---|---|---|
| S1 | Key findings | All | | Single numbers | |
| S2 | | A1 | | | What stands in the way, in a few words |
| S[n] | Top posts | Standard section | Which posts did best? | Ranking | |
| S[n] | About this report | All | How was it counted, and what is left out? | List | yes |

Extra angles (optional, not asked for)

| Idea | Why it's worth showing | Needs |
|---|---|---|

### 4. Open questions

<!-- Only what blocks work or changes the shape of the report. How many depends on the brief. -->

For the client and the person making the report, grouped by who can answer so each group is one message.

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

The one message to the data team: everything that isn't in ClickHouse today, and everything marked "to check". A "no" is written only when the data team gives one.

| Data point | What's needed (window, platforms, fields, how many accounts) | What happened last time | Answer (who, when) |
|---|---|---|---|

## Part 2: reference for the build

### 7. Data points

One row per number, table or list on the page, or per column in a file.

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
| Report's Drive folder (holds the brief, the plan as a PDF, the workbook and the methodology) | | not created / created [date] / not checked / not planned |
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
| [date] | Version 1: first plan | New request |
