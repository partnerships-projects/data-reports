#!/usr/bin/env python3
"""Makes a report's empty workbook (.xlsx) from its plan (plan.md) and its workbook layout (workbook.md).

The tabs follow the final sports league workbook: Fill status, Summary, one tab per section, About.
One table per data point, every cell to fill in yellow. "Fill status" lists every table with its status.
Definitions, sources and the About tab are copied from the plan.
Usage: python3 layout_to_workbook.py <plan.md> <workbook.md> <out.xlsx> [preview.html] ["note for the preview"]
With preview.html it also writes a read-only web page of the workbook, for showing it as a link.
Prints the counts and what is missing. Exits 1 when the layout names a section, data point or list that doesn't exist.
"""
import html
import os
import re
import sys
from itertools import product

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.worksheet.datavalidation import DataValidation

LIST_ROWS = 20  # free lines under "Decisions made" and under "Still open" on the first tab. A test fill on 2026-12-15 needed 7 and 11

YELLOW, GREEN, ORANGE, HEAD, PALE = "FFF2CC", "D9EAD3", "FCE5CD", "E8EEF7", "F4F5F9"
STATUSES = ["Empty", "Filled", "Checked", "Not available"]
LEGEND = [("Yellow", YELLOW, "Placeholder: to fill, or a number that is not checked yet"),
          ("Green", GREEN, "Real numbers, checked"),
          ("Orange", ORANGE, "A definition or method note the reader must see, or a figure counted differently from the plan")]
KEY = "Yellow: to fill. Green: real numbers, checked. Orange: a definition or method note the reader must see. See the Fill status tab."
RESERVED = ("fill status", "about")
WIDE = re.compile(r"finding|caption|comment|note|why|hashtag|account|link|what it holds", re.I)   # columns that hold sentences


def die(msg):
    print("Stopped: " + msg, file=sys.stderr)
    sys.exit(1)


def plain(s):
    return re.sub(r"[*`]", "", s or "").strip()


def source_kind(text):
    """Where a number comes from, in a word or two. Table names stay in the plan: the workbook may be shared."""
    t, out = text.lower(), []
    if t.startswith("calculated"):
        m = re.match(r"calculated\s+from\s+((?:D\d+)(?:\s*(?:,|and)\s*D\d+)*)", text, flags=re.I)
        ids = re.findall(r"D\d+", m.group(1)) if m else []
        return "Calculated" + (" from " + ", ".join(dict.fromkeys(ids)) if ids else "")
    if "clickhouse" in t:
        out.append("ClickHouse")
    if "data team" in t:
        out.append("Data team")
    if "client" in t:
        out.append("Client")
    return ", ".join(out) or re.sub(r"`[^`]*`", "", text).strip(" ;,")


def cells(line):
    parts = re.split(r"(?<!\\)\|", line.strip())
    return [c.strip().replace("\\|", "|") for c in parts[1:-1]]


def read_blocks(text):
    """The file as a list of ('h', depth, text), ('p', text) and ('t', head, rows)."""
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)   # notes for the writer never reach the workbook
    out, lines, i = [], text.splitlines(), 0
    while i < len(lines):
        ln = lines[i].rstrip()
        m = re.match(r"^(#{1,4})\s+(.*)$", ln)
        if m:
            out.append(("h", len(m.group(1)), m.group(2).strip())); i += 1
        elif ln.lstrip().startswith("|") and i + 1 < len(lines) and re.match(r"^\s*\|[\s:|-]+\|\s*$", lines[i + 1]):
            head, rows, i = cells(ln), [], i + 2
            while i < len(lines) and lines[i].lstrip().startswith("|"):
                rows.append(cells(lines[i])); i += 1
            out.append(("t", head, rows))
        elif ln.strip() and not ln.lstrip().startswith("<!--"):
            out.append(("p", ln.strip())); i += 1
        else:
            i += 1
    return out


def read_plan(path):
    blocks = read_blocks(open(path, encoding="utf-8").read())
    tables = [b for b in blocks if b[0] == "t"]

    def find(*cols):
        for _, head, rows in tables:
            if all(plain(head[i]).lower().startswith(c) for i, c in enumerate(cols) if i < len(head)) and len(head) >= len(cols):
                return rows
        return []
    title = next((b[2] for b in blocks if b[0] == "h" and b[1] == 1), "Report")
    title = re.sub(r"^[^:]{3,30}:\s*", "", plain(title))
    basics = {plain(r[0]).lower(): plain(r[1]) for r in find("item", "detail") if len(r) > 1}
    sections = {plain(r[0]): {"name": plain(r[1]), "question": plain(r[3]) if len(r) > 3 else ""}
                for r in find("#", "section", "answers") if re.match(r"^S\d+$", plain(r[0]))}
    points = {plain(r[0]): {"sec": plain(r[1]), "name": plain(r[2]), "def": plain(r[3]), "source": source_kind(r[4]) if len(r) > 4 else ""}
              for r in find("id", "section", "data point") if re.match(r"^D\d+$", plain(r[0]))}
    terms = [(plain(r[0]), plain(r[1])) for r in find("term", "rule") if len(r) > 1 and plain(r[0])]
    if not sections:
        die("no sections table found in the plan.")
    return title[:1].upper() + title[1:], basics, sections, points, terms


def read_layout(path, sections, points):
    blocks = read_blocks(open(path, encoding="utf-8").read())
    lists, tabs, tab, table, in_lists = {}, [], None, None, False
    for b in blocks:
        if b[0] == "h" and b[1] == 2:
            in_lists, table = plain(b[2]).lower() == "lists", None
            if in_lists:
                tab = None
                continue
            m = re.match(r"^(S\d+)\s*[·:\-]\s*(.+)$", plain(b[2]))
            if not m:
                die(f'a tab heading must read "## S2 · Short name". Found: "{b[2]}"')
            if m.group(1) not in sections:
                die(f"the layout names {m.group(1)}, which is not a section of the plan.")
            tab = {"sid": m.group(1), "name": m.group(2).strip(), "tables": []}
            tabs.append(tab)
        elif in_lists and b[0] == "t":
            for r in b[2]:
                if len(r) > 1 and r[0]:
                    lists[plain(r[0]).lower()] = [x.strip() for x in r[1].split(";") if x.strip()]
        elif b[0] == "h" and b[1] == 3:
            if tab is None:
                die(f'the table "{b[2]}" comes before any tab heading.')
            head = plain(b[2])
            m = re.match(r"^((?:D\d+[\s,]*)+)[·:\-]\s*(.+)$", head)
            ids = re.findall(r"D\d+", m.group(1)) if m else []
            for d in ids:
                if d not in points:
                    die(f"the layout names {d}, which is not a data point of the plan.")
            table = {"ids": ids, "name": (m.group(2) if m else head).strip(), "notes": [], "rows_rule": None, "head": None, "rows": []}
            tab["tables"].append(table)
        elif b[0] == "p" and table is not None:
            m = re.match(r"^Rows:\s*(.+)$", b[1])
            if m:
                table["rows_rule"] = m.group(1).strip()
            else:
                table["notes"].append(plain(b[1]))
        elif b[0] == "t" and table is not None and table["head"] is None:
            table["head"], table["rows"] = [plain(c) for c in b[1]], [[plain(c) for c in r] for r in b[2]]
    for t in tabs:
        for tb in t["tables"]:
            if not tb["head"]:
                die(f'the table "{tb["name"]}" has no header row.')
            rule = tb["rows_rule"]
            if rule:
                parts = [x.strip().lower() for x in re.split(r"\s+[×x*]\s+", rule)]
                for n in parts:
                    if not n.isdigit() and n not in lists:
                        die(f'the table "{tb["name"]}" uses the list "{n}", which is not under "## Lists".')
                made = [list(c) for c in product(*[[str(i + 1) for i in range(int(n))] if n.isdigit() else lists[n] for n in parts])]
                if len(parts) == 1 and parts[0].isdigit() and tb["head"][0].strip() != "#":
                    made = [[""] for _ in made]   # empty rows: numbers only go under a "#" column
                tb["rows"] = made + tb["rows"]
            width = len(tb["head"])
            tb["rows"] = [(r + [""] * width)[:width] for r in tb["rows"]]
    return lists, tabs


def build(plan_path, layout_path, out_path):
    title, basics, sections, points, terms = read_plan(plan_path)
    lists, tabs = read_layout(layout_path, sections, points)
    names = [t["name"] for t in tabs]
    for n in names:
        if len(n) > 31 or re.search(r"[\[\]:*?/\\]", n):
            die(f'the tab name "{n}" is over 31 characters or has one of [ ] : * ? / \\.')
        if n.lower() in RESERVED:
            die(f'"{n}" is a tab the script makes itself. Give the section another short name.')
    if len({n.lower() for n in names}) != len(names):
        die("two tabs have the same name.")

    wb = Workbook()
    st = wb.active
    st.title = "Fill status"
    bold, big, grey = Font(bold=True), Font(bold=True, size=14), Font(color="5B6777")
    thin = Side(style="thin", color="DDE3EA")
    box = Border(left=thin, right=thin, top=thin, bottom=thin)
    fill = lambda c: PatternFill("solid", start_color=c, end_color=c)
    index, used, to_fill, to_name = [], set(), 0, 0

    for t, tabname in zip(tabs, names):
        ws = wb.create_sheet(tabname)
        ws.sheet_view.showGridLines = False
        sec = sections[t["sid"]]
        ws["A1"], ws["A1"].font = sec["name"], big
        ws["A2"], ws["A2"].font = sec["question"], grey
        ws["A3"], ws["A3"].font = KEY, grey
        row, widest = 5, {}
        for n, tb in enumerate(t["tables"], 1):
            label = (" ".join(tb["ids"]) + " · " if tb["ids"] else "") + tb["name"]
            ws.cell(row, 1, label).font = Font(bold=True, size=12)
            row += 1
            for d in tb["ids"]:
                ws.cell(row, 1, f'{d} {points[d]["name"]}: {points[d]["def"]}').font = grey
                row += 1
            for note in tb["notes"]:
                ws.cell(row, 1, note).font = Font(italic=True)
                for j in range(1, len(tb["head"]) + 1):
                    ws.cell(row, j).fill = fill(ORANGE)
                row += 1
            top = row
            for j, h in enumerate(tb["head"], 1):
                c = ws.cell(row, j, h)
                c.font, c.fill, c.border = bold, fill(HEAD), box
                c.alignment = Alignment(wrap_text=True, vertical="bottom")
                widest[j] = max(widest.get(j, 0), min(len(h), 22), 42 if WIDE.search(h) else 0)
            row += 1
            for r in tb["rows"]:
                for j, v in enumerate(r, 1):
                    c = ws.cell(row, j, v if v else None)
                    c.border = box
                    if v:
                        widest[j] = max(widest.get(j, 0), min(len(v), 40))
                    if not v:
                        c.fill = fill(YELLOW)
                        to_fill += 1
                    elif re.match(r"^\[.*\]$", v):   # a label that is not known yet, such as [brand 1]
                        c.fill = fill(YELLOW)
                        to_name += 1
                row += 1
            last = max(row - 1, top)
            key = "T_" + ("_".join(tb["ids"]) if tb["ids"] else t["sid"] + "_" + re.sub(r"[^A-Za-z0-9]+", "_", tb["name"]).strip("_"))
            base, k = key, 2
            while key in used:
                key, k = f"{base}_{k}", k + 1
            used.add(key)
            ref = f"'{tabname}'!$A${top}:${get_column_letter(len(tb['head']))}${last}"
            wb.defined_names[key] = DefinedName(key, attr_text=ref)
            src = "; ".join(dict.fromkeys(points[d]["source"] for d in tb["ids"] if points[d]["source"]))
            if not tb["ids"]:
                src = "From checked tables"
            index.append((" ".join(tb["ids"]), tabname, tb["name"], key, src, len(tb["rows"])))
            row += 1
        t["ws"], t["next"] = ws, row
        ws.column_dimensions["A"].width = max(26, min(widest.get(1, 0) + 4, 44))
        for j in range(2, max(widest) + 1 if widest else 2):
            ws.column_dimensions[get_column_letter(j)].width = max(14, widest.get(j, 0) + 3)

    def small_table(ws, row, heads, rows, widths=None):
        for j, h in enumerate(heads, 1):
            c = ws.cell(row, j, h)
            c.font, c.fill, c.border = bold, fill(HEAD), box
        for rr in rows:
            row += 1
            for j, v in enumerate(rr, 1):
                c = ws.cell(row, j, v)
                c.border, c.alignment = box, Alignment(wrap_text=True, vertical="top")
        return row

    # About: how each thing is counted, copied from the plan's definitions
    ab = wb.create_sheet("About")
    ab.sheet_view.showGridLines = False
    ab["A1"], ab["A1"].font = "About this report", big
    ab["A2"], ab["A2"].font = "How each thing is counted, copied from the plan. A definition changes in the plan first, then here.", grey
    ab["A3"], ab["A3"].font = KEY, grey
    last = small_table(ab, 5, ["Topic", "How it is counted", "Differs from the plan"], [[a, b, None] for a, b in terms])
    wb.defined_names["T_About"] = DefinedName("T_About", attr_text=f"'About'!$A$5:$C${last}")
    for col, w in zip("ABC", (30, 100, 50)):
        ab.column_dimensions[col].width = w

    # Summary: the list of tabs goes under its tables
    for t in tabs:
        if t["name"].lower() == "summary":
            ws, row = t["ws"], t["next"]
            ws.cell(row, 1, "In this workbook").font = Font(bold=True, size=12)
            holds = [[x["name"], ", ".join(tb["name"] for tb in x["tables"])] for x in tabs if x is not t]
            small_table(ws, row + 1, ["Tab", "What it holds"], holds + [["About", "How each thing is counted"]])
            ws.column_dimensions["B"].width = max(ws.column_dimensions["B"].width or 0, 44)

    # Fill status: what the colours mean, how each table was filled, decisions made, still open
    st.sheet_view.showGridLines = False
    st["A1"], st["A1"].font = "Fill status", big
    st["A2"], st["A2"].font = f"{title}. What each colour means and how each table was filled. The plan says how each thing is defined; this workbook holds the numbers; the page is filled only from here.", grey
    r = 4
    for k in ("client", "window", "platforms", "markets"):
        if basics.get(k):
            st.cell(r, 1, k.capitalize()).font = bold
            st.cell(r, 2, basics[k])
            r += 1
    r += 1
    st.cell(r, 1, "Colour").font = bold
    st.cell(r, 2, "Meaning").font = bold
    for name, colour, meaning in LEGEND:
        r += 1
        st.cell(r, 1, name).fill = fill(colour)
        st.cell(r, 2, meaning)
    r += 2
    st.cell(r, 1, "Status").font = bold
    st.cell(r, 2, "Empty: nothing yet. Filled: numbers are in. Checked: a person checked them. Not available: a person said so, with the reason in the note.")
    r += 2
    heads = ["Data points", "Tab", "Table", "Name of the range", "Source", "Status", "Base", "Filled on", "By", "Note"]
    for j, h in enumerate(heads, 1):
        c = st.cell(r, j, h)
        c.font, c.fill, c.border = bold, fill(HEAD), box
    first = r + 1
    for ids, tabname, name, key, src, _ in index:
        r += 1
        for j, v in enumerate([ids, tabname, name, key, src, "Empty", None, None, None, None], 1):
            c = st.cell(r, j, v)
            c.border = box
            if j >= 6:
                c.fill = fill(YELLOW)
    if index:
        dv = DataValidation(type="list", formula1='"' + ",".join(STATUSES) + '"', allow_blank=False)
        st.add_data_validation(dv)
        dv.add(f"F{first}:F{r}")
    r += 2
    st.cell(r, 1, "Decisions made").font = Font(bold=True, size=12)
    st.cell(r + 1, 1, "Made while filling, each with its date. A decision that changes a definition goes into the plan first.").font = grey
    r = small_table(st, r + 2, ["Topic", "Date", "Decision"], [[None, None, None]] * LIST_ROWS) + 2
    st.cell(r, 1, "Still open").font = Font(bold=True, size=12)
    st.cell(r + 1, 1, "Gaps and caveats found while filling. They end up in the methodology.").font = grey
    small_table(st, r + 2, ["Topic", "Date", "What is open"], [[None, None, None]] * LIST_ROWS)
    for col, w in zip("ABCDEFGHIJ", (14, 30, 40, 22, 44, 14, 16, 12, 12, 50)):
        st.column_dimensions[col].width = w
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    wb.save(out_path)

    have = {d for i in index for d in i[0].split()}
    missing = [d for d in points if d not in have]
    no_tab = [s for s in sections if s not in {t["sid"] for t in tabs}]
    print(f"tabs {len(tabs) + 2} (Fill status, {len(tabs)} from the layout, About) · tables {len(index)} · cells to fill {to_fill} · labels not known yet {to_name}")
    print(f"definitions copied to the About tab: {len(terms)}" + ("" if any(t["name"].lower() == "summary" for t in tabs) else " · no tab is called Summary"))
    print(f"data points in the plan {len(points)} · with a table {len(points) - len(missing)} · without one: {', '.join(missing) or 'none'}")
    print(f"tables with no data point: {', '.join(i[2] for i in index if not i[0]) or 'none'}")
    print(f"sections with no tab: {', '.join(s + ' ' + sections[s]['name'] for s in no_tab) or 'none'}")
    shown = " ".join([d["def"] for d in points.values()] + [b for _, b in terms])
    names_seen = sorted(set(re.findall(r"\b[a-z][a-z0-9]*\.[a-z][a-z0-9]*_[a-z0-9_]+\b", shown)))
    if names_seen:
        print("to check: these look like table names and are shown in the workbook: " + ", ".join(names_seen))
    print("wrote " + out_path)


def preview(xlsx_path, out, note=""):
    """A read-only web page of the workbook just made: a button per tab, every cell with its colour. For showing it as a link."""
    wb = load_workbook(xlsx_path)
    tabs, panes = [], []
    for n, ws in enumerate(wb.worksheets):
        rows = []
        maxc = ws.max_column
        widths = [ws.column_dimensions[get_column_letter(j)].width or 12 for j in range(1, maxc + 1)]
        for r in ws.iter_rows(min_row=1, max_row=ws.max_row, max_col=maxc):
            tds = []
            for c in r:
                st = []
                col = c.fill.start_color.rgb if c.fill and c.fill.fill_type == "solid" else None
                if isinstance(col, str) and len(col) >= 6:
                    st.append("background:#" + col[-6:])
                if c.font and c.font.bold:
                    st.append("font-weight:600")
                if c.font and c.font.italic:
                    st.append("font-style:italic")
                if c.font and c.font.size and c.font.size >= 14:
                    st.append("font-size:17px")
                if c.font and c.font.color and isinstance(c.font.color.rgb, str) and c.font.color.rgb[-6:] not in ("000000",):
                    st.append("color:#" + c.font.color.rgb[-6:])
                boxed = bool(c.border and c.border.left and c.border.left.style)
                v = "" if c.value is None else html.escape(str(c.value))
                tds.append(f'<td class="{"b" if boxed else "f"}" style="{";".join(st)}">{v}</td>')
            rows.append("<tr>" + "".join(tds) + "</tr>")
        cols = "".join(f'<col style="width:{int(w * 7.2)}px">' for w in widths)
        tabs.append(f'<button type="button" data-i="{n}" aria-pressed="{"true" if n == 0 else "false"}">{html.escape(ws.title)}</button>')
        panes.append(f'<div class="pane" data-i="{n}"{"" if n == 0 else " hidden"}><table style="width:{int(sum(widths) * 7.2)}px"><colgroup>{cols}</colgroup>{"".join(rows)}</table></div>')
    page = f"""<!DOCTYPE html>
    <html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>{html.escape(wb.worksheets[0]["A1"].value or "Workbook")} (preview)</title>
    <meta name="claude:search" content="A read-only preview of an empty report workbook: one tab per section of the report, one table per data point, cells to fill in yellow, and a first tab that lists every table with its status.">
    <meta name="robots" content="noindex,nofollow">
    <style>
    *{{box-sizing:border-box}}body{{margin:0;font:13px/1.35 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#1f2733;background:#fff}}
    .banner{{background:#fff7e0;border-bottom:1px solid #ecd98a;padding:7px 14px;font-size:13px}}
    .tabs{{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:4px;padding:8px 10px;background:#f4f5f9;border-bottom:1px solid #dde3ea}}
    .tabs button{{border:1px solid #cfd6df;background:#fff;border-radius:6px;padding:5px 11px;font:inherit;cursor:pointer;color:#1f2733}}
    .tabs button[aria-pressed="true"]{{background:#0c1826;color:#fff;border-color:#0c1826}}
    .pane{{overflow:auto;padding:12px 10px 60px}}
    table{{border-collapse:collapse;table-layout:fixed}}
    td{{height:22px;padding:2px 6px;white-space:nowrap;overflow:visible;vertical-align:bottom}}
    td.b{{border:1px solid #dde3ea;overflow:hidden;text-overflow:ellipsis;white-space:normal;vertical-align:top}}
    </style></head><body>
    <div class="banner">Preview of the empty workbook, read-only.{(" " + html.escape(note)) if note else ""}</div>
    <div class="tabs" role="group" aria-label="Tabs of the workbook">{"".join(tabs)}</div>
    {"".join(panes)}
    <script>
    document.querySelectorAll('.tabs button').forEach(function (b) {{ b.addEventListener('click', function () {{
      document.querySelectorAll('.tabs button').forEach(function (x) {{ x.setAttribute('aria-pressed', String(x === b)); }});
      document.querySelectorAll('.pane').forEach(function (p) {{ p.hidden = p.dataset.i !== b.dataset.i; }});
      window.scrollTo(0, 0);
    }}); }});
    </script></body></html>"""
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    open(out, "w", encoding="utf-8").write(page)
    print("wrote " + out)


if __name__ == "__main__":
    if len(sys.argv) not in (4, 5, 6):
        print('Usage: python3 layout_to_workbook.py <plan.md> <workbook.md> <out.xlsx> [preview.html] ["note for the preview"]', file=sys.stderr)
        sys.exit(2)
    build(*sys.argv[1:4])
    if len(sys.argv) > 4:
        preview(sys.argv[3], sys.argv[4], sys.argv[5] if len(sys.argv) > 5 else "")
