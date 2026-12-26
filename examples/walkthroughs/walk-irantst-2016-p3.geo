@version 2
@writeup "## Iran TST 2016 P3\n\nLet $ABCD$ be a convex quadrilateral, and let $P$, $Q$, $R$, and $S$ be points on the sides $AB$, $BC$, $CD$, and $DA$, respectively. Let the line segment $PR$ and $QS$ meet at $O$. Suppose that each of the quadrilaterals $APOS$, $BQOP$, $CROQ$, and $DSOR$ has an incircle. Prove that the lines $AC$, $PQ$, and $RS$ are either concurrent or parallel to each other.\n"
@title "Iran TST 2016 P3 · Turn four tangent lengths into one line"
@layer contacts [visible=false]
@layer pair [visible=false]
@layer diagonal [visible=false]
@layer radius [visible=false]
@layer corner [visible=false]
@layer meet [visible=false]
@view read [layers=main,-contacts,-pair,-diagonal,-radius,-corner,-meet] [ask="Use unit axes OP,OQ and write g=cos POQ. Call the tangent lengths from O in sectors PQ,QR,RS,SP respectively x,y,z,w. Why is OP=x+w?"] [note="The inradii in sectors PQ and SP are x tan(∠POQ/2) and w cot(∠POQ/2), so their product is xw. At P the angles are also supplementary and the tangent lengths are OP−x and OP−w. Therefore (OP−x)(OP−w)=xw, giving OP=x+w."]
@view lengths [layers=main,contacts,-pair,-diagonal,-radius,-corner,-meet] [ask="Write p=x+w, q=x+y, r=y+z, s=z+w. What are the equations of PQ and RS in oblique coordinates (X,Y)?"] [note="By cycling, p,q,r,s are the four lengths OP,OQ,OR,OS. Hence PQ has equation X/p+Y/q=1, and RS has X/r+Y/s=−1. Notice p+r=q+s."]
@view target [layers=main,contacts,pair,-diagonal,-radius,-corner,-meet] [ask="How can we record the intersection without dividing by a quantity that might vanish?"] [note="Use triples [X,Y,Z] with affine point (X/Z,Y/Z) or direction (X,Y) if Z=0. Substitution shows [pr,−qs,y−w] lies on both lines, since r−s=q−p=y−w. Our goal is to obtain this triple from A,C."]
@view tangent [layers=main,contacts,-pair,-diagonal,radius,-corner,-meet] [ask="Write AB as X+mY=p. The first centre is x(1,1)/(1+g). How does equating its distances to AB and OP give m?"] [note="The squared distance to AB is (X+mY−p)²(1−g²)/(1+m²−2gm), by the oblique metric. Equating with x²(1−g)/(1+g) yields [p(1+g)−x(1+m)]²=x²(1+m²−2gm). Cancel m² and use p−x=w to get m/p=(1+g)/(2x)−(1−g)/(2w)."]
@view corner [layers=main,contacts,-pair,-diagonal,radius,corner,-meet] [ask="Write j=(1−g)/2. By switching axes to OS,OP, AD has equation [j/w−(1−j)/z]X−Y/s=1. What triple gives A?"] [note="The axes OS,OP have cosine −g. Substituting in both side equations gives A=[wz/s,−wx/p,j−w²/(ps)]. For instance on AB the left side after division by p is wz/(ps)−(1−j)w/p+jx/p=j−w²/(ps). The same substitution on AD gives that last coordinate."]
@view subtract [layers=main,-contacts,pair,diagonal,-radius,-corner,-meet] [ask="Opposite axes give C=[−yx/q,yz/r,j−y²/(qr)]. Why subtract the two triples? Look for L=xz(y+w)+yw(x+z)."] [note="A difference of homogeneous point triples lies on the joining line, and this one cancels j. Its first coordinate is wz/s+yx/q=L/(sq), the second −wx/p−yz/r=−L/(pr). The last is y²/(qr)−w²/(ps)=(y−w)L/(pqrs) by expansion."]
@view check [layers=main,-contacts,pair,diagonal,-radius,-corner,meet] [ask="Rescale by pqrs/L. How can we tell ordinary concurrence from the parallel case?"] [note="The result is [pr,−qs,y−w], the common point of PQ and RS. If y≠w it is finite, as shown. If y=w the last coordinate is zero, so AC, PQ and RS all have direction (pr,−qs). The argument covers both alternatives."]
# Four incircles around a crossing of segments
# Source: https://artofproblemsolving.com/community/c6h1268837p6622082

# Test 1, day 1, problem 3.

# Move P or Q and use the two sliders to vary the four incircles.
O = (0, 0) [label_angle=230, label_dist=10]
P = (4, 0)
Q = (-2.25, 5.875)
k = param(1/3, 1/2, 7/16)
h = param(1/3, 2/3, 1/2)
t_1 = k * dist(O, P)
t_2 = dist(O, Q) - t_1
t_3 = h * dist(O, P)
t_4 = dist(O, P) - t_1
R = homothety(P, O, -(t_2 + t_3) / dist(O, P))
S = homothety(Q, O, -(t_3 + t_4) / dist(O, Q))
pr = segment(P, R) [color=gray]
qs = segment(Q, S) [color=gray]
T_1 = divide(O, P, k) [label="", color=orange, layers=contacts]
T_2 = divide(O, Q, t_2 / dist(O, Q)) [label="", color=orange, layers=contacts]
T_3 = divide(O, R, t_3 / dist(O, R)) [label="", color=orange, layers=contacts]
T_4 = divide(O, S, t_4 / dist(O, S)) [label="", color=orange, layers=contacts]
I_1 = intersect(bisector(P, O, Q), perp(T_1, line(O, P))) [label="I", color=teal, layers=radius]
I_2 = intersect(bisector(Q, O, R), perp(T_2, line(O, Q))) [hidden]
I_3 = intersect(bisector(R, O, S), perp(T_3, line(O, R))) [hidden]
I_4 = intersect(bisector(S, O, P), perp(T_4, line(O, S))) [hidden]
u = circle(I_4, T_4) [color=blue]
v = circle(I_1, T_1) [color=teal]
w = circle(I_2, T_2) [color=blue]
z = circle(I_3, T_3) [color=teal]
a = reflect(line(O, P), line(P, I_1)) [hidden]
b = reflect(line(O, Q), line(Q, I_2)) [hidden]
c = reflect(line(O, R), line(R, I_3)) [hidden]
d = reflect(line(O, S), line(S, I_4)) [hidden]
A = intersect(d, a)
B = intersect(a, b)
C = intersect(b, c)
D = intersect(c, d)
abcd = polygon(A, B, C, D)
ac = line(A, C) [color=purple, layers=diagonal]
pq = line(P, Q) [color=purple, layers=pair]
rs = line(R, S) [color=purple, layers=pair]
T = intersect(pq, rs) [color=purple, layers=meet]

axis = segment(O, I_1) [color=teal, layers=radius]
rad = segment(T_1, I_1) [color=teal, layers=radius]
foot1 = foot(I_1, A, B) [color=orange, label="", layers=radius]
r2 = segment(I_1, foot1) [color=orange, layers=radius]
claim on(foot1, v)
claim perpendicular(rad, pr)

ap = segment(A, P) [color=orange, layers=corner]
as1 = segment(A, S) [color=orange, layers=corner]

claim on(T, ac)
