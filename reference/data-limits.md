# Data limits

What isn't in ClickHouse today, or only in part. Nothing here is a "no": each row means "ask the data team before answering the client", because a custom pull is always an option.
Table and column details live in clickhouse-queries `CLAUDE.md`; nothing is copied here.

| Asked for | In ClickHouse today | What we did last time | How long it took | Source |
|---|---|---|---|---|
| Impressions or reach | no | Estimated from views and engagement, labelled as an estimate | | Tournament brand mentions job, 2026-08 |
| A list of an account's followers | no | Not delivered: it needs a logged-in account. Likers and commenters were delivered; outsourcing was offered | | Creator engagers pull, 2026-09 |
| The people who commented on or liked a creator's posts | no | Scraped per post by the data team: the latest 30 to 50 posts per platform, about 300 people per post so one viral post can't fill the file. Likers and commenters were separate pulls. Each row was joined to the profile details we hold | | Creator engagers pull, 2026-09 |
| Audience of a creator (gender, age, location of followers) | no | Custom pull by the data team, per creator, for 1,000 creators | | Sports league report, 2026-12 |
| Buying power or household income | no | Not delivered: the income estimate wasn't reliable. Age groups were shown | | Sports league report, 2026-12 |
| What comments say | count only | Custom scrape of the comments under picked posts. An older archive covers TikTok and YouTube to about 2026-10-01 | | Sports league report, 2026-12; clickhouse-queries `CLAUDE.md` |
| Sentiment | no | Captions and comments scored by a model; the method is in the methodology | | Sports league report, 2026-12 |
| Audience overlap between a brand and a topic | no | Shown as posts that mention both, and the topic's audience next to the brand's target group | | Sports league report, 2026-12 |
| City | partly | Shown where known, with the share | | Sports league report, 2026-12 |
| Profile details (niche, gender, country, age) | partly | Shown with how many profiles have each detail | | Sports league report, 2026-12 |
| A full year of posts for every creator | partly | Monthly updates keep the last 10 posts per creator. Creators were re-scraped to fill the window | | Agency brand index, 2026-09; tournament brand mentions job, 2026-08 |
| Every post on a topic | partly | Hashtags, brand accounts and tagged sections were scraped on top of the database. Called "broad coverage", not "all" | | Tournament brand mentions job, 2026-08; sports league report, 2026-12 |
| Instagram shares, saves and post language | no | No past job on record | | clickhouse-queries `CLAUDE.md` |
| YouTube shares and a live-stream flag | no | No past job on record | | clickhouse-queries `CLAUDE.md` |
| Paid posts by small creators | partly | The paid label is rare on gifted posts, so posts were tiered: paid, campaign, likely, organic | | Agency brand index, 2026-09 |
| Brand signals on YouTube | partly | Weaker than on Instagram and TikTok; said so next to the numbers. Hidden video tags got their own line | | Tournament brand mentions job, 2026-08; game mentions dashboard, 2026-11 |
| One creator counted once across platforms | partly | Counted per account. A cross-platform id exists | | Sports league report, 2026-12; clickhouse-queries `CLAUDE.md` |

Add or update a row after every job: what was asked, what the data team did, how long it took, the date. "How long it took" starts empty and is filled from real jobs.
