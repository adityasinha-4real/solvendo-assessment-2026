"""Turn a saved UNTC status page into plain text lines (stdlib only)."""
import html, re, sys
from html.parser import HTMLParser

class T(HTMLParser):
    def __init__(s): super().__init__(); s.out = []; s.skip = 0
    def handle_starttag(s, t, a):
        if t in ("script", "style"): s.skip += 1
        if t in ("tr", "br", "p", "div", "li", "h1", "h2", "h3"): s.out.append("\n")
        if t == "td": s.out.append(" | ")
    def handle_endtag(s, t):
        if t in ("script", "style"): s.skip -= 1
    def handle_data(s, d):
        if not s.skip: s.out.append(d)

def text(path):
    p = T(); p.feed(open(path, encoding="utf-8", errors="replace").read())
    lines = [re.sub(r"[ \t\xa0]+", " ", l).strip(" |") for l in "".join(p.out).split("\n")]
    return [l for l in lines if l]

if __name__ == "__main__":
    for l in text(sys.argv[1]): print(l)
