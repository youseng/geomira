@version 2
@writeup "## Iran TST 2018 P4\n\nLet $ABC$ be a triangle with $\\widehat A\\ne 90^\\circ$. Points $E,F$ are the foot of altitudes from $B,C$ to $AC,AB$ respectively. The angle bisector of $\\widehat A$ intersects $EF,BC$ at $M,N$ respectively. Perpendicular lines to $EF$ at $M$ and to $BC$ at $N$ intersect each other at $P$. Prove that $P$ lies on the median of vertex $A$.\n"
@title "Iran TST 2018 P4 · Reflect and scale the base"
@layer mirror [visible=false]
@layer base [visible=false]
@layer normals [visible=false]
@layer median [visible=false]
@layer check [visible=false]
@view start [layers=main,-mirror,-base,-normals,-median,-check] [ask="What do the signed projections of AB and AC say about AE and AF? What changes when angle A is obtuse?"] [note="Set b = AB, c = AC and k = cos A. Measured from A on AC and AB respectively, the feet have signed distances bk and ck. If k < 0, they lie on the extensions through A. We use the full bisector line in that case."]
@view reflect [layers=main,mirror,-base,-normals,-median,-check] [ask="Reflect B and C across the bisector and then multiply both position vectors from A by k. Where do N and line BC go?"] [note="The reflected and scaled endpoints are E and F. Hence BC maps to EF. Since reflection fixes N, the same transformation sends N to M, with signed length AM = k·AN. The nonzero factor is why a right angle was excluded."]
@view axis [layers=main,-mirror,base,-normals,-median,-check] [ask="Take A as origin and the bisector as horizontal axis. Let u = cos(A/2), v = sin(A/2), N = (n,0). What are the two line directions?"] [note="Set B = b(u,−v), C = c(u,v). Write d = (c−b)u and e = (b+c)v. Then BC has direction (d,e), and EF has direction (d,−e). Also M = (kn,0)."]
@view perp [layers=main,-mirror,base,normals,-median,-check] [ask="For P = (x,y), add and subtract the two perpendicularity equations d(x−n)+ey = 0 and d(x−kn)−ey = 0."] [note="Addition gives x = (1+k)n/2 = u²n, since d ≠ 0. Indeed if b = c the two given perpendiculars coincide and no unique intersection P is specified. Subtraction gives y = d(1−k)n/(2e) = dv²n/e."]
@view ratio [layers=main,-mirror,-base,normals,median,-check] [ask="Compute y/x. Which vector built from the two vertices has the same slope?"] [note="The slope is (c−b)v/((b+c)u), exactly the slope of B+C = ((b+c)u,(c−b)v). This is the direction of the median through A."]
@view finish [layers=main,-mirror,-base,-normals,median,check] [ask="Can you give the exact position of P on the median segment, including the obtuse case?"] [note="The bisector theorem gives n = 2bcu/(b+c). If T is the midpoint of BC, then AP/AT = 4bc u²/(b+c)², strictly between 0 and 1. The signed location of M cancels out in this last expression."]
# Two perpendiculars through an angle bisector
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 2, problem 4.

# 2018 Team Selection Test, p. 13.

B = (-4, 0)
C = (4, 0)
A = (-3, 5)
abc = polygon(A, B, C)

E = foot(B, line(A, C))
F = foot(C, line(A, B))
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
ef = segment(E, F) [color=blue]
N = intersect(bisector(B, A, C), segment(B, C))
an = segment(A, N) [color=teal]
M = intersect(line(E, F), line(A, N)) [label_angle=160, label_dist=10]
P = intersect(perpendicular(M, line(E, F)), perpendicular(N, line(B, C)))
mp = segment(M, P) [color=blue]
np = segment(N, P) [color=blue]
T = midpoint(B, C) [label="T", layers=median]
at = segment(A, T) [color=purple, layers=median]

B' = reflect(B, an) [color=orange, layers=mirror]
C' = reflect(C, an) [color=orange, layers=mirror]
bc1 = segment(B', C') [color=orange, layers=mirror]
ab1 = segment(A, B') [color=gray, dash=dashed, layers=mirror]
ac1 = segment(A, C') [color=gray, dash=dashed, layers=mirror]

bis = line(A, N) [color=orange, dash=dashed, layers=base]
ef1 = line(E, F) [color=blue, layers=base]
bc = line(B, C) [color=teal, layers=base]

r1 = mark_right(P, M, E) [color=blue, layers=normals]
r2 = mark_right(P, N, C) [color=teal, layers=normals]

tp = segment(T, P) [color=orange, width=2, layers=check]
