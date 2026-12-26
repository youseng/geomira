@version 2
@writeup "## BMO 2019 P3\n\nLet $ABC$ be an acute scalene triangle. Let $X$ and $Y$ be two distinct interior points of the segment $BC$ such that $\\angle CAX=\\angle YAB$. Suppose that:\n\n1) $K$ and $S$ are the feet of perpendiculars from $B$ to the lines $AX$ and $AY$ respectively;\n2) $T$ and $L$ are the feet of perpendiculars from $C$ to the lines $AX$ and $AY$ respectively. Prove that $KL$ and $ST$ intersect on the line $BC$.\n"
@title "BMO 2019 P3"
# Four perpendiculars to isogonal lines

A = (-0.7, 4.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
X = on(segment(B, C), 16/25)
Y = intersect(segment(B, C), reflect(line(A, X), bisector(B, A, C)))
K = foot(B, A, X)
S = foot(B, A, Y)
T = foot(C, A, X)
L = foot(C, A, Y)
x = segment(A, T) [color=purple]
y = segment(A, S) [color=purple]
a = segment(B, K) [color=gray]
b = segment(B, S) [color=gray]
c = segment(C, T) [color=gray]
e = segment(C, L) [color=gray]
P = intersect(line(K, L), line(S, T)) [label=""]
p = line(K, L) [color=teal]
q = line(S, T) [color=teal]
r = line(B, C) [color=gray, dash=dashed]

claim P on BC
