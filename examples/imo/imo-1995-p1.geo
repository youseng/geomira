@version 2
@writeup "## IMO 1995 P1\n\nLet $A$, $B$, $C$, $D$ be four distinct points on a line, in that order. The circles with diameters $AC$ and $BD$ intersect at $X$ and $Y$. The line $XY$ meets $BC$ at $Z$. Let $P$ be a point on the line $XY$ other than $Z$. The line $CP$ intersects the circle with diameter $AC$ at $C$ and $M$, and the line $BP$ intersects the circle with diameter $BD$ at $B$ and $N$. Prove that the lines $AM$, $DN$, $XY$ are concurrent.\n"
@title "IMO 1995 P1"
# Two overlapping diameters and a point on the common chord line

A = (-5, 0)
D = (5, 0)
ad = segment(A, D)
B = on(ad, 1/5)
C = on(segment(B, D), 11/16)
u = diameter_circle(A, C) [color=blue]
v = diameter_circle(B, D) [color=teal]
X = intersect(u, v, orient(+))
Y = intersect(u, v, other(X))
xy = line(X, Y)
Z = intersect(xy, segment(B, C))
P = on(xy, 3/2)
cp = line(C, P) [color=gray, dash=dashed]
bp = line(B, P) [color=gray, dash=dashed]
M = intersect(cp, u, other(C)) [label_angle=115, label_dist=14]
N = intersect(bp, v, other(B))
am = line(A, M) [color=purple]
dn = line(D, N) [color=purple]

claim concurrent(am, dn, xy)
