@version 2
@writeup "## RMM 2016 P1\n\nLet $ABC$ be a triangle and let $D$ be a point on the segment $BC, D \\neq B$ and $D \\neq C$. The circle $ABD$ meets the segment $AC$ again at an interior point $E$. The circle $ACD$ meets the segment $AB$ again at an interior point $F$. Let $A^{\\prime}$ be the reflection of $A$ in the line $BC$. The lines $A^{\\prime}C$ and $DE$ meet at $P$, and the lines $A^{\\prime}B$ and $DF$ meet at $Q$. Prove that the lines $AD, BP$ and $CQ$ are concurrent (or all parallel).\n"
@title "RMM 2016 P1 · Reflect two secants and reverse a perspective theorem"
@layer original [visible=true]
@layer mirrors [visible=false]
@layer baseline [visible=false]
@layer perspective [visible=false]
@layer goal [visible=false]
@view read [layers=main,original,-mirrors,-baseline,-perspective,-goal] [ask="Compare ∠BDF and ∠CDE using the two circles. Why should reflection in BC interchange DF and DE?"] [note="Cyclicity of A,C,D,F gives ∠BDF=∠BAC, because DB is opposite DC. Similarly A,B,D,E gives ∠CDE=∠BAC. Since E,F lie on the side of BC containing A, the two lines are mirror images."]
@view reflect [layers=main,-original,mirrors,-baseline,-perspective,-goal] [ask="Reflect P to P′ and Q to Q′. The lines A′C and A′B become AC and AB. What are the other two lines through P′ and Q′?"] [note="The line DP becomes DQ, so P′=AC∩DQ. Similarly Q′=AB∩DP. The reflected points are intersections of corresponding sides of triangles ABC and DPQ, with A matching D, B matching P and C matching Q."]
@view axis [layers=main,-original,mirrors,baseline,-perspective,-goal] [ask="We have P′=AC∩DQ and Q′=AB∩DP. Where does the third side intersection R=BC∩PQ lie?"] [note="Reflection fixes R and takes PQ to P′Q′, so R lies on P′Q′. If PQ is parallel to BC, P′Q′ is parallel to them too. In that case use their common point at infinity."]
@view theorem [layers=main,-original,-mirrors,baseline,perspective,-goal] [ask="All three side intersections are collinear. What does the converse of Desargues’ theorem say about corresponding vertices?"] [note="For two triangles, collinear meets of corresponding sides imply that the three joins of corresponding vertices pass through a single point, possibly at infinity. Here the side pairs are AC with DQ, AB with DP and BC with PQ."]
@view finish [layers=main,-original,-mirrors,-baseline,perspective,goal] [ask="Joining A to D, B to P, C to Q gives exactly the target lines. How does the point at infinity account for the other outcome?"] [note="A point at infinity represents a direction. Concurrence at such a point means all three joins are parallel. This is different from a side intersection at infinity, which only means the relevant pair of sides is parallel."]
# A reflection, two secants and three lines
# Keep E and F on the two sides. For the other conclusion choose Parallel lines.

A = (-3.2, 6.7) [label_angle=20, label_dist=11]
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
D = on(segment(B, C), 7/25) [label_angle=210, label_dist=12]
u = circumcircle(A, B, D) [color=blue, layers=original]
v = circumcircle(A, C, D) [color=teal, layers=original]
E = intersect(segment(A, C), u, other(A)) [label_angle=195, label_dist=10]
F = intersect(segment(A, B), v, other(A))
A' = reflect(A, line(B, C))
a = line(A', C) [color=gray]
b = line(A', B) [color=gray]
c = line(D, E) [color=blue]
e = line(D, F) [color=teal]
P = intersect(a, c)
Q = intersect(b, e)
g = line(A, D) [color=purple, layers=goal]
h = line(B, P) [color=purple, layers=goal]
k = line(C, Q) [color=purple, layers=goal]

P' = reflect(P, line(B, C)) [color=orange, layers=mirrors]
Q' = reflect(Q, line(B, C)) [color=orange, layers=mirrors]
pp = segment(P, P') [color=gray, dash=dashed, layers=mirrors]
qq = segment(Q, Q') [color=gray, dash=dashed, layers=mirrors]
ac = line(A, C) [color=teal, layers=mirrors]
ab = line(A, B) [color=blue, layers=mirrors]
claim on(P', e)
claim on(Q', c)

R = intersect(line(B, C), line(P, Q)) [color=orange, layers=baseline]
axis = line(P', Q') [color=orange, layers=baseline]
pq = line(P, Q) [color=purple, layers=baseline]
bc = line(B, C) [color=gray, layers=baseline]
claim on(R, axis)

dpq = polygon(D, P, Q) [color=orange, layers=perspective]

claim concurrent(g, h, k)
