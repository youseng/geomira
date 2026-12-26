@version 2
@writeup "## ISL 2011 G3\n\nLet $ABCD$ be a convex quadrilateral whose sides $AD$ and $BC$ are not parallel. Suppose that the circles with diameters $AB$ and $CD$ meet at points $E$ and $F$ inside the quadrilateral. Let $\\omega_E$ be the circle through the feet of the perpendiculars from $E$ to the lines $AB$, $BC$, and $CD$. Let $\\omega_F$ be the circle through the feet of the perpendiculars from $F$ to the lines $CD$, $DA$, and $AB$.\n\nProve that the midpoint of the segment $EF$ lies on the line through the two intersection points of $\\omega_E$ and $\\omega_F$.\n"
@title "ISL 2011 G3 · Crossing two pairs of perpendicular chords"
@layer feet [visible=true]
@layer extra [visible=false]
@layer cross [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer both [visible=false]
@layer final [visible=false]
@layer vertices [visible=false]
@layer justS [visible=false]
@layer justT [visible=false]
@view missing [layers=main,feet,-extra,-cross,-first,-second,-both,-final,-vertices,-justS,-justT] [ask="Call the feet on AD and BC respectively U, V for E and W, Z for F. Can we put the missing feet U and Z on the two circles?"] [note="For E consider X₁ on AB. The right angles make AUEX₁ and BVEX₁ cyclic. Use directed angles modulo 180° to split ∠UX₁V at the line X₁E, and repeat at X₃ on CD."]
@view angles [layers=main,feet,extra,-cross,-first,-second,-both,-final,vertices,-justS,-justT] [ask="Right angles give ∠UX₁V = ∠UAE + ∠EBV. Since AE ⟂ BE, what does this angle depend on? Can we repeat at X₃?"] [note="It equals ∠(AD,BC) + 90°. Replacing A,B by D,C gives the same angle at X₃ because DE ⟂ CE. Thus U, X₁, V, X₃ are cyclic. The same argument includes Z on the circle for F. We will use only the projections onto AD and BC from here on."]
@view chords [layers=main,-feet,-extra,cross,-first,-second,-both,-final,vertices,-justS,-justT] [ask="Both turns are ∠(AD,BC) + 90°. Put U′ = EU ∩ BC and V′ = EV ∩ AD. Why are UU′ and VV′ chords of the circle for E?"] [note="Let K = AD ∩ BC. The wedge at K containing ABCD is acute. Otherwise the disk with the farther of AB and CD as diameter would contain K and thus all of ABCD. Its boundary could not contain interior points E and F. Thus the intersections exist. Both ∠UU′V and ∠UV′V equal ∠(AD,BC) + 90°, putting U′ and V′ on the same circle."]
@view mix [layers=main,-feet,-extra,cross,first,-second,-both,-final,vertices,justS,-justT] [ask="Similarly WW′ and ZZ′ are chords for F. At S = UU′ ∩ ZZ′, how can the circle of diameter U′Z′ compare two powers?"] [note="U and Z see U′Z′ at right angles because UZ′ lies on AD and ZU′ on BC. Thus S has equal directed secant products along UU′ and ZZ′. These are precisely its powers to the two circles."]
@view other [layers=main,-feet,-extra,cross,-first,second,-both,-final,vertices,justS,justT] [ask="S has equal powers. At T = VV′ ∩ WW′, why does the argument repeat? Which quadrilateral has diagonals ST and EF?"] [note="V and W see V′W′ at right angles, so the two powers at T agree. Lines EU and FW are parallel, as are EV and FZ. Thus ESFT is a parallelogram, and ST bisects EF."]
@view order [layers=main,-feet,-extra,cross,-first,-second,both,-final,vertices,justS,justT] [ask="ESFT is a parallelogram. Put K = AD ∩ BC and suppose KU < KW. Why does EF ⟂ the line of original centres give KZ < KV?"] [note="The centres are the midpoints of AB and CD. Their joining vector, taken toward the farther side from K, is a positive combination of the two unit ray directions. Hence projections of EF on those rays have opposite signs, both nonzero. Reverse E and F if needed."]
@view inside [layers=main,-feet,-extra,cross,-first,-second,both,-final,vertices,justS,justT] [ask="Along AD we have K,U,W,Z′,V′ and along BC we have K,Z,V,U′,W′. Why are S and T inside both circles?"] [note="Let θ be the acute angle at K containing ABCD. From the feet, KU′ = KU/cos θ > KV since E is inside. Similarly KZ′ = KZ/cos θ > KW, and division by cos θ preserves order. In triangle KU′Z′ the segments UU′ and ZZ′ are interior cevians, so S is inside both chords. Likewise T is inside the chords in triangle KV′W′. The circles are distinct since their nearer intersections with AD are U and W."]
@view axis [layers=main,-feet,-extra,-cross,-first,-second,both,final,vertices,justS,justT] [ask="The radical axis ST cuts the two circles at common points P and Q. Why is M, the midpoint of EF, on PQ?"] [note="Equal powers along ST mean the two crossings with one circle are also on the other. S and T are distinct because the two normal directions are independent and E ≠ F. The parallelogram gives M as the midpoint of ST, so M lies on the common chord line."]
# Two diameter circles and six projections

A = (-4, 0) [label_angle=219, label_dist=8]
B = (4, 0)
C = (5.7, 7.0)
D = (-5.4, 7.2)
q = polygon(A, B, C, D)
u = diameter_circle(A, B) [color=gray]
v = diameter_circle(C, D) [color=gray]
E = intersect(u, v, orient(-))
F = intersect(u, v, other(E)) [label_angle=315, label_dist=11]
X_1 = foot(E, A, B) [layers=feet]
X_2 = foot(E, B, C) [label="V"]
X_3 = foot(E, C, D) [layers=feet]
Y_1 = foot(F, C, D) [layers=feet]
Y_2 = foot(F, D, A) [label="W", label_angle=210, label_dist=17]
Y_3 = foot(F, A, B) [label_angle=255, label_dist=9, layers=feet]
s_1 = segment(E, X_1) [color=blue, dash=dashed, layers=feet]
s_2 = segment(E, X_2) [color=blue, dash=dashed]
s_3 = segment(E, X_3) [color=blue, dash=dashed, layers=feet]
s_4 = segment(F, Y_1) [color=teal, dash=dashed, layers=feet]
s_5 = segment(F, Y_2) [color=teal, dash=dashed]
s_6 = segment(F, Y_3) [color=teal, dash=dashed, layers=feet]
ω_E = circumcircle(X_1, X_2, X_3) [color=blue]
ω_F = circumcircle(Y_1, Y_2, Y_3) [color=teal]
P = intersect(ω_E, ω_F, orient(+)) [layers=final]
Q = intersect(ω_E, ω_F, other(P)) [layers=final]
M = midpoint(E, F) [label_angle=15, label_dist=11, layers=final]
l = line(P, Q) [color=purple, layers=final]

U = foot(E, A, D) [label_angle=161, label_dist=8, layers=vertices]
Z = foot(F, B, C) [label_angle=330, label_dist=7, layers=vertices]
S = intersect(line(E, U), line(F, Z)) [label_angle=225, label_dist=7, layers=justS]
T = intersect(line(E, X_2), line(F, Y_2)) [label_angle=123, label_dist=7, layers=justT]

au = segment(A, E) [color=orange, layers=extra]
bu = segment(B, E) [color=orange, layers=extra]
ux = segment(U, X_1) [color=purple, layers=extra]
vx = segment(X_2, X_1) [color=purple, layers=extra]
uy = segment(U, X_3) [color=blue, layers=extra]
vy = segment(X_2, X_3) [color=blue, layers=extra]

U_1 = intersect(line(E, U), line(B, C)) [label="U′", layers=cross]
V_1 = intersect(line(E, X_2), line(A, D)) [label="V′", layers=cross]
W_1 = intersect(line(F, Y_2), line(B, C)) [label="W′", layers=cross]
Z_1 = intersect(line(F, Z), line(A, D)) [label="Z′", layers=cross]
uu = segment(U, U_1) [color=blue, layers=cross]
vv = segment(X_2, V_1) [color=blue, layers=cross]
ww = segment(Y_2, W_1) [color=teal, layers=cross]
zz = segment(Z, Z_1) [color=teal, layers=cross]

s7 = diameter_circle(U_1, Z_1) [color=orange, layers=first]
su = mark_right(U_1, U, Z_1) [layers=first]
sz = mark_right(Z_1, Z, U_1) [layers=first]

s8 = diameter_circle(V_1, W_1) [color=orange, layers=second]
tv = mark_right(V_1, X_2, W_1) [layers=second]
tw = mark_right(W_1, Y_2, V_1) [layers=second]

ef = segment(E, F) [color=gray, layers=both]
st = segment(S, T) [color=purple, layers=both]
frame1 = polygon(E, S, F, T) [color=orange, layers=both]
