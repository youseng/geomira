@version 2
@writeup "## IGO 2021 Intermediate P4\n\nLet $ABC$ be a scalene acute-angled triangle with its incenter $I$ and circumcircle $\\Gamma$. Line $AI$ intersects $\\Gamma$ for the second time at $M$. Let $N$ be the midpoint of $BC$ and $T$ be the point on $\\Gamma$ such that $IN \\perp MT$. Finally, let $P$ and $Q$ be the intersection points of $TB$ and $TC$, respectively, with the line perpendicular to $AI$ at $I$. Show that $PB = CQ$.\n"
@title "IGO 2021 Intermediate P4"
# A chord perpendicular to the line through the incenter and a midpoint

B = (-4, 0)
C = (4, 0)
A = (-1.5, 5.3)
abc = polygon(A, B, C)
I = incenter(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
M = intersect(line(A, I), Γ, other(A))
am = segment(A, M) [color=gray]
N = midpoint(B, C)
T = intersect(Γ, perp(M, line(I, N)), other(M))
mt = segment(M, T) [color=blue]
i = segment(I, N) [color=blue]
p = perp(I, am) [hidden]
P = intersect(line(T, B), p)
Q = intersect(line(T, C), p)
pt = segment(P, T) [color=teal]
qt = segment(Q, T) [color=teal]
pq = segment(P, Q) [color=purple]
j = mark_right(M, I, Q)

claim PB = CQ
