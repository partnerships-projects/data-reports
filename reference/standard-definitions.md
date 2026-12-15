# Standard definitions

Rules that past reports already used. /report-plan uses a row as it stands and marks it "standard", so nobody makes up a rule twice.
A report can change a rule; the change goes in that report's plan with the reason. Nothing here is a formula we haven't used.

## Counting

| Term | Rule | Source |
|---|---|---|
| Post | A post that matches the report's rule, counted once | Sports league report, 2026-12 |
| Creator | An account with at least one matching post, counted per platform. One person on two platforms counts twice | Sports league report, 2026-12 |
| Official accounts | The brand's or league's own accounts are left out of creator counts and top lists | Game mentions dashboard, 2026-11; sports league report, 2026-12 |
| Followers | The creator's latest profile reading. YouTube: subscribers | Sports league report, 2026-12 |
| Views | Instagram: views on videos. TikTok: plays. YouTube: views | Sports league report, 2026-12 |
| Engagements | Likes plus comments. Shares and saves only where the platform has them, and said so | Sports league report, 2026-12; game launch report, 2026-11 |
| Post link | Instagram: `instagram.com/p/[post code]/`. TikTok: `tiktok.com/@[username]/video/[post id]`. YouTube: `youtube.com/watch?v=[post id]`. Checked before use: the code or id is different on every post | Game launch report, 2026-11 |
| Engagement rate | Average likes and comments per matching post, divided by the creator's followers | Sports league report, 2026-12 |
| Typical | The median, not the average | Sports league report, 2026-12 |
| Shares of profile details | Measured on the creators who have that detail, with the count shown | Sports league report, 2026-12 |

## Creator size

| Label | Followers |
|---|---|
| Fans | under 1,000 |
| Nano | 1,000 to 9,999 |
| Micro | 10,000 to 99,999 |
| Mid | 100,000 to 499,999 |
| Macro | 500,000 to 999,999 |
| Mega | 1,000,000 and over |

Followers on the platform they posted on. Tables show the label and the range. Source: game launch report, decision of 2026-11-26.

## Matching posts to a topic or brand

| Term | Rule | Source |
|---|---|---|
| Topic post | The official account is tagged or mentioned, or a hashtag or phrase that counts alone is used, or an ambiguous name appears together with a second signal. Ambiguous names never count alone | Sports league report, 2026-12 |
| Brand mention | The brand's name as a whole word in the caption, or a tag or @mention of one of its official accounts, or one of its hashtags. Photo tags count | Agency brand index, 2026-09 |
| Loose and strict count | Loose: the brand named anywhere in the caption or title. Strict: an explicit hashtag or @tag only. Show both when the client hasn't chosen | Tournament brand mentions job, 2026-08 |
| Names that are common words | Never count alone in caption text: the name must be capitalised, or come with a second signal such as a tag or hashtag | Tournament brand mentions job, 2026-08; sports league report, 2026-12 |
| Spelling | Search accented and plain spellings. Check for the name hidden inside other words | Agency brand index, 2026-09 |
| Evidence | Every matched row keeps which rule fired and the exact word, tag or handle | Agency brand index, 2026-09 |
| Hidden fields | A match only in a field the client can't see on the post (YouTube video tags) is shown as its own line | Game mentions dashboard, 2026-11 |

## Paid: which rule to use

Tiers when the ask is about brands and how much of their mentions is paid. Sponsored or normal when the ask only compares paid and unpaid posts on a topic.
Proposed 2026-12-09 after a test run; not from a past job.

## Paid tiers

One final tier per post and brand, checked in this order.

| Tier | Rule |
|---|---|
| 1 Paid | The platform's paid partnership label |
| 2 Campaign | A campaign hashtag from the client's list, or a brand mention with the creator's own sponsored toggle, a disclosure tag (#gifted, #complimentary, #sponsored) or a partnership phrase |
| 3 Likely | A brand mention with an affiliate link or a discount code |
| 4 Organic | A brand mention or a generic brand hashtag only |

Source: agency brand index, 2026-09. One later job put partnership wording under Likely, not Campaign (game mentions dashboard, 2026-11): say in the plan which version a report uses.
A post that tags several brands with one generic marker (#ad, #gifted) can't be tied to one brand; it gets tier 2 for each, and the client is told.

## Sponsored or normal (two groups, when tiers aren't needed)

A post is sponsored when the platform's paid partnership label is on it, or TikTok marks it as an ad, or the caption has #ad, #sponsored, #partner or the words "paid partnership" (YouTube: title or description). Every other post is normal.
Source: sports league report, 2026-12.

## Calculated measures

| Term | Rule | Source |
|---|---|---|
| EMV | Views / 1,000 x CPM, with paid-ad CPMs per platform and format, shown as low, mid and high; the headline uses mid. The CPM table and its sources go in the methodology | Game launch report, decision of 2026-11-26 |
| Impressions | Not collected. An estimate from views or engagement, always labelled as an estimate. No formula on record: agree one in the plan before using it | Tournament brand mentions job, 2026-08 |
| Outlier post | A post far above the creator's own average. No threshold on record: agree one in the plan | Tournament brand mentions job, 2026-08 |
| Sentiment | Each post or comment scored positive, neutral or negative by the model `cardiffnlp/twitter-xlm-roberta-base-sentiment`; the highest score wins. Posts: the first 200 characters of the caption (YouTube: the title). Comments: the comment text | Sports league report, 2026-12 |
| Fan reaction to sponsored posts | Comments on sponsored posts compared with comments on the same creator's normal posts | Sports league report, 2026-12 |

## Audience

| Term | Rule | Source |
|---|---|---|
| Audience | Say which one on the page: the creators' followers, or the people who comment | Sports league report, 2026-12 |
| Commenter audience | Commenters matched by username to profiles in our database | Sports league report, 2026-12 |
| Follower audience | Gender, age and location of followers, pulled per creator by the data team | Sports league report, 2026-12 |
| Engager sample | Capped per post and limited to a date window, so one viral post can't fill the sample. Likers and commenters kept apart | Creator engagers pull, 2026-09 |

Add a row when a report agrees a rule that the next report can reuse, with the date and the source.
