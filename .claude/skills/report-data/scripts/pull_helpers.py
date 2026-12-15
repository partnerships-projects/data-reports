"""Helpers for a report's pull scripts: runs that can be stopped and started again, and that stay under
the memory limit. No SQL and no column names here: those come from clickhouse-queries, per report.

How to use it
  1. Start the script from ch_template.py (clickhouse-queries) and keep its connection block as it is.
     Add send_receive_timeout=1200 to get_client: some queries take several minutes.
  2. Copy this file next to the script on the machine that runs it, then: from pull_helpers import *
  3. Pull by day:   pull_by_day(client, SQL, "2026-01-01", "2026-02-01", OUT, "posts_instagram", params)
     Look up ids:   lookup(client, SQL, ids, OUT, "creators_instagram", params)

SQL for pull_by_day filters on {d1:DateTime} and {d2:DateTime}; SQL for lookup filters on {ids:Array(String)}.
The patterns come from the game launch report's scripts (2026-11), where they ran on the real database.
Scripts print counts only. The files they save stay on the machine that ran them, never in git.
"""
import glob
import os
import time
from datetime import date, datetime, timedelta

import pandas as pd

MIN_SLICE = timedelta(minutes=15)  # a time slice is never split smaller than this
MIN_IDS = 25  # an id list is never split smaller than this


def out_dir(script_file, name="data"):
    """A folder next to the script for the saved files."""
    path = os.path.join(os.path.dirname(os.path.abspath(script_file)), name)
    os.makedirs(path, exist_ok=True)
    return path


def _write(df, path):
    try:
        df.to_parquet(path + ".parquet", index=False)
    except ImportError:  # no pyarrow on this machine: gzipped CSV instead
        df.to_csv(path + ".csv.gz", index=False, encoding="utf-8")


def _read(path):
    if os.path.exists(path + ".parquet"):
        return pd.read_parquet(path + ".parquet")
    if os.path.exists(path + ".csv.gz"):
        return pd.read_csv(path + ".csv.gz", dtype=str)
    return pd.DataFrame()


def done(out, name):
    return any(os.path.exists(os.path.join(out, name + ext)) for ext in (".parquet", ".csv.gz"))


def save(df, out, name):
    _write(df, os.path.join(out, name))


def load(out, prefix):
    """Every saved file whose name starts with prefix, as one table."""
    names = sorted({os.path.basename(f).replace(".parquet", "").replace(".csv.gz", "")
                    for f in glob.glob(os.path.join(out, prefix + "*")) if f.endswith((".parquet", ".csv.gz"))})
    parts = [_read(os.path.join(out, n)) for n in names]
    return pd.concat(parts, ignore_index=True) if parts else pd.DataFrame()


def latest(df, keys=("user_id", "post_id"), by="date_scraped"):
    """One row per post: the newest scrape. Done here, not in SQL, where it has hit the memory limit."""
    if df.empty:
        return df
    return df.sort_values(by).drop_duplicates(list(keys), keep="last").reset_index(drop=True)


def _memory(e):
    return "MEMORY_LIMIT_EXCEEDED" in str(e)


def fetch(client, sql, d1, d2, params=None):
    """Run sql for the time slice [d1, d2). On the memory limit, split the slice in half and try again."""
    p = dict(params or {}, d1=d1.strftime("%Y-%m-%d %H:%M:%S"), d2=d2.strftime("%Y-%m-%d %H:%M:%S"))
    try:
        return client.query_df(sql, parameters=p)
    except Exception as e:
        if not _memory(e) or d2 - d1 <= MIN_SLICE:
            raise
        mid = d1 + (d2 - d1) / 2
        print(f"    memory limit on {d1:%m-%d %H:%M} to {d2:%m-%d %H:%M}: split in two")
        return pd.concat([fetch(client, sql, d1, mid, params), fetch(client, sql, mid, d2, params)], ignore_index=True)


def fetch_ids(client, sql, ids, params=None):
    """Run sql for a list of ids. On the memory limit, split the list in half and try again."""
    try:
        return client.query_df(sql, parameters=dict(params or {}, ids=list(ids)))
    except Exception as e:
        if not _memory(e) or len(ids) <= MIN_IDS:
            raise
        half = len(ids) // 2
        print(f"    memory limit on {len(ids)} ids: split in two")
        return pd.concat([fetch_ids(client, sql, ids[:half], params), fetch_ids(client, sql, ids[half:], params)], ignore_index=True)


def pull_by_day(client, sql, start, end, out, name, params=None, keys=("user_id", "post_id")):
    """One file per day for [start, end): name_YYYY-MM-DD. Days already saved are skipped.
    Each file holds the newest scrape of each post. Prints one line per day and returns the rows saved in this run."""
    day, last, total = date.fromisoformat(start), date.fromisoformat(end), 0
    while day < last:
        fname = f"{name}_{day}"
        if done(out, fname):
            print(f"{fname}: already saved, skipped")
        else:
            t0 = time.time()
            d1 = datetime.combine(day, datetime.min.time())
            raw = fetch(client, sql, d1, d1 + timedelta(days=1), params)
            df = latest(raw, keys) if keys and len(raw) else raw
            save(df, out, fname)
            total += len(df)
            who = f", {df['user_id'].nunique():,} accounts" if "user_id" in df.columns else ""
            print(f"{fname}: {len(df):,} rows kept of {len(raw):,}{who}, {time.time() - t0:.0f}s")
        day += timedelta(days=1)
    print(f"{name}: {total:,} rows saved in this run")
    return total


def lookup(client, sql, ids, out, name, params=None, chunk=1000, save_every=20):
    """Details for a list of ids, in chunks. Ids already looked up are skipped, found or not.
    Use chunk=200 for a wide list of columns, and never more than 2,000: longer id lists are refused."""
    path, seen_path = os.path.join(out, name), os.path.join(out, name + "_looked_up")
    found, seen_df = _read(path), _read(seen_path)
    seen = set(seen_df["id"].astype(str)) if len(seen_df) else set()
    todo = sorted(set(map(str, ids)) - seen)
    print(f"{name}: {len(seen) + len(todo):,} ids, {len(todo):,} to look up")
    t0, parts = time.time(), []
    for i in range(0, len(todo), chunk):
        part = todo[i:i + chunk]
        parts.append(fetch_ids(client, sql, part, params))
        seen.update(part)
        if (i // chunk + 1) % save_every == 0 or i + chunk >= len(todo):
            found = pd.concat([found] + parts, ignore_index=True)
            parts = []
            _write(found, path)
            _write(pd.DataFrame({"id": sorted(seen)}), seen_path)
            print(f"  {min(i + chunk, len(todo)):,}/{len(todo):,} looked up, {time.time() - t0:.0f}s")
    print(f"{name}: {len(found):,} rows for {len(seen):,} ids")
    return found
