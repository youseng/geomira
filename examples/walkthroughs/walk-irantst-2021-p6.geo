@version 2
@writeup "## Iran TST 2021 P6\n\nPoint $D$ is chosen on the Euler line of triangle $ABC$, inside the triangle. Let $E,F$ be the intersection points of $BD,AC$ and $CD,AB$, respectively. Point $X$ lies on the line $AD$ such that $\\angle EXF=180-\\angle A$, also $A$ and $X$ are on the same side of $EF$. If $P$ is the second intersection of circumcircles of $CXF,BXE$, prove that the lines $XP$ and $EF$ meet on the altitude of $A$. (the Euler line is the line connecting the orthocenter to the circumcenter.)\n"
@title "Iran TST 2021 P6 · Compare circle powers on the transversal"
@layer given [visible=true]
@layer reflected [visible=false]
@layer sides [visible=false]
@layer axis [visible=false]
@layer finish [visible=false]
@layer other [visible=false]
@layer special [visible=false]
@view start [layers=main,given,-reflected,-sides,-axis,-finish,-other,-special] [ask="XP is the radical axis of (BXE) and (CXF). Which third circle through X could help compare their powers along EF?"] [note="Use the circle through X,E,F. By the same-side and supplementary-angle conditions it is the reflection of (AEF) across EF. Write its power as f, and write g,h for powers in (BXE),(CXF). Subtracting f makes the differences vanish on XE and XF respectively."]
@view model [layers=main,given,reflected,-sides,-axis,-finish,-other,-special] [ask="Take A as origin with unit axes along AB,AC. Set B = (b,0), C = (0,c), E = (0,m), F = (n,0). How do we reflect the circle?"] [note="Put k = cos A. The squared norm of (x,y) is x²+2kxy+y², so the original power is x²+2kxy+y²−nx−my. Let W have dot products m,n with the axes. Then EF has equation W·Z = mn. If U is the original center, 2U has projections n,m. Solving these pairs gives W·U−mn = −k|W|²/2. Thus the reflected center is U+kW."]
@view values [layers=main,given,reflected,sides,-axis,-finish,-other,-special] [ask="Hence f(x,y) = x²+2kxy+y²−nx−my−2k(mx+ny−mn). What are f(B), f(C)?"] [note="They factor as f(B) = (b−n)(b−2km) and f(C) = (c−m)(c−2kn). Our goal is to compare g and h at an arbitrary point Z = (α,β) on EF. The affine function g−f vanishes on XE and has value −f(B) at B."]
@view areas [layers=main,given,-reflected,sides,-axis,-finish,-other,-special] [ask="Write D = (d,e), X = tD. Use directed areas [XEZ]/[XEB] to scale −f(B). Which factor also appears from XF?"] [note="Let J = (1−t(d/n+e/m))/(1−t). Then [XEZ]/[XEB] = (α/n)[XEF]/[XEB] = Jα/b, since d/b+e/m = 1 on BE. Likewise [XFZ]/[XFC] = Jβ/c since d/n+e/c = 1 on CF. Neither X nor A is D, which lies across EF. Also X is off EF. Hence J is finite and nonzero. The two powers agree exactly when α f(B)/b = β f(C)/c."]
@view euler [layers=main,given,-reflected,-sides,axis,-finish,-other,-special] [ask="The altitude has equation rα = sβ, where r = b−kc and s = c−kb. How does s f(B)/b = r f(C)/c simplify?"] [note="Substitute n = dc/(c−e) and m = eb/(b−d) from the cevians. The common factor (bc−dc−eb)/((c−e)(b−d)) is positive since D is interior. Cancelling it leaves s(b−d−2ke) = r(c−e−2kd). This is linear in D, so test the centroid and circumcenter."]
@view line [layers=main,given,-reflected,-sides,axis,finish,-other,-special] [ask="At the centroid both sides equal 2rs/3. What happens at O, whose axis projections are b/2 and c/2?"] [note="At O, d+ke = b/2 and e+kd = c/2, so the brackets become d and e. Here (d,e) = (r,s)/(2(1−k²)), giving equality. Thus the identity holds along the Euler line. The two factors f(B),f(C) cannot both vanish, or the two specified circles would coincide with the reflected one. The equal-power equation on EF is therefore equivalent to the altitude equation. Whenever the lines meet, their intersection lies on the altitude."]
@view limit [layers=main,-given,-reflected,-sides,-axis,-finish,other,-special] [ask="Can EF itself be parallel to the altitude? Test AB = 132, AC = 176, cos A = 11/12, AE = 56 and AF = 105."] [note="Here nr+ms = 105(−88/3)+56·55 = 0, so EF is parallel to the altitude and misses it. In rectangular coordinates take B = (132,0), C = (484/3,44√23/3). Then D = (26488/241,308√23/241) is interior and on the line joining O = (66,330√23/23) to the centroid. The reflected circle has center (623/6,91√23/6). Use the intersection on the A side of EF."]
@view exception [layers=main,-given,-reflected,-sides,-axis,-finish,other,special] [ask="The parallel example has two nearly coincident intersection points. How can we certify that XP is still defined?"] [note="With A = (0,0), solve on AD to get X = (86y/√23,y), where y = (18557√23−7√11478863)/14838. Substitution gives P = X+h(E−F), with h = (270243119−375013√499081)/351170946 ≠ 0. The circles are distinct since f(B) ≠ 0. Thus XP is defined and parallel to EF, so existence of a finite meeting needs an extra qualification. The view labels X alone at this scale."]
# Two circles through a point on a cevian
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 2, problem 6.

# 2021 Team Selection Test, p. 14.

B = (-4, 0) [layers=given]
C = (4, 0) [layers=given]
A = (-1.25, 5.5) [layers=given]
abc = polygon(A, B, C) [layers=given]

O = circumcenter(A, B, C) [hidden]
H = orthocenter(A, B, C) [hidden]
e = line(O, H) [color=gray, dash=dashed, layers=given]
D = on(e, -1/4) [layers=given]
E = intersect(line(B, D), segment(A, C)) [layers=given]
F = intersect(line(C, D), segment(A, B)) [label_angle=295, label_dist=9, layers=given]
be = segment(B, E) [color=gray, layers=given]
cf = segment(C, F) [color=gray, layers=given]
ad = segment(A, D) [layers=given]
Q = reflect(circumcenter(A, E, F), line(E, F)) [hidden]
X = intersect(line(A, D), circle(Q, E), same_side(A, line(E, F))) [layers=given]
xe = segment(X, E) [color=teal, layers=given]
xf = segment(X, F) [color=blue, layers=given]
u = circumcircle(C, X, F) [color=blue, layers=given]
v = circumcircle(B, X, E) [color=teal, layers=given]
P = intersect(u, v, other(X)) [layers=given]
ef = segment(E, F) [color=purple, layers=given]
xp = segment(X, P) [color=purple, layers=given]
T = intersect(line(X, P), line(E, F)) [label="T", color=purple, label_angle=145, label_dist=5, layers=finish]
ah = segment(A, foot(A, line(B, C))) [color=purple, layers=finish]

w0 = circumcircle(A, E, F) [color=orange, dash=dashed, layers=reflected]
w1 = circumcircle(X, E, F) [color=orange, layers=reflected]
a1 = reflect(A, line(E, F)) [color=orange, label="A′", label_angle=45, label_dist=9, layers=reflected]
aa1 = segment(A, a1) [color=orange, layers=reflected]

t1 = polygon(X, E, B) [color=teal, layers=sides]
t2 = polygon(X, F, C) [color=blue, layers=sides]

G = centroid(A, B, C) [color=orange, layers=axis]
g1 = segment(A, midpoint(B, C)) [color=orange, layers=axis]

A_2 = (-6, -2) [label="A", layers=other]
B_2 = (14/5, -2) [label="B", layers=other]
C_2 = (-6 + 484/45, -2 + 44*sqrt(23)/45) [label="C", layers=other]
E_2 = divide(A_2, C_2, 56/176) [label="E", layers=other]
F_2 = divide(A_2, B_2, 105/132) [label="F", layers=other]
D_2 = intersect(line(B_2, E_2), line(C_2, F_2)) [label="D", layers=other]
abc2 = polygon(A_2, B_2, C_2) [layers=other]
e2 = line(circumcenter(A_2, B_2, C_2), orthocenter(A_2, B_2, C_2)) [color=gray, dash=dashed, layers=other]
be2 = segment(B_2, E_2) [layers=other]
cf2 = segment(C_2, F_2) [layers=other]
ad2 = segment(A_2, D_2) [layers=other]
ef2 = line(E_2, F_2) [color=purple, layers=other]
ah2 = perpendicular(A_2, line(B_2, C_2)) [color=orange, layers=other]
Q_2 = reflect(circumcenter(A_2, E_2, F_2), ef2) [label="", layers=other]
w2 = circle(Q_2, E_2) [color=orange, layers=other]

X_2 = intersect(line(A_2, D_2), w2, same_side(A_2, ef2)) [label="X", layers=special]
u2 = circumcircle(B_2, X_2, E_2) [color=teal, layers=special]
v2 = circumcircle(C_2, X_2, F_2) [color=blue, layers=special]
xp2 = radical_axis(u2, v2) [color=purple, dash=dashed, layers=special]
