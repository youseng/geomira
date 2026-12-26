@version 2
@writeup "## Iran TST 2015 P6\n\nQuadrilateral $ABCD$ is both inscribed and circumscribed. Let $E$ be the intersection point of $AD$ and $BC$, $F$ the intersection point of $AB$ and $CD$, $S$ the intersection point of $AC$ and $BD$ and $O$ the circumcenter of quadrilateral $ABCD$. $E'$ and $F'$ are selected on $AB$ and $AD$ such that $\\angle BEE'=\\angle AEE'$ and $\\angle AFF'=\\angle DFF'$. Let $M$ be the midpoint of arc $BAD$ of the circumcircle of the quadrilateral and $X$ a point collinear with $O$ and $E'$ such that $\\dfrac{XA}{XB}=\\dfrac{EA}{EB}$. Also let $Y$ be a point collinear with $O$ and $F'$ such that $\\dfrac{YA}{YD}=\\dfrac{FA}{FD}$. Prove that the circle with diameter $OS$, the circumcircle of triangle $OAM$ and the circumcircle of triangle $OXY$ are co-axis.\n"
@title "Iran TST 2015 P6 · Straighten a coaxial family at the circumcentre"
@layer contacts [visible=false]
@layer goal [visible=true]
@layer diagonals [visible=false]
@layer polarCue [visible=false]
@layer other [visible=false]
@layer ratios [visible=false]
@layer third [visible=false]
@layer centerCue [visible=false]
@layer returnLine [visible=false]
@view common [layers=main,-contacts,goal,-diagonals,-polarCue,-other,-ratios,-third,-centerCue,-returnLine] [ask="All three circles pass through O. Which inversion keeps the useful points A and M in place as well?"] [note="Invert in the circumcircle of ABCD, with centre O and radius R. The three circles become lines. Coaxiality asks for concurrence, with parallel lines giving the common-tangent case at O. We take X and Y to be distinct from E′ and F′ respectively, and will test that convention at the end."]
@view first [layers=main,-contacts,-goal,diagonals,-polarCue,-other,-ratios,-third,-centerCue,-returnLine] [ask="What is the image of the circle with diameter OS? How can you recognise this line from the quadrilateral alone?"] [note="Its image is the perpendicular to OS through the inverse of S, namely the polar of S. In a complete quadrangle inscribed in a circle the three diagonal points form a self-polar triangle. For S = AC ∩ BD the polar joins E = AD ∩ BC and F = AB ∩ CD."]
@view polar [layers=main,-contacts,-goal,diagonals,polarCue,-other,-ratios,-third,-centerCue,-returnLine] [ask="Can you check the polar fact without citing the theorem? Take O as origin and the circumradius as unit."] [note="For a point V the polar condition is OV·OS = 1 in vector notation, or v s̄+v̄ s = 2 in complex coordinates. It is enough to check this for E and F. Start with E and write it as the meeting of two chords."]
@view check [layers=main,-contacts,-goal,-diagonals,polarCue,other,-ratios,-third,-centerCue,-returnLine] [ask="For unit complex coordinates a,b,c,d, a chord has equation z+ab z̄ = a+b. Verify that E is on the polar of S."] [note="For e = AD ∩ BC and s = AC ∩ BD, subtraction gives ē = (a+d−b−c)/(ad−bc), s̄ = (a+c−b−d)/(ac−bd). Substitute e = a+d−ad ē and s = a+c−ac s̄ to get e s̄+ē s = 2. Interchange A,C for F. The second image line is simply AM."]
@view ratios [layers=main,-contacts,-goal,-diagonals,-polarCue,-other,ratios,-third,-centerCue,-returnLine] [ask="The angle bisector theorem gives E′A/E′B = EA/EB. Which other point of OE′ has the same ratio?"] [note="Inverting any point V multiplies both VA and VB by R/OV since A and B are fixed. Hence E′ and its inverse both satisfy the ratio. On OE′ the Apollonius circle has at most two intersections, so X is the inverse of E′. Similarly Y inverts to F′."]
@view pencil [layers=main,-contacts,-goal,-diagonals,polarCue,other,-ratios,third,-centerCue,-returnLine] [ask="The three image lines are EF, AM, E′F′. What information about the incircle has gone unused?"] [note="Let J be the incenter of the quadrilateral. The two tangents from E show E,E′,J are collinear, and likewise F,F′,J. Thus in triangle AEF, the lines EE′ and FF′ meet on AJ."]
@view harmonic [layers=main,-contacts,-goal,-diagonals,-polarCue,-other,-ratios,third,centerCue,-returnLine] [ask="Put U = AJ ∩ EF and V = E′F′ ∩ EF. How are U and V related? Think of Ceva and Menelaus with signed lengths."] [note="Apply Ceva to EE′, FF′, AU and Menelaus to E′,F′,V in triangle AEF. Two factors agree, so EU/UF = −EV/VF in signed ratios. Thus AJ and AV are harmonic conjugates relative to AE,AF. This pencil statement includes a parallel cevian by taking the point at infinity."]
@view mirror [layers=main,-contacts,-goal,-diagonals,-polarCue,other,-ratios,third,centerCue,-returnLine] [ask="Which line through A is harmonic to the angle bisector AJ? How do we know M lies on it?"] [note="The internal and external bisectors of two lines are harmonic. For example, in axes along the two bisectors the side slopes are opposites. Since M is the midpoint of the arc BD containing A, AM is the external bisector at A. Hence V lies on AM."]
@view back [layers=main,-contacts,goal,-diagonals,-polarCue,-other,-ratios,-third,-centerCue,returnLine] [ask="What does the point V become on the original board?"] [note="The inverse of V is a second common point, giving the common radical axis through O. If V is at infinity the three inverse lines are parallel, and the three original circles are tangent at O with the same radical axis."]
@view choice [layers=main,-contacts,-goal,-diagonals,-polarCue,-other,ratios,third,-centerCue,-returnLine] [ask="What if the phrase “a point collinear with O and E′” also allows X = E′? Check why that reading needs care."] [note="E′ itself satisfies the ratio. Choosing X = E′ and the usual Y makes the third image line pass through F′ and the inverse of E′. In this drawing that line misses V. The teacher notes give an exact example. Use the second point on each line for the theorem."]
# Angle bisectors and three circles through the circumcenter
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 2, problem 6.

# 2015 Team Selection Test, p. 20.

# Show contacts in Layers to slide the first three tangency points.
J = (0, 0) [color=orange]
i = circle(J, 4) [color=gray]
T_1 = on(i, 234) [label="", layers=contacts]
T_2 = on(i, 349) [label="", layers=contacts]
T_3 = on(i, 71) [label="", layers=contacts]
T_4 = rotate(T_3, J, 180 - angle(T_1, J, T_2)) [label="", layers=contacts]
a = tangent(T_1, i) [hidden]
b = tangent(T_2, i) [hidden]
c = tangent(T_3, i) [hidden]
d = tangent(T_4, i) [hidden]
A = intersect(d, a)
B = intersect(a, b)
C = intersect(b, c)
D = intersect(c, d)
abcd = polygon(A, B, C, D)
E = intersect(d, b)
F = intersect(a, c)
S = intersect(line(A, C), line(B, D)) [label_angle=75]
O = circumcenter(A, B, C) [label_angle=5, label_dist=20]
w = circle(O, A) [color=gray]
de = segment(D, E)
ce = segment(C, E)
af = segment(A, F)
df = segment(D, F)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
E' = intersect(bisector(A, E, B), segment(A, B)) [label_angle=105, label_dist=11]
F' = intersect(bisector(A, F, D), segment(A, D)) [label_angle=200, label_dist=7]
ee = segment(E, E') [color=blue, dash=dashed]
ff = segment(F, F') [color=teal, dash=dashed]
M = intersect(perp_bisector(B, D), w, same_side(A, line(B, D)))
P = intersect(ext_bisector(A, E, B), a) [hidden]
Q = intersect(ext_bisector(A, F, D), d) [hidden]
X = intersect(line(O, E'), diameter_circle(E', P), other(E'))
Y = intersect(line(O, F'), diameter_circle(F', Q), other(F')) [label_angle=132, label_dist=14]
ox = segment(O, X) [color=blue]
oy = segment(O, Y) [color=teal]
u = diameter_circle(O, S) [color=purple, layers=goal]
v = circumcircle(O, A, M) [color=blue, layers=goal]
z = circumcircle(O, X, Y) [color=teal, layers=goal]

os = segment(O, S) [color=orange, layers=diagonals]
sigma = diameter_circle(O, S) [color=purple, layers=diagonals]
ef = line(E, F) [color=orange, dash=dashed, layers=diagonals]

pol = polar(S, w) [color=orange, width=2, layers=polarCue]

am = line(A, M) [color=blue, width=2, layers=other]

oxa = line(O, X) [color=blue, dash=dashed, layers=ratios]
oya = line(O, Y) [color=teal, dash=dashed, layers=ratios]
xa = segment(X, A) [color=blue, layers=ratios]
xb = segment(X, B) [color=blue, layers=ratios]

thirdLine = line(E', F') [color=teal, width=2, layers=third]
vj = line(E, J) [color=orange, dash=dashed, layers=third]
vd = line(F, J) [color=orange, dash=dashed, layers=third]

aj = line(A, J) [color=purple, layers=centerCue]
ef2 = line(E, F) [color=orange, layers=centerCue]
am2 = line(A, M) [color=blue, dash=dashed, layers=centerCue]

axis = radical_axis(u, v) [color=orange, dash=dashed, layers=returnLine]

claim perpendicular(line(A, M), line(A, J))
claim E on pol
claim F on pol
claim equal(apply(inversion(w), X), E')
claim equal(apply(inversion(w), Y), F')
