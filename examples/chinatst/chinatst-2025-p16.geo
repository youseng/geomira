@version 2
@writeup "## China TST 2025 P16\n\nIn a convex quadrilateral $ABCD$, $AB\\perp AD$ and $AD=DC$. Let $E$ be a point on the side $BC$, and $F$ a point on the extension of $DE$ such that $\\angle ABF=\\angle DEC>90^{\\circ}$. Let $O$ be the circumcenter of triangle $CDE$, and let $P$ be the point on the extension of $FO$ such that $FB=FP$. The line $BP$ meets $AC$ at $Q$. Prove that $\\angle AQB=\\angle DPF$.\n"
@title "China TST 2025 P16"
# Two equal obtuse angles in a convex quadrilateral
# Source: https://pythagoras.eisatopon.gr/p/cnt.2025.6.16
# Day 6, Problem 16.

# Keep ABCD convex, D–E–F and F–O–P in order and both named angles obtuse.

A = (-1.8, -4)
D = (-1.8, 1)
B = on(ray(A, rotate(D, A, -90)), 0.5)
C = on(circle(D, A), 63)
p = polygon(A, B, C, D)
m = mark_right(B, A, D)
u = mark_segment(A, D)
v = mark_segment(D, C)
E = on(segment(B, C), 0.68) [color=teal]
F = intersect(line(D, E), line(B, rotate(A, B, -angle(D, E, C)))) [color=teal]
df = segment(D, F) [color=teal]
bf = segment(B, F) [color=teal]
O = circumcenter(C, D, E)
ω = circle(O, C) [color=blue]
P = divide(F, O, ratio(F, B, F, O)) [color=purple]
fp = segment(F, P)
dp = segment(D, P) [color=purple]
ac = segment(A, C)
bp = segment(B, P)
Q = intersect(line(B, P), line(A, C)) [color=purple]

claim ∠AQB = ∠DPF
