@version 2
@writeup "## IMO 2026 P4\n\nShan-Yu and Mulan both know a fixed angle $\\theta$ with $0^\\circ<\\theta<180^\\circ$. Shan-Yu starts by making a paper triangle $T$ of any shape and size he likes.\n\nThey repeat these steps.\n\n1. If any angle of $T$ equals $\\theta$, Mulan wins immediately.\n2. Otherwise Mulan picks a point $P$ on a side of $T$, excluding the vertices. She cuts straight from $P$ to the vertex opposite that side.\n3. Shan-Yu throws away either of the two resulting triangles. The other becomes $T$.\n\nDetermine all real values of $\\theta$ for which Mulan can force a win in finitely many steps against every possible play by Shan-Yu.\n"
@title "IMO 2026 P4"

# A possible opening cut, before either piece is discarded.
θ = param(1, 179, 47)
A = (-1, 5)
B = (-4, 0)
C = (4, 0)
T = polygon(A, B, C)
P = on(segment(B, C), 5/8)
cut = segment(A, P) [color=blue, dash=dashed, width=2]
