@version 2
@writeup "## Iran TST 2016 P17\n\nLet $ABC$ be a triangle with altitudes $AD$, $BF$ and $CE$. Let $P$ and $Q$ be two points on line $EF$ such that $EP=DF$ ($E$ is between $P$ and $F$) and $QF=DE$ ($F$ is between $E$ and $Q$). Assuming that the perpendicular bisector of $DQ$ intersects $AB$ at $X$ and the perpendicular bisector of $DP$ intersects $AC$ at $Y$, prove that the midpoint of $BC$ lies on line $XY$.\n"
@title "Iran TST 2016 P17 · Check which altitude foot lies inside its side"
@layer given [visible=true]
@layer goal [visible=false]
@layer circles [visible=false]
@layer sides [visible=false]
@layer counter [visible=false]
@view read [layers=main,given,-goal,-circles,-sides,-counter] [ask="First suppose D lies between B and C. Set B=(−1,0), C=(1,0), A=(a,h), h>0. Which circle through E,F is centred at M?"] [note="By right angles E,F lie on the unit circle of diameter BC. Write 2oh=a²+h²−1 and b=h−o. The orthocentre is (a,h−2o), so E,F also lie on the circle with centre R=(a,b) and radius |o|, having the segment from A to the orthocentre as diameter."]
@view chord [layers=main,given,-goal,circles,-sides,-counter] [ask="Let r²=1+o²=|R|². Subtract the circle equations. How does R·E=R·F=1 identify E,F?"] [note="The chord midpoint is R/r². The endpoints are E=(R−o(b,−a))/r² and F=(R+o(b,−a))/r². The signs follow by substituting E into h(x+1)=(1+a)y for AB. The case o=0 makes E=F, so the construction requires o≠0."]
@view lengths [layers=main,given,-goal,circles,sides,-counter] [ask="Set ε=sign o, u=(F−E)/EF=ε(b,−a)/r, t=EF. How do d=DE and f=DF simplify?"] [note="With D=(a,0), squaring the chord formulas gives d=(b+ao)/r and f=(b−ao)/r. Both numerators are positive as b>0 and (b+ao)(b−ao)=(1−a²)r²>0. In particular d u·(A−B)=ε(1−a²)."]
@view projection [layers=main,given,-goal,-circles,sides,-counter] [ask="Because CE⊥AB, (D−E)·(A−B)=a²−1. How does this simplify XD²−XQ² for X on AB?"] [note="As X−E is parallel to A−B, (X−E)·(D−E)=−εd(X−E)·u. Now Q=E+(t+d)u. Subtract the two squares to get 0=−t(t+2d)+2(t+d+εd)(X−E)·u. Also E·u=−t/2 and F·u=t/2 by symmetry about the chord midpoint."]
@view acute [layers=main,given,goal,circles,-sides,-counter] [ask="For ε=1 we get X·u=0. What does the same reasoning give at Y? Which line is XY in this acute example?"] [note="Swap B,C and replace u by −u. We obtain Y·u=0, so X,Y lie on the perpendicular bisector of EF through M. This proves the acute case whenever X,Y are distinct."]
@view other [layers=main,given,-goal,-circles,sides,-counter] [ask="If A is obtuse, ε=−1 gives X·u=d and Y·u=−f. Does the midpoint still lie on their line?"] [note="Yes. Write X=B+λ(A−B). Substitution gives b−λ(b−ao)=b+ao, so λ=−ao/(b−ao). Likewise Y=C+μ(A−C) with μ=ao/(b+ao). Thus X=−(b+oa²,aoh)/(b−ao) and Y=(b+oa²,aoh)/(b+ao), opposite multiples about M."]
@view check [layers=main,-given,-goal,-circles,-sides,counter] [ask="Now try A=(−8,4), B=(−4,0), C=(4,0). Here B is obtuse. What happens when the prescribed extensions are used?"] [note="The feet are D=(−8,0), E=(0,−4), F=(−16/5,12/5). Compute Q=F+DE·unit(EF) and P=E−DF·unit(EF). The perpendicular bisectors give X=(−28/3,16/3), Y=(8/5,4/5). Their determinant is −16, so the stated conclusion fails. It suffices to require D interior to BC and a defined line XY."]
# Two extensions of a side of the orthic triangle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 2, problem 5.

# 2016 Team Selection Test, p. 15, problem 6.

B = (-4, 0)
C = (4, 0)
A = (-1.75, 6.125) [layers=given]
abc = polygon(A, B, C) [layers=given]

D = foot(A, line(B, C)) [layers=given]
F = foot(B, line(A, C)) [layers=given]
E = foot(C, line(A, B)) [layers=given]
ad = segment(A, D) [color=gray, layers=given]
bf = segment(B, F) [color=gray, layers=given]
ce = segment(C, E) [color=gray, layers=given]
P = intersect(ray(E, reflect(F, E)), circle(E, dist(D, F)), near(E)) [layers=given]
Q = intersect(ray(F, reflect(E, F)), circle(F, dist(D, E)), near(F)) [layers=given]
pq = segment(P, Q) [layers=given]
dp = segment(D, P) [color=blue, dash=dashed, layers=given]
dq = segment(D, Q) [color=teal, dash=dashed, layers=given]
p = perp_bisector(D, P) [color=blue, layers=given]
q = perp_bisector(D, Q) [color=teal, layers=given]
X = intersect(q, line(A, B)) [label_angle=195, label_dist=10, layers=given]
Y = intersect(p, line(A, C)) [layers=given]
ay = segment(A, Y) [layers=given]
M = midpoint(B, C) [color=purple]
xy = line(X, Y) [color=purple, layers=goal]

claim on(M, xy)

R = midpoint(A, orthocenter(A, B, C)) [color=orange, layers=circles]
one = circle(M, B) [color=orange, layers=circles]
two = circle(R, A) [color=teal, layers=circles]
mr = line(M, R) [color=purple, layers=circles]
claim on(E, one)
claim on(F, one)
claim on(E, two)
claim on(F, two)
claim perpendicular(mr, pq)

de = segment(D, E) [color=teal, layers=sides]
df = segment(D, F) [color=blue, layers=sides]
claim DE = FQ
claim DF = EP

A0 = (-8, 4) [label="A", layers=counter]
t0 = polygon(A0, B, C) [layers=counter]
D0 = foot(A0, B, C) [label="D", layers=counter]
E0 = foot(C, A0, B) [label="E", layers=counter]
F0 = foot(B, A0, C) [label="F", layers=counter]
P0 = intersect(ray(E0, reflect(F0, E0)), circle(E0, dist(D0, F0)), near(E0)) [label="P", layers=counter]
Q0 = intersect(ray(F0, reflect(E0, F0)), circle(F0, dist(D0, E0)), near(F0)) [label="Q", layers=counter]
pline = perp_bisector(D0, P0) [color=blue, layers=counter]
qline = perp_bisector(D0, Q0) [color=teal, layers=counter]
X0 = intersect(qline, line(A0, B)) [label="X", layers=counter]
Y0 = intersect(pline, line(A0, C)) [label="Y", layers=counter]
pq0 = segment(P0, Q0) [layers=counter]
ae0 = line(A0, B) [color=gray, layers=counter]
xy0 = line(X0, Y0) [color=purple, layers=counter]
claim dist(D0, E0) = dist(F0, Q0)
claim dist(D0, F0) = dist(E0, P0)
