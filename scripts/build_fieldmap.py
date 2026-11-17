"""Resolve scripts/placements.json against the official form PDF and write lib/pdf/fieldmap.json.

Usage:  python -I scripts/build_fieldmap.py <form.pdf> <placements.json> <out.json> [debug_out_dir]

Anchors are located with PyMuPDF text search; checkboxes are matched to the nearest box glyph
(U+2751 / Wingdings) to the LEFT of their label on the same line. Box grids (tax ID, IBAN) are
detected from the vector drawing of the cells. With a debug dir, PNGs with markers are rendered.
"""
import json
import sys

import pymupdf

BOX = {0x2751, 0xF0A8, 0xF06F}


def box_glyphs(page):
    out = []
    for b in page.get_text("rawdict")["blocks"]:
        for l in b.get("lines", []):
            for s in l["spans"]:
                for ch in s["chars"]:
                    if ord(ch["c"]) in BOX:
                        out.append(pymupdf.Rect(ch["bbox"]))
    return out


def find_anchor(page, it):
    hits = page.search_for(it["a"])
    def ok(r):
        cy = (r.y0 + r.y1) / 2
        if "y0" in it and not (it["y0"] <= cy <= it["y1"]):
            return False
        if "x0" in it and not (it["x0"] <= r.x0 <= it["x1"]):
            return False
        return True
    hits = sorted([h for h in hits if ok(h)], key=lambda r: (round(r.y0), r.x0))
    n = it.get("nth", 0)
    if len(hits) <= n:
        return None
    return hits[n]


def thin_vertical_xs(page, y0, y1, x0, x1):
    xs = []
    for dr in page.get_drawings():
        for item in dr["items"]:
            if item[0] == "re":
                r = item[1]
                if r.width < 1.2 and r.height > 8 and r.y0 < y1 and r.y1 > y0 and x0 <= r.x0 <= x1:
                    xs.append((r.x0 + r.x1) / 2)
            elif item[0] == "l":
                a, b = item[1], item[2]
                if abs(a.x - b.x) < 0.5 and min(a.y, b.y) < y1 and max(a.y, b.y) > y0 and x0 <= a.x <= x1:
                    xs.append(a.x)
    xs.sort()
    merged = []
    for x in xs:
        if not merged or x - merged[-1] > 1.5:
            merged.append(x)
    return merged


def grid_rows(page):
    rows = {}
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            t = "".join(s["text"] for s in l["spans"]).strip()
            x0, y0, x1, y1 = l["bbox"]
            if t.isdigit() and 1 <= int(t) <= 32 and 55 <= x0 <= 80:
                rows[int(t)] = round((y0 + y1) / 2, 1)
    return rows


def main():
    pdf, spec_path, out_path = sys.argv[1:4]
    debug = sys.argv[4] if len(sys.argv) > 4 else None
    doc = pymupdf.open(pdf)
    spec = json.load(open(spec_path, encoding="utf-8"))
    out, errors = [], []
    glyph_cache = {}
    for it in spec["items"]:
        page = doc[it["p"] - 1]
        k = it["k"]
        res = {"p": it["p"], "k": k, "v": it["v"]}
        if k == "text":
            size = it.get("size", 9)
            if "a" in it:
                r = find_anchor(page, it)
                if r is None:
                    errors.append(f"anchor not found: p{it['p']} {it['a']!r} ({it['v']})")
                    continue
                mode = it.get("mode", "right")
                if mode == "right":
                    x, y = r.x1 + it.get("dx", 3), r.y1 - 2.2 + it.get("dy", 0)
                elif mode == "x0":
                    x, y = r.x0 + it.get("dx", 0), r.y1 - 2.2 + it.get("dy", 0)
                else:  # below
                    x, y = r.x0 + it.get("dx", 0), r.y1 + 9 + it.get("dy", 0)
            else:
                x, y = it["x"], it["y"]
            res.update(x=round(x, 1), y=round(y, 1), size=size)
        elif k == "check":
            r = find_anchor(page, it)
            if r is None:
                errors.append(f"anchor not found: p{it['p']} {it['a']!r} ({it['v']})")
                continue
            if it["p"] not in glyph_cache:
                glyph_cache[it["p"]] = box_glyphs(page)
            cy = (r.y0 + r.y1) / 2
            cands = [g for g in glyph_cache[it["p"]] if abs((g.y0 + g.y1) / 2 - cy) < 6 and g.x1 <= r.x0 + 2]
            if not cands:
                errors.append(f"no box left of p{it['p']} {it['a']!r} ({it['v']})")
                continue
            g = min(cands, key=lambda g: r.x0 - g.x1)
            if r.x0 - g.x1 > 40:
                errors.append(f"box far from label p{it['p']} {it['a']!r} ({r.x0 - g.x1:.0f}pt)")
            res.update(cx=round((g.x0 + g.x1) / 2, 1), cy=round((g.y0 + g.y1) / 2, 1), w=round(g.width, 1))
        elif k == "cells":
            if "cells" in it:
                centers = [(a + b) / 2 for a, b in it["cells"]]
            else:
                a = it["auto"]
                xs = thin_vertical_xs(page, a["y0"], a["y1"], a["x0"], a["x1"])
                centers = [(xs[i] + xs[i + 1]) / 2 for i in range(len(xs) - 1) if 8 < xs[i + 1] - xs[i] < 30]
                # drop black separator cells (filled dark rectangles)
                dark = []
                for dr in page.get_drawings():
                    fill = dr.get("fill")
                    if fill and sum(fill) < 0.3:
                        r = dr["rect"]
                        if r.y0 < a["y1"] and r.y1 > a["y0"] and r.width > 5:
                            dark.append(r)
                centers = [c for c in centers if not any(r.x0 - 0.5 <= c <= r.x1 + 0.5 for r in dark)]
            res.update(y=it["y"], centers=[round(c, 1) for c in centers])
        elif k == "grid":
            res.update(rows=grid_rows(page), cols={c: round((v[0] + v[1]) / 2, 1) for c, v in it["cols"].items()})
        elif k == "strike":
            res.update(x0=it["x0"], x1=it["x1"], y=it["y"])
        out.append(res)

    json.dump({"source": "rag/forms/antrag-elterngeld-hessen-2025.pdf", "pageHeight": 842, "items": out}, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"resolved {len(out)} / {len(spec['items'])} items")
    for e in errors:
        print("  !", e)

    if debug:
        red = (1, 0, 0)
        for r in out:
            page = doc[r["p"] - 1]
            if r["k"] == "text":
                page.insert_text((r["x"], r["y"]), r["v"], fontsize=6, color=red)
            elif r["k"] == "check":
                page.draw_circle((r["cx"], r["cy"]), 3.5, color=red)
            elif r["k"] == "cells":
                for c in r["centers"]:
                    page.draw_circle((c, r["y"] - 3), 2, color=red)
            elif r["k"] == "grid":
                for n, cy in r["rows"].items():
                    for c in r["cols"].values():
                        page.draw_circle((c, cy), 1.5, color=red)
        pages = sorted({r["p"] for r in out})
        for p in pages:
            doc[p - 1].get_pixmap(dpi=110).save(f"{debug}/dbg_p{p}.png")
        print("debug images:", debug)


if __name__ == "__main__":
    main()
