#!/usr/bin/env python3
"""Puts a report's numbers into its workbook, and checks that they arrived.

  python3 fill_workbook.py check  <workbook.xlsx> <numbers.json> <out folder> [--by NAME] [--date YYYY-MM-DD] [--refill T_name ...]
  python3 fill_workbook.py verify <workbook.xlsx> <out folder>/fill.json

<workbook.xlsx> is the workbook as it is now: the Google Sheet exported as .xlsx.
<numbers.json> comes from the report's numbers script:

  {"tables": {"T_D4": {"header": ["Month", "Posts"], "rows": [["May 2026", 120]], "base": "...", "note": "..."}},
   "decisions": [["Topic", "2026-12-14", "Decision"]], "open": [["Topic", "2026-12-14", "What is open"]]}

check  compares the numbers with the workbook's tables, then writes into the out folder:
       fill.json    every cell to write, as ranges with their values, for the Google Sheets connector
       filled.xlsx  the same workbook with those cells written, for a session without the connector
       It writes nothing when a table doesn't fit: the reasons are printed and it stops.
verify compares the workbook, exported again after filling, with fill.json, cell by cell.

Only the cells to fill (yellow) are written. A table a person set to Checked or Not available is left
alone unless it is named after --refill. The status is set to Filled, never to Checked.
"""
import datetime
import json
import os
import re
import sys

import openpyxl
from openpyxl.utils import get_column_letter, range_boundaries

YELLOW = "FFF2CC"
STATUS_HEAD = "Name of the range"
HANDS_OFF = ("checked", "not available")


def stop(lines):
    for line in lines if isinstance(lines, list) else [lines]:
        print("STOP: " + line)
    sys.exit(1)


def is_fill(cell):
    f = cell.fill
    return bool(f and f.fill_type and str(f.fgColor.rgb or "")[-6:].upper() == YELLOW)


def norm(v):
    """A value as it is compared: numbers that are whole count as whole, text is trimmed."""
    if v is None:
        return ""
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, (int, float)):
        return str(int(v)) if float(v).is_integer() else repr(round(float(v), 9))
    s = str(v).strip()
    try:
        x = float(s.replace(",", "")) if re.fullmatch(r"-?[\d,]*\.?\d+", s) else None
    except ValueError:
        x = None
    return norm(x) if x is not None else s


def same(a, b):
    na, nb = norm(a), norm(b)
    if na == nb:
        return True
    try:
        fa, fb = float(na), float(nb)
        return abs(fa - fb) <= 1e-9 * max(1.0, abs(fa), abs(fb))
    except ValueError:
        return False


def a1(ws, c1, r1, c2, r2):
    name = "'" + ws.title.replace("'", "''") + "'"
    return f"{name}!{get_column_letter(c1)}{r1}:{get_column_letter(c2)}{r2}"


def joined(blocks):
    """Blocks right under each other in the same columns of one tab go as one block: fewer writes to the Sheet."""
    out = []
    for b in sorted(blocks, key=lambda b: (b["range"].rsplit("!", 1)[0],) + tuple(range_boundaries(b["range"].rsplit("!", 1)[1]))):
        sheet, ref = b["range"].rsplit("!", 1)
        c1, r1, c2, r2 = range_boundaries(ref)
        last = out[-1] if out else None
        if last and last["at"][:3] == (sheet, c1, c2) and last["at"][3] + 1 == r1:
            last["values"] += b["values"]
            last["at"] = (sheet, c1, c2, r2)
            last["range"] = f"{sheet}!{get_column_letter(c1)}{last['first']}:{get_column_letter(c2)}{r2}"
            if b["table"] not in last["table"].split(", "):
                last["table"] += ", " + b["table"]
        else:
            out.append({"range": b["range"], "values": [list(v) for v in b["values"]], "table": b["table"], "at": (sheet, c1, c2, r2), "first": r1})
    return [{k: b[k] for k in ("range", "values", "table")} for b in out]


def tables_of(wb):
    """Every named table: {name: (sheet, first col, header row, last col, last row)}."""
    out = {}
    for name, dn in wb.defined_names.items():
        if not name.startswith("T_") or name == "T_About":
            continue
        for sheet, ref in dn.destinations:
            c1, r1, c2, r2 = range_boundaries(ref.replace("$", ""))
            out[name] = (wb[sheet], c1, r1, c2, r2)
    return out


def status_rows(wb):
    """The first tab's table of tables: {range name: row}, and the column of each heading."""
    ws = wb.worksheets[0]
    for row in ws.iter_rows():
        heads = {str(c.value).strip(): c.column for c in row if c.value is not None}
        if STATUS_HEAD in heads and "Status" in heads:
            rows, r = {}, row[0].row + 1
            while ws.cell(r, heads[STATUS_HEAD]).value:
                rows[str(ws.cell(r, heads[STATUS_HEAD]).value).strip()] = r
                r += 1
            return ws, heads, rows
    stop("the first tab has no table with the headings 'Name of the range' and 'Status'")


def free_rows(ws, title):
    """The empty rows of a list on the first tab (Decisions made, Still open), under its headings."""
    top = next((row[0].row for row in ws.iter_rows(min_col=1, max_col=1) if str(row[0].value or "").strip() == title), None)
    if top is None:
        return []
    head = next((r for r in range(top + 1, top + 6) if str(ws.cell(r, 1).value or "").strip() == "Topic"), None)
    if head is None:
        return []
    filled = lambda r: any(ws.cell(r, c).value not in (None, "") for c in (1, 2, 3))
    r = head + 1
    while filled(r):  # lines already written
        r += 1
    rows = []
    while not filled(r) and len(rows) < 30:
        rows.append(r)
        r += 1
    return rows[:-1] if filled(r) else rows  # keep one empty row above the next list


def plan_table(name, spec, ws, c1, r1, c2, r2):
    """Match the numbers' rows to the table's rows. Returns (cells to write, notes, problems)."""
    problems, notes, cells = [], [], {}
    head = [ws.cell(r1, c).value for c in range(c1, c2 + 1)]
    want = spec.get("header") or []
    if [norm(h) for h in head] != [norm(h) for h in want]:
        return {}, [], [f"{name}: the headings differ. Workbook: {head}. Numbers: {want}"]
    rows = list(range(r1 + 1, r2 + 1))
    fixed = {r: {c: ws.cell(r, c).value for c in range(c1, c2 + 1)
                 if ws.cell(r, c).value not in (None, "") and not is_fill(ws.cell(r, c))} for r in rows}
    used = set()
    for i, nrow in enumerate(spec.get("rows") or []):
        if len(nrow) != len(head):
            problems.append(f"{name}: row {i + 1} has {len(nrow)} values, the table has {len(head)} columns")
            continue
        best = None
        for r in rows:
            if r in used:
                continue
            if all(same(v, nrow[c - c1]) for c, v in fixed[r].items()):
                if best is None or len(fixed[r]) > len(fixed[best]):
                    best = r
        if best is None:
            problems.append(f"{name}: no row left in the table for {nrow[:3]}")
            continue
        used.add(best)
        for c in range(c1, c2 + 1):
            v = nrow[c - c1]
            if c in fixed[best] or v is None:
                continue
            if isinstance(v, str) and v.startswith("="):
                problems.append(f"{name}: a formula is not a number ({v[:30]})")
                continue
            if not is_fill(ws.cell(best, c)):
                problems.append(f"{name}: {get_column_letter(c)}{best} is not a cell to fill, but the numbers have '{v}' for it")
                continue
            cells[(best, c)] = v
    unused = [r for r in rows if r not in used]
    if unused:
        notes.append(f"{len(unused)} of {len(rows)} rows not used")
    empty = sum(1 for r in used for c in range(c1, c2 + 1) if is_fill(ws.cell(r, c)) and (r, c) not in cells)
    if empty:
        notes.append(f"cells without a value: {empty}")
    return cells, notes, problems


def rectangles(ws, cells):
    """Cells to write, grouped into as few blocks as possible: [(range, rows of values)]."""
    runs = {}
    for r in sorted({r for r, _ in cells}):
        cols = sorted(c for rr, c in cells if rr == r)
        start = prev = cols[0]
        for c in cols[1:] + [None]:
            if c is None or c != prev + 1:
                runs.setdefault((start, prev), []).append(r)
                start = c
            prev = c
    out = []
    for (ca, cb), rs in sorted(runs.items()):
        block = [rs[0]]
        for r in rs[1:] + [None]:
            if r is None or r != block[-1] + 1:
                out.append({"range": a1(ws, ca, block[0], cb, block[-1]),
                            "values": [[cells[(rr, c)] for c in range(ca, cb + 1)] for rr in block]})
                block = [r]
            else:
                block.append(r)
    return out


def check(argv):
    by, date, refill, rest, i = "Claude", datetime.date.today().isoformat(), set(), [], 0
    while i < len(argv):
        if argv[i] == "--by":
            by, i = argv[i + 1], i + 2
        elif argv[i] == "--date":
            date, i = argv[i + 1], i + 2
        elif argv[i] == "--refill":
            i += 1
            while i < len(argv) and not argv[i].startswith("--"):
                refill.add(argv[i])
                i += 1
        else:
            rest.append(argv[i])
            i += 1
    if len(rest) != 3:
        stop("use: fill_workbook.py check <workbook.xlsx> <numbers.json> <out folder> [--by NAME] [--date YYYY-MM-DD] [--refill T_name ...]")
    book, numbers_path, out = rest
    wb = openpyxl.load_workbook(book)
    numbers = json.load(open(numbers_path, encoding="utf-8"))
    tabs, (st_ws, heads, st_rows) = tables_of(wb), status_rows(wb)
    col = {k: heads.get(k) for k in ("Status", "Base", "Filled on", "By", "Note")}
    if None in col.values():
        stop(f"the first tab's table has no column for: {[k for k, v in col.items() if v is None]}")

    problems, writes, status, lines, skipped = [], [], [], [], []
    for name, spec in (numbers.get("tables") or {}).items():
        if name not in tabs:
            problems.append(f"{name}: the workbook has no table with this name")
            continue
        if name not in st_rows:
            problems.append(f"{name}: the first tab has no row for this table")
            continue
        now = str(st_ws.cell(st_rows[name], col["Status"]).value or "").strip()
        if now.lower() in HANDS_OFF and name not in refill:
            skipped.append(f"{name}: left alone, a person set it to {now}")
            continue
        ws, c1, r1, c2, r2 = tabs[name]
        cells, notes, bad = plan_table(name, spec, ws, c1, r1, c2, r2)
        problems += bad
        if bad or not cells:
            if not bad:
                problems.append(f"{name}: the numbers have nothing to write")
            continue
        changed = sum(1 for (r, c), v in cells.items()
                      if ws.cell(r, c).value not in (None, "") and not str(ws.cell(r, c).value).startswith("[") and not same(ws.cell(r, c).value, v))
        if changed:
            notes.append(f"cells that differ from what was there: {changed}")
        for w in rectangles(ws, cells):
            writes.append(dict(w, table=name))
        r = st_rows[name]
        first, last = min(col.values()), max(col.values())
        row = [st_ws.cell(r, c).value for c in range(first, last + 1)]
        new = {"Status": "Filled", "Base": spec.get("base") or "", "Filled on": date, "By": by, "Note": spec.get("note") or ""}
        for k, v in new.items():
            row[col[k] - first] = v
        status.append({"range": a1(st_ws, first, r, last, r), "values": [["" if v is None else v for v in row]], "table": name})
        lines.append(f"{name}: {len(cells)} cells" + (" · " + " · ".join(notes) if notes else "") + (f" · was {now}" if now and now != "Empty" else ""))

    lists = []
    for key, title in (("decisions", "Decisions made"), ("open", "Still open")):
        items = numbers.get(key) or []
        if not items:
            continue
        rows = free_rows(st_ws, title)
        if len(rows) < len(items):
            problems.append(f"'{title}' has {len(rows)} free rows on the first tab and {len(items)} lines to add: add rows there first")
            continue
        for r, item in zip(rows, items):
            lists.append({"range": a1(st_ws, 1, r, 3, r), "values": [list(item)[:3]], "table": title})

    if problems:
        stop(problems + ["nothing was written"])

    os.makedirs(out, exist_ok=True)
    plan = {"made_on": date, "by": by, "workbook": os.path.basename(book), "writes": writes + joined(status) + joined(lists)}
    json.dump(plan, open(os.path.join(out, "fill.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for w in plan["writes"]:
        sheet, ref = w["range"].rsplit("!", 1)
        ws = wb[sheet.strip("'").replace("''", "'")]
        ca, ra, _, _ = range_boundaries(ref)
        for dr, vals in enumerate(w["values"]):
            for dc, v in enumerate(vals):
                ws.cell(ra + dr, ca + dc).value = v
    wb.save(os.path.join(out, "filled.xlsx"))

    for line in lines + skipped:
        print(line)
    empty = [n for n in tabs if n not in (numbers.get("tables") or {}) and str(st_ws.cell(st_rows.get(n, 1), col["Status"]).value or "").strip() in ("", "Empty")]
    print(f"\ntables filled {len(lines)} · left alone {len(skipped)} · still empty {len(empty)}" + (": " + ", ".join(sorted(empty)) if empty else ""))
    print(f"cells to write {sum(len(r) for w in writes for r in w['values'])} in {len(writes)} blocks · status rows {len(status)} · list lines {len(lists)} · writes to the Sheet {len(plan['writes'])}")
    print(f"written: {os.path.join(out, 'fill.json')} and {os.path.join(out, 'filled.xlsx')}")


def verify(argv):
    if len(argv) != 2:
        stop("use: fill_workbook.py verify <workbook.xlsx> <fill.json>")
    wb = openpyxl.load_workbook(argv[0], data_only=True)
    plan = json.load(open(argv[1], encoding="utf-8"))
    n, diffs = 0, []
    for w in plan["writes"]:
        sheet, ref = w["range"].rsplit("!", 1)
        title = sheet.strip("'").replace("''", "'")
        if title not in wb.sheetnames:
            diffs.append(f"{w['range']}: the workbook has no tab '{title}'")
            continue
        ws = wb[title]
        ca, ra, _, _ = range_boundaries(ref)
        for dr, vals in enumerate(w["values"]):
            for dc, v in enumerate(vals):
                n += 1
                got = ws.cell(ra + dr, ca + dc).value
                if isinstance(got, (datetime.datetime, datetime.date)) and not isinstance(v, (int, float)):
                    got = got.date().isoformat() if isinstance(got, datetime.datetime) else got.isoformat()
                if not same(got, v):
                    diffs.append(f"{title}!{get_column_letter(ca + dc)}{ra + dr} ({w.get('table', '')}): workbook has {got!r}, numbers have {v!r}")
    print(f"cells compared {n} · differences {len(diffs)}")
    for d in diffs[:40]:
        print("  " + d)
    if len(diffs) > 40:
        print(f"  ... and {len(diffs) - 40} more")
    sys.exit(1 if diffs else 0)


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] not in ("check", "verify"):
        stop("use: fill_workbook.py check ... or fill_workbook.py verify ...")
    (check if sys.argv[1] == "check" else verify)(sys.argv[2:])
