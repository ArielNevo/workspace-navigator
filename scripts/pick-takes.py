"""Pick the best narration take per line from screen_takes.py output, with a word-level check.
Usage: python3 scripts/pick-takes.py <screen.txt> <lines.tsv> <takes_dir> <out_dir>
Copies <id>.wav for the chosen take and prints every word the transcript did not match."""
import difflib
import os
import re
import shutil
import sys

screen, lines, takes, out = sys.argv[1:5]
NIQ = re.compile(r"[֑-ׇ]")
EN = {"google": "גוגל", "workspace": "וורקספייס", "gemini": "גמיני", "notebook": "נוטבוק", "office": "אופיס", "word": "וורד"}


def norm(s):
    s = NIQ.sub("", s).lower()
    for k, v in EN.items():
        s = s.replace(k, v)
    s = re.sub(r"[^א-ת ]", " ", s)
    s = s.replace("ג'מיני", "גמיני")
    # Full vs defective spelling is not a pronunciation difference: drop vav/yod except word-initially.
    return [w[0] + re.sub("[וי]", "", w[1:]) for w in s.split() if w]


script = dict(l.rstrip("\n").split("\t", 1) for l in open(lines, encoding="utf-8") if l.strip())
rows = {}
for l in open(screen, encoding="utf-8"):
    p = l.rstrip("\n").split("\t")
    if len(p) < 5:
        continue
    name, dur, sim, wps, text = p[0], float(p[1].rstrip("s")), float(p[2].split("=")[1]), float(p[3].split("=")[1]), p[4]
    cid = name.split("-")[0]
    ref, hyp = norm(script[cid]), norm(text)
    sm = difflib.SequenceMatcher(None, ref, hyp)
    bad = [(" ".join(ref[a:b]), " ".join(hyp[c:d])) for t, a, b, c, d in sm.get_opcodes() if t != "equal"]
    rows.setdefault(cid, []).append((len(bad), -sim, abs(wps - 2.1), name, dur, bad))

os.makedirs(out, exist_ok=True)
for cid in script:
    if cid not in rows:
        print(f"{cid}\tNO TAKES")
        continue
    best = sorted(rows[cid])[0]
    nbad, nsim, _, name, dur, bad = best
    shutil.copy(os.path.join(takes, name + ".wav"), os.path.join(out, cid + ".wav"))
    flag = "OK " if nbad == 0 else "CHK"
    print(f"{flag}\t{cid}\t{name}\t{dur:.2f}s\tsim={-nsim:.2f}\t" + "; ".join(f"[{r}]→[{h}]" for r, h in bad))
