# Section catalogue

The kinds of section a report page can have, and the visual each one uses. /report-page picks from this list.
Marked by Dona on 2026-12-14, from four past pages and one round of new versions.

## How to use it

1. **Start from the plan.** Only the kinds the plan's sections need are used. No report has all of them.
2. **This list is a start, not a limit.** When a data point fits no kind, or the report's topic calls for something different, propose a new visual and say why. The person making the report decides.
3. **The list grows.** When a new kind worked and the person says to keep it, add a row with its date.
4. **A kind bends before a new one is made.** Most kinds take switches, their own unit word and extra parts. The comment above each kind in `examples/report-page/kit.js` lists what it can take.
5. **One block per kind, not one per platform.** When the same kind is needed for each platform, it goes behind one platform switch (`tabs`), which can sit around any kind. Totals stay as one row per platform.

## The look

1. One look for every report: the fonts, cards and header of the sports league report.
2. A colour means the same thing in every report: each platform, each tier, sentiment, sponsored and normal.
3. Inside one section, each stat gets a different visual.
4. A plain table or list is the last choice. A list gets search, filters, bars or small trend lines.
5. A map goes in only when location is part of the ask, and one map is enough: US states for a US report (kind 17), the world or Europe for a global one (kind 30). No analysis by place: no map.

## The kinds

"From" says where the visual comes from: a past report, the new versions of 2026-12-14, or the test pages of the same day.

| # | Kind of section | Kind of data | Use this visual | Not this | From |
|---|---|---|---|---|---|
| 1 | Header and scope | Single numbers | Handwritten label, title, one scope sentence, three headline numbers, jump links | A plain title with one paragraph | Sports league report |
| 2 | Key findings | Words | Short findings side by side | | Sports league report |
| 3 | Totals | Single numbers | Number tiles | | Sports league report |
| 4 | Recent months against the average | Trend, comparison | Twelve months of columns with the last three highlighted, a dashed line for the average month, one headline number. Switches when there is more than one series (per platform, posts or creators) | Three columns alone | New |
| 5 | Platform split | Share | One bar per measure, split by platform | A card per group with a row per platform | Sports league report |
| 6 | Creator profile | Share | One mixed card: donut, columns, a big share, bars and icons | Plain number tiles; lists of counts | Sports league report |
| 7 | Ranking table | Ranking | Rows with bars inside the table, a small trend line per row when there is one, a switch for the measure. Or several counts side by side, sorted by a click on the heading | A plain leaderboard | Sports league report |
| 8 | Brand comparison over time | Trend, comparison | One line per brand, all always drawn, names at the line ends. Brand chips, and a switch for posts, share or rank. Up to four brands; more than four: kind 26 | A picker that hides the other brands | New |
| 9 | Tiers over time | Trend, share | One stacked column chart for the four tiers, a switch for posts or share, click a tier to single it out | Four small charts, one per tier | New |
| 9 | Posts per day | Trend | A calendar of squares, darker for more posts, event days marked | A small chart per group | New |
| 10 | Tier rules | Share | A bar split into the four tiers, then the checks in the order they run, each with its count and what moves on | A card per tier | New |
| 11 | How a brand is matched | Share | One example post with the matched parts marked, next to a bar per signal. Hashtags folded to the top few. What is never counted is listed | The full list of accounts and hashtags | New |
| 12 | Sentiment | Share | One stacked bar per platform; a table with a bar that leans positive or negative. Says what was scored: posts or comments | | Sports league report |
| 13 | Group against group | Comparison | Two dots per row with the gap drawn between them, a switch for the measure. The rows are sizes, platforms or other groups. Months as rows: kind 28 | Tiles and stacked bars per group | New |
| 14 | Quote examples | Words | Two columns of quotes | | Sports league report |
| 15 | Audience profile | Share | Headline shares, an age pyramid, a grid of squares for where the audience lives, bar lists | | Sports league report |
| 15 | Audience measures by platform | Comparison | Dots on one scale: one row per measure, one dot per platform. For measures about different things (women, an age group). Shares of one whole, such as countries: kind 29 | A table of numbers | New |
| 16 | Creator list | List | Creator cards with size, platform, followers, an engagement bar and a small trend. Search and size chips. A switch to a table with bars in the cells | A plain table | New |
| 17 | Map | Map | A shaded map of US states with a picker and a switch, next to bar lists | A map in a report where location isn't asked | Sports league report |
| 18 | Local area deep dive | Map | A bubble map with distance rings, a city table | | Sports league report |
| 19 | Event comparison | Comparison, trend | A verdict card; one card per event with daily columns and the event days marked | | Sports league report |
| 20 | A creator group in focus | Share, single numbers | A different visual per stat: columns for size, bars for topics, person icons for reach | | Sports league report |
| 21 | Target group fit | Comparison, share | The audience as 100 person icons next to an average account; one bar per trait with the average marked | A card per target group with a small chart | New |
| 22 | Outlier posts | Comparison, list | Each post a dot, placed by how far above its creator's normal it is. Outliers named | A plain table | New |
| 22 | Cross-platform creators | List | A grid of dots: one row per creator, one column per platform | A plain table | New |
| 23 | Top posts | List | Post cards: the main number first, then what the plan has: how far above the creator's normal, the date, the tier, why the post is on the page. Platform chips, an order switch, a brand picker when the posts are per brand | A plain table | New |
| 24 | Written analysis | Words | Bullets written from the data | | Tournament brand mentions job |
| 25 | Method and files | Words | A method card in plain words; a preview of the file columns | | Tournament brand mentions job |
| 26 | Many names by month | Trend, comparison | A grid: one row per brand, kind or topic, one square per month, darker for more, the total at the end of the row. Chips and switches above it | A line chart with more than four lines | Test of 2026-12-14 |
| 27 | Tier split by name | Share, comparison | One bar per brand split into the four tiers, with all four shares written next to it and the paid share in bold. Chips for the platform | Shares written inside the bar, where the small ones don't fit | Test of 2026-12-14 |
| 28 | Two groups over time | Trend, comparison | One line per group with the gap between them shaded, names at the line ends. Next to it three facts: the first group's share, the months each group was ahead as twelve squares, the closest and the widest month. A switch for the tier or platform | Two dots per month, which leaves half the card empty | Dona's note of 2026-12-14 |
| 29 | Where the audience lives, per platform | Share | 100 squares per platform, coloured by country, the biggest share as a headline and the list next to the squares. Two or three platforms. Fits any shares of one whole | Dots on one scale, where one country sits far to the right and the rest in a heap | Dona's note of 2026-12-14 |
| 30 | World map | Map | The same map by country: the world, with a closer view of Europe, a picker and a switch, next to a bar list of the top countries. Another region needs its shapes made first | A map in a report where location isn't asked. A second map when one already answers the ask | Dona's note of 2026-12-14 |
