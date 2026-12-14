<!-- Notes inside these marks are for the writer. They never appear in a workbook. -->
<!-- This file says which tabs and tables the workbook has. It holds labels, never numbers. The script adds the first tab (Fill status), the definitions from the plan and the colours. -->

# Workbook layout: [topic]

Made by /report-workbook from the plan and the approved page. The script turns it into the workbook. It holds no numbers.

## Lists

<!-- Labels that more than one table uses. Items are separated by semicolons. A label that is not known yet goes in square brackets. -->

| List | Items |
|---|---|
| Platforms | Instagram; TikTok |
| Months | [the months of the window, written out: December 2025; January 2026; ...] |
| Sizes | Fans (under 1K); Nano (1K to 10K); Micro (10K to 100K); Mid (100K to 500K); Macro (500K to 1M); Mega (1M and over) |
| Tiers | Paid; Campaign; Likely; Organic |
| Countries | [country 1]; [country 2]; [country 3]; Other |
| Brands | [brand 1]; [brand 2] |

<!-- One "## S[n] · Short name" per section of the plan that has numbers, in the plan's order. The short name is the tab's name: plain words, 31 characters at most. The section's full title and its question come from the plan. -->
<!-- The Key findings section's tab is called Summary. The script adds the list of tabs under its tables. "Fill status" and "About" are made by the script. -->

## S1 · Summary

### Header numbers
The numbers in the page's header. Filled last, from checked tables.
Rows: 3

| # | Number | Label | Tab |
|---|---|---|---|

### Key findings
Written last, from checked tables only.
Rows: 5

| Topic | Figure | Finding | Tab |
|---|---|---|---|

## S[n] · [Short name]

<!-- One "### D[n] · Table name" per table. Data points that share their rows share a table: "### D1 D2 D3 · Totals per platform". -->
<!-- A plain line under the heading is a note the reader must see; it is shown in orange above the table. Leave it out when there is nothing to say. -->
<!-- "Rows:" makes the rows. Three ways, or leave the line out and write the rows in the table. -->

<!-- 1. One row per item of a list. -->
### D[n] · [Table name]
Rows: Months

| Month | Instagram posts | TikTok posts |
|---|---|---|

<!-- 2. One row per combination of lists, or of a list and a number. For three or more things, or several switches on one block. -->
### D[n] · [Table name]
Rows: Brands × Platforms

| Brand | Platform | Posts, loose | Posts, strict |
|---|---|---|---|

<!-- 3. Empty rows, as many as the page shows, for a ranking. They are numbered when the first column is "#". -->
### D[n] · [Table name]
Rows: 10

| # | Topic | Creators |
|---|---|---|

<!-- A share comes with its count and with its base, the number it is measured on, in a column of its own. -->
### D[n] · [Table name]
Each share is of the creators with a known country, the last column.
Rows: Platforms × Countries

| Platform | Country | Creators | Share | Creators with a known country |
|---|---|---|---|---|

<!-- 4. Rows written out, for labels no list holds. -->
### D[n] · [Table name]

| Signal | Posts |
|---|---|
| Brand account tagged or mentioned | |
| Brand hashtag | |
