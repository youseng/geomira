@version 2
@writeup "## Vietnam TST 2018 P1\n\nLet $ABC$ be an acute, non-isosceles triangle with $D$, $E$, $F$ the midpoints of $BC$, $CA$, $AB$, respectively. Denote by $(O)$ and $(O')$ the circumcircle and the Euler circle of triangle $ABC$. Consider a point $P$ inside triangle $DEF$, and let $DP$, $EP$, $FP$ meet $(O')$ again at $D'$, $E'$, $F'$, respectively. Let $A'$ be the point such that $D'$ is the midpoint of $AA'$. Define $B'$, $C'$ similarly.\n\na) Prove that if $PO=PO'$ then $O\\in (A'B'C')$.\n\nb) Let $X$ be the reflection of $A'$ across the line $OD$. Define $Y$, $Z$ similarly. Let $H$ be the orthocenter of triangle $ABC$ and let $XH$, $YH$, $ZH$ meet $BC$, $CA$, $AB$ at $M$, $N$, $K$, respectively. Prove that $M$, $N$, $K$ are collinear.\n"
@title "Vietnam TST 2018 P1 · Double the Euler circle and transfer a cevian ratio"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer image [visible=false]
@layer centre [visible=false]
@layer mirror [visible=false]
@layer chords [visible=false]
@layer links [visible=false]
@layer final [visible=false]
@view read [layers=main,part_a,-part_b,-image,-centre,-mirror,-chords,-links,-final] [viewport=-0.35,3.9,27] [frame=370,395] [ask="Let U be the midpoint of AH. Why is DU a diameter of the Euler circle? What happens when we double that circle from A?"] [note="O′ is the midpoint of OH. In vectors from O we have H=A+B+C, since H−A=B+C is perpendicular to BC, and cyclically. Thus D+U=H=2O′, making D,U antipodes. Doubling from A gives a circle through H,B,C,A′ with centre V=2O′−A=2D."]
@view double [layers=main,part_a,-part_b,image,-centre,-mirror,-chords,-links,-final] [viewport=-0.35,2.4,24] [frame=370,390] [ask="Put T=2P−O. Why are V and T on the perpendicular bisector of HA′?"] [note="Both H and A′ lie on the circle centred at V. Moreover VT as a vector equals 2(P−D) and A′−H=2(D′−U). Since DU is a diameter, DD′⊥UD′. Thus TH=TA′. If U=D′ the distance equality holds directly."]
@view equality [layers=main,part_a,-part_b,-image,centre,-mirror,-chords,-links,-final] [viewport=-0.35,3.9,27] [frame=370,395] [ask="Cycling gives TA′=TB′=TC′=TH. How does PO=PO′ finish part a?"] [note="Doubling from O sends O′ to H and P to T. Therefore TO=2PO=2PO′=TH. The circle centred at T through A′,B′,C′ contains O as well."]
@view switch [layers=main,-part_a,part_b,-image,-centre,mirror,-chords,-links,-final] [viewport=-1.2,2.8,19.7] [frame=370,350] [ask="Part b drops the distance constraint. Reflection in OD swaps B,C. Why is BHCX cyclic, and how does XB/XC relate to D′?"] [note="The centre V is on OD, so the circle (BHC) containing A′ is invariant under that reflection. Thus X also lies on it. We have XB/XC=A′C/A′B=D′E/D′F by the doubling from A."]
@view ratio [layers=main,-part_a,part_b,-image,-centre,-mirror,chords,-links,-final] [viewport=-1.2,2.8,19.7] [frame=370,350] [ask="Use areas in triangle HBC and the sine rule on its circumcircle. Why is MB/MC=(HB/HC)(D′E/D′F)?"] [note="With unsigned lengths, MB/MC=(HB/HC)|sin BHX/sin XHC|=(HB/HC)(XB/XC). Also D′ lies on the arc EF away from D because P is interior. Therefore A′ is on the A side of BC, and so are X and H. Their secant meets BC outside the segment whenever M is defined."]
@view multiply [layers=main,-part_a,part_b,-image,-centre,-mirror,-chords,links,-final] [viewport=-1.2,2.8,19.7] [frame=370,350] [ask="Cyclic multiplication cancels the H factors. Why is the product (D′E/D′F)(E′F/E′D)(F′D/F′E) equal to one?"] [note="The sine rule gives D′E/D′F=sin EDP/sin PDF. Likewise for the other two ratios. The product is one by trigonometric Ceva in DEF, as all three cevians run through P."]
@view check [layers=main,-part_a,part_b,-image,-centre,-mirror,-chords,-links,final] [viewport=-1.2,2.8,19.7] [frame=370,350] [ask="All three exterior ratios now have product one. Which converse finishes the proof and what degeneracy does it assume away?"] [note="The converse of Menelaus gives collinear M,N,K since all three intersections are exterior. The intersections must exist. For instance P=O′ puts each primed vertex at H and then XH∥BC, so the named M is undefined in the ordinary plane."]
# A point in the medial triangle and the Euler circle
# Source: https://diendantoanhoc.org/topic/181155-vn-tst-2018/

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0) [label_angle=125, label_dist=11]
C = (4, 0)
A = (-2.75, 8.5)
abc = polygon(A, B, C)
D = midpoint(B, C)
E = midpoint(C, A)
F = midpoint(A, B)
O = circumcenter(A, B, C) [label_angle=320, label_dist=11]
O' = circumcenter(D, E, F) [label_angle=185, label_dist=10, layers=part_a]
w = circle(O, A) [color=gray, layers=part_a]
n = circle(O', D) [color=teal]
def = polygon(D, E, F) [color=teal, opacity=0.6]
# P moves freely for part b. For part a, restore the equality after dragging.
# Guided lesson for vntst-2018-p1
# Move P such that dist(P, O) = dist(P, O')
P = (-1499/1088, 4081/1088)
D' = intersect(line(D, P), n, other(D)) [label_angle=20, label_dist=10]
E' = intersect(line(E, P), n, other(E)) [label_angle=150, label_dist=10]
F' = intersect(line(F, P), n, other(F))
d = segment(D, D') [color=gray, dash=dashed]
e = segment(E, E') [color=gray, dash=dashed]
f = segment(F, F') [color=gray, dash=dashed]
A' = reflect(A, D') [label_angle=245, label_dist=17]
B' = reflect(B, E')
C' = reflect(C, F')
a_1 = segment(A, A') [color=blue, layers=part_a]
b_1 = segment(B, B') [color=blue, layers=part_a]
c_1 = segment(C, C') [color=blue, layers=part_a]
u = circumcircle(A', B', C') [color=purple, layers=centre]
X = reflect(A', line(O, D)) [label_angle=330, label_dist=11, layers=part_b]
Y = reflect(B', line(O, E)) [layers=part_b]
Z = reflect(C', line(O, F)) [label_angle=130, label_dist=10, layers=part_b]
ax = segment(A', X) [color=gray, layers=part_b]
by = segment(B', Y) [color=gray, layers=part_b]
cz = segment(C', Z) [color=gray, layers=part_b]
H = orthocenter(A, B, C) [label_angle=200, label_dist=10, layers=part_b]
M = intersect(line(X, H), line(B, C)) [layers=part_b]
N = intersect(line(Y, H), line(C, A)) [layers=part_b]
K = intersect(line(Z, H), line(A, B)) [label_angle=260, label_dist=10, layers=part_b]
mb = segment(M, B) [layers=part_b]
nc = segment(N, C) [layers=part_b]
kb = segment(K, B) [layers=part_b]
xm = segment(X, M) [color=blue, layers=part_b]
yn = line(Y, N) [color=blue, layers=part_b]
zk = segment(Z, K) [color=blue, layers=part_b]
mn = line(M, N) [color=purple, layers=final]

H1 = orthocenter(A, B, C) [label="H", color=orange, label_angle=230, label_dist=10, layers=image]
U = midpoint(A, H1) [color=orange, label_angle=145, label_dist=12, layers=image]
V = reflect(O, D) [color=blue, layers=image]
T = reflect(O, P) [color=teal, label_angle=230, label_dist=12, layers=image]
du = segment(D, U) [color=orange, layers=image]
vt = line(V, T) [color=teal, layers=image]
hu = segment(H1, A') [color=blue, layers=image]
aux = circle(V, B) [color=gray, layers=image]
claim on(A', aux)
claim on(U, n)
claim perpendicular(vt, hu)

T1 = reflect(O, P) [label="T", color=teal, label_angle=220, label_dist=12, layers=centre]
to = segment(T1, O) [color=teal, layers=centre]
ta = segment(T1, A') [color=teal, layers=centre]
claim on(O, u)
claim PO = dist(P, O')

od = line(O, D) [color=orange, layers=mirror]
aux1 = circumcircle(H, B, C) [color=teal, layers=mirror]
claim on(X, aux1)

bx = segment(B, X) [color=orange, layers=chords]
cx = segment(C, X) [color=orange, layers=chords]
hb = segment(H, B) [color=teal, layers=chords]
hc = segment(H, C) [color=teal, layers=chords]

de1 = segment(D', E) [color=orange, layers=links]
df1 = segment(D', F) [color=orange, layers=links]

claim on(K, mn)
