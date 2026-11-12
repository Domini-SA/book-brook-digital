# Gera public/samples/finish-the-sentence-sample.pdf: a amostra-modelo de 6 páginas (introdução + abertura do
# capítulo 1). PDF mínimo em Helvetica, sem dependências. FICTÍCIO: trocar pelo PDF real do livro antes de publicar.
# Rodar da raiz do projeto: python scripts/make-sample.py
import os
import textwrap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "samples", "finish-the-sentence-sample.pdf")


def esc(s):
    s = s.replace("’", "'").replace("—", "-").replace("·", "-")
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def stream(lines):
    y, ops = 760, ["BT"]
    for size, text, font in lines:
        if text:
            ops.append(f"/{font} {size} Tf 1 0 0 1 64 {y:.0f} Tm ({esc(text)}) Tj")
        y -= max(size, 10) * 1.55
    ops.append("ET")
    return "\n".join(ops).encode("latin-1", "replace")


def wrap(t, size=12):
    return [(size, c, "F1") for c in textwrap.wrap(t, 56)]


B = (0, "", "F1")
pages = [
    [(10, "BOOK BLOOM DIGITAL", "F1"), B, B, (30, "Finish the Sentence", "F2"), B, (13, "Free sample - 6 pages", "F1"), B]
    + wrap("An ebook of 12 unfinished sentences and a 12-week workbook you write in."),
    [(10, "CONTENTS", "F1"), B]
    + [(12, f"{i}.  {s}  ____", "F1") for i, s in enumerate([
        "I'm done apologizing for", "I keep saying yes to", "The voice in my head sounds like",
        "My body has been telling me", "Money, to me, means", "I quietly stopped wanting",
        "I'm tired of carrying", "My ambition looks like", "I can ask for", "Rest, for me, is",
        "If no one were watching, I'd", "A year from now, I'll"], 1)],
    [(10, "INTRODUCTION", "F1"), B, (18, "Before you start, one thing you can keep.", "F2"), B]
    + wrap("This book will not fix you. Nothing here is broken. It will ask you twelve questions you have been "
           "answering for other people, and leave room for you to answer them for yourself. Bring a pen. Skip what "
           "does not fit. Come back when you want.") + [B, (10, "p. 3", "F1")],
    [(10, "INTRODUCTION", "F1"), B, (18, "How to use the workbook", "F2"), B]
    + wrap("Each week has one sentence, three short prompts and an empty page. Thirty minutes is enough. Write "
           "first, read later. Nobody grades this.") + [B, (10, "p. 4", "F1")],
    [(10, "CHAPTER 1", "F1"), B, (22, "I'm done apologizing for ____.", "F2"), B]
    + wrap("Count the times you said sorry this week when nothing was wrong. At the pharmacy. To your sister. To a "
           "chair you bumped into. The word is not the problem. The habit underneath it is.") + [B, (10, "p. 5", "F1")],
    [(10, "END OF SAMPLE", "F1"), B, (18, "The rest is yours to write.", "F2"), B]
    + wrap("The full ebook has 12 chapters (PDF + EPUB, about 140 pages) and the workbook has 12 weeks (printable "
           "PDF, 96 pages). US$27, one payment, 14-day refund.")
    + [B, (10, "Sample pages (placeholder). The final text replaces these pages before launch.", "F1"),
       (10, "bookbloomdigital.com - a self-reflection book, not therapy.", "F1")],
]

n = len(pages)
f1, f2 = 3 + 2 * n, 4 + 2 * n
objs = [b"<< /Type /Catalog /Pages 2 0 R >>",
        ("<< /Type /Pages /Kids [%s] /Count %d >>" % (" ".join(f"{3 + i} 0 R" for i in range(n)), n)).encode()]
for i in range(n):
    objs.append(f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 432 792] /Contents {3 + n + i} 0 R "
                f"/Resources << /Font << /F1 {f1} 0 R /F2 {f2} 0 R >> >> >>".encode())
for p in pages:
    s = stream(p)
    objs.append(b"<< /Length %d >>\nstream\n" % len(s) + s + b"\nendstream")
objs += [b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>", b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"]
pdf, offs = b"%PDF-1.4\n", []
for i, o in enumerate(objs, 1):
    offs.append(len(pdf))
    pdf += b"%d 0 obj\n" % i + o + b"\nendobj\n"
x = len(pdf)
pdf += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objs) + 1) + b"".join(b"%010d 00000 n \n" % o for o in offs)
pdf += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objs) + 1, x)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "wb").write(pdf)
print("sample:", OUT, len(pdf), "bytes")
