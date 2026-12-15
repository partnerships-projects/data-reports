"""Reads a report's workbook and writes what the page needs from it as one file, tables.json.

    python3 workbook_tables.py [workbook.xlsx] [output folder]

The workbook is today's export of the report's Google Sheet. For every named table it writes the heading
row, the rows, and its line on the first tab: data points, status, base, date and note. It also writes the
first tab's basics, the lists "Decisions made" and "Still open", and the About tab's definitions.

It prints one line per table and which tables a person has not set to Checked. It changes nothing in the
workbook, and tables.json is a scratch file: it holds the report's numbers and stays out of git.
"""
import datetime
import json
import os
import sys

import openpyxl
from openpyxl.utils import range_boundaries

STATUS_HEAD = "Name of the range"
COLUMNS = {"Data points": "data_points", "Tab": "tab", "Table": "table", "Source": "source", "Status": "status",
           "Base": "base", "Filled on": "filled_on", "By": "by", "Note": "note"}


def stop(msg):
    print("STOPPED: " + msg)
    sys.exit(1)


def val(v):
    """A cell as the page takes it: whole numbers as whole, dates as text, empty as None."""
    if v is None or (isinstance(v, str) and not v.strip()):
        return None
    if isinstance(v, bool):
        return v
    if isinstance(v, datetime.datetime):
        return v.date().isoformat() if v.time() == datetime.time(0, 0) else v.isoformat(sep=" ")
    if isinstance(v, datetime.date):
        return v.isoformat()
    if isinstance(v, float):
        return int(v) if v.is_integer() else round(v, 9)
    if isinstance(v, int):
        return v
    return str(v).strip()


def status_table(ws):
    for row in ws.iter_rows():
        heads = {str(c.value).strip(): c.column for c in row if c.value is not None}
        if STATUS_HEAD in heads and "Status" in heads:
            out, r = {}, row[0].row + 1
            while ws.cell(r, heads[STATUS_HEAD]).value:
                name = str(ws.cell(r, heads[STATUS_HEAD]).value).strip()
                out[name] = {key: val(ws.cell(r, heads[h]).value) for h, key in COLUMNS.items() if h in heads}
                r += 1
            return out, row[0].row
    stop("the first tab has no table with the headings 'Name of the range' and 'Status'")


def small_list(ws, title):
    """The lines of a list on the first tab (Decisions made, Still open)."""
    top = next((row[0].row for row in ws.iter_rows(min_col=1, max_col=1) if str(row[0].value or "").strip() == title), None)
    if top is None:
        return []
    head = next((r for r in range(top + 1, top + 6) if str(ws.cell(r, 1).value or "").strip() == "Topic"), None)
    if head is None:
        return []
    out, r = [], head + 1
    while any(ws.cell(r, c).value not in (None, "") for c in (1, 2, 3)):
        out.append([val(ws.cell(r, c).value) for c in (1, 2, 3)])
        r += 1
    return out


def main(argv):
    if len(argv) != 2:
        stop("use: workbook_tables.py [workbook.xlsx] [output folder]")
    path, out = argv
    wb = openpyxl.load_workbook(path, data_only=True)
    first = wb.worksheets[0]
    lines, head_row = status_table(first)
    basics = {}
    for r in range(1, head_row):
        k, v = first.cell(r, 1).value, first.cell(r, 2).value
        if k and v and str(k).strip() not in ("Colour", "Yellow", "Green", "Orange", "Status"):
            basics[str(k).strip()] = val(v)
    tables = {}
    for name, dn in wb.defined_names.items():
        if not name.startswith("T_") or name == "T_About":
            continue
        for sheet, ref in dn.destinations:
            c1, r1, c2, r2 = range_boundaries(ref.replace("$", ""))
            ws = wb[sheet]
            header = [val(ws.cell(r1, c).value) for c in range(c1, c2 + 1)]
            rows = [[val(ws.cell(r, c).value) for c in range(c1, c2 + 1)] for r in range(r1 + 1, r2 + 1)]
            line = dict(lines.get(name) or {})
            line["data_points"] = str(line.get("data_points") or "").split()
            line.setdefault("status", None)
            tables[name] = dict(line, tab=sheet, header=header, rows=rows)
    missing = [n for n in tables if n not in lines]
    if missing:
        stop("no line on the first tab for: " + ", ".join(sorted(missing)))
    about = []
    if "About" in wb.sheetnames:
        ws = wb["About"]
        head = next((row[0].row for row in ws.iter_rows(min_col=1, max_col=1) if str(row[0].value or "").strip() == "Topic"), None)
        r = (head or 0) + 1
        while head and ws.cell(r, 1).value:
            about.append([val(ws.cell(r, c).value) for c in (1, 2, 3)])
            r += 1
    data = {"workbook": os.path.basename(path), "read_on": datetime.date.today().isoformat(), "basics": basics,
            "tables": tables, "decisions": small_list(first, "Decisions made"), "open": small_list(first, "Still open"), "about": about}
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "tables.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    order = sorted(tables, key=lambda n: list(lines).index(n))
    count = {}
    for n in order:
        t = tables[n]
        cells = [c for row in t["rows"] for c in row]
        empty = sum(1 for c in cells if c is None)
        count[t["status"]] = count.get(t["status"], 0) + 1
        print(f"{n:24} {str(t['status']):14} {' '.join(t['data_points']) or '-':10} rows {len(t['rows']):3} · empty cells {empty:4} of {len(cells)}")
    print("tables " + str(len(tables)) + " · " + " · ".join(f"{k} {v}" for k, v in count.items()))
    waiting = [n for n in order if tables[n]["status"] not in ("Checked", "Not available")]
    if waiting:
        print("not set to Checked by a person: " + ", ".join(waiting))
    print("still open on the first tab: " + str(len(data["open"])) + " lines")


if __name__ == "__main__":
    main(sys.argv[1:])
