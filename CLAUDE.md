# Data reports

Templates and skills that make custom data reports quick and repeatable, for Dona and the team.
This repo holds the process only: no report lives here. Each real report gets its own chat with this repo attached.
Side area, not deliverability: don't mix it with other projects.

## Rules

1. **Show every file before writing it.** Write after the OK.
2. **Templates and made-up examples only.** No raw reports, exports, client data, client names or creator names. No secrets.
3. **Read-only repos.** Never write to clickhouse-queries or donas-brain from this repo's chats.
4. **ClickHouse rules come from clickhouse-queries.** Read its CLAUDE.md before any query: SELECT only, start from `ch_template.py`, never guess columns, mind the limits. Don't copy its schemas here.
5. **Two sources per report.** The plan holds what is shown and how each thing is defined. The workbook holds the numbers. The page and the methodology are produced from those two and never edited on their own.
6. **Workbook before page.** The page is filled only from a finished workbook.
7. **Test first.** Every pull runs as scope (counts only), then sample (read the rows), then full pool.
8. **A skill never approves.** Skills propose and list findings; a person decides and sends.
9. **Short.** Tables over paragraphs, plain words, absolute dates.
10. **The brain waits.** Don't bring up brain updates during the work or after a step. They happen once, at the end, when Dona says the work is done.
11. **Finished skills are frozen.** /report-plan and stage 1 of /report-page change only when a person asks for that change. Claude can propose a change and wait; it never edits them on its own.
12. **One way to change a plan after its OK.** The skill that finds the plan out of step shows the change and waits. After the OK that skill writes it into `plan.md`: the version goes up by one, with one row in the change log, and the PDF is made again and replaces the one in Drive. A changed definition also goes to its row on the workbook's About tab. A link or a status in "Where it lives" is updated with no new version. A new ask, section or data point goes through /report-plan.

## How a report runs

| # | Skill | Output | Status |
|---|---|---|---|
| 1 | /report-plan | The plan: asks, sections, kind of data, feasibility, open questions. Shown as a PDF | built 2026-12-09, tested six times on made-up briefs (last on 2026-12-10). Stable for now. Boris's review comes later, so it may still change |
| 2 | /report-page | The page on placeholder data, for the client to approve | Stage 1 (the bare structured page, made from the plan by a script) built 2026-12-10. Stage 2 (the design: a visual for each data point, on sample data) built 2026-12-14. Both stages run twice by fresh sessions on made-up plans on 2026-12-14. The fixes from the second run are not run by a fresh session yet. The section catalogue is marked (2026-12-14) and a made-up page with every kind of section is in `examples/report-page/` |
| 3 | /report-workbook | The empty workbook, one tab per section | built 2026-12-14, in the shape of the final sports league workbook. Run twice by fresh sessions on made-up plans and pages on 2026-12-14. Upload to Drive as a Google Sheet tested once. The fixes from those runs are not run by a fresh session yet |
| 4 | /report-data | The workbook filled with checked numbers | built 2026-12-15. Run twice by fresh sessions on a practice database of made-up posts on 2026-12-15. The fixes from the second run are not run by a fresh session yet. Not run on the real database yet |
| 5 | /report-page | The page refilled from the workbook | built 2026-12-15 as stage 3 of /report-page. Run twice by fresh sessions on made-up pages and workbooks on 2026-12-15. The fixes from those runs are not run by a fresh session yet |
| 6 | /report-methodology | The methodology doc and the short version on the page | built 2026-12-16. Run twice by fresh sessions on made-up reports on 2026-12-16. Upload to Drive as a Google Doc tested once. The fixes from those runs are not run by a fresh session yet |
| 7 | /report-check | A list of gaps and mismatches for a person to judge | built 2026-12-16. Run twice by fresh sessions on made-up reports on 2026-12-16. The fixes from those runs are not run by a fresh session yet |

All seven were run in a row by fresh sessions on one made-up brief on 2026-12-16, on the practice database. The fixes from that run are not run by a fresh session yet.

Kinds of job covered: insight reports (several questions about a topic) and brand mentions by tier.
List pulls, demos and feeds are recognised by /report-plan, which says which steps to skip.

## Where things are

| What | Where |
|---|---|
| Skills | `.claude/skills/[skill]/SKILL.md`. Type / to see them |
| Templates | `templates/` |
| Reference lists (intake questions, data limits, standard definitions, section catalogue) | `reference/` |
| Made-up examples | `examples/` |
| A report's plan, scripts and page code | Its own private repo. Data files stay out of git |
| A report's plan as a PDF | Made from `plan.md` by `.claude/skills/report-plan/scripts/plan_to_pdf.js`, kept in the report's Drive folder. Never edited by hand |
| A report's page | One Vercel project per report, deployed from that repo, with a password. Dona's Vercel account while testing |
| A report's brief, workbook and methodology | Google Docs and a Google Sheet in the report's own folder: Drive folder "Data reports" (shared with the team), then the client, then the report |
| A report's links | The "Where it lives" table in its plan |
| ClickHouse rules and schemas | partnerships-projects/clickhouse-queries `CLAUDE.md` |

## Open

| Open point | Since | Notes |
|---|---|---|
| Boris reviews /report-plan and the look of the plan's PDF. Until then both may change | 2026-12-10 | Left for later by Dona on 2026-12-10. It doesn't block /report-page. To ask him then: what he asks before a report starts that the plan misses; which paid-tier version is standard, and which fields and word lists mark a post as paid; whether the places things live are OK (Vercel account, Drive folder, methodology as a Google Doc); the page code of the sports league report (`build.py`, `filled.py`, no data files); how past pages were given a password (Vercel's own password needs a paid plan) |
| Laptop access to ClickHouse. When Dona has it: the first run of /report-data on the real database, and spot-check queries for /report-check (left out of its first version) | 2026-12-16 | Dona will say when access is ready. Until then /report-data is tested on a practice database only |

## Decisions

| Date | Decision | Why |
|---|---|---|
| 2026-12-09 | Plan and workbook are the two sources; page and methodology come from them | In a past report the three drifted apart |
| 2026-12-09 | The client approves the page on placeholder data. The workbook is internal | Dona |
| 2026-12-09 | Open questions go to the person making the report, tagged by who can answer | Dona |
| 2026-12-09 | Concept and page are separate skills | The concept is agreed before design time is spent |
| 2026-12-09 | First version covers insight reports and brand mentions by tier | 5 of 8 past jobs |
| 2026-12-09 | Nothing is written off. Data that isn't in ClickHouse becomes a question for the data team; only a person says no | Dona: custom pulls with the data team are always open |
| 2026-12-09 | Pages are hosted in Dona's Vercel account while testing. Workbook and methodology live in one Drive folder per report. The methodology is a Google Doc | Dona. Boris can change these later |
| 2026-12-09 | The brief is saved as a Google Doc next to the workbook and methodology | Dona: everything for a client as one package in one place, kept for reference |
| 2026-12-10 | The plan is shown as a PDF in the look of the past report briefs. The plan's text stays the source; a script makes the PDF from it | Dona: it should look like the example briefs. A second copy edited by hand would drift |
| 2026-12-10 | The page is built in two stages: a script makes the bare structured page from the plan, then the design stage works on that page. Pages are shown as a link, never as a file to download | Dona: structure first, pretty second. Keeping it out of /report-plan leaves that skill as it is |
| 2026-12-14 | Every report uses the same fonts, colours and card design, for now. Which sections and visuals appear follows the data | Dona. It may change later |
| 2026-12-14 | The workbook follows the final sports league workbook: Fill status, Summary, one tab per section, About | Dona: that workbook went through about 20 versions |
| 2026-12-17 | The data-reports repo stays public. Everything in it can be read by anyone, so rule 2 has no exceptions | Dona |

## Dona's brain
This repo is one of Dona's projects. Dona's brain is the repo partnerships-projects/donas-brain.
At the start of a session: if donas-brain isn't in this session, attach it, then read its CLAUDE.md and BRAIN.md and follow their rules.
Never write to donas-brain from this repo's chats. Brain changes are left for /brain-update or the "Brain questions" chat to propose.
