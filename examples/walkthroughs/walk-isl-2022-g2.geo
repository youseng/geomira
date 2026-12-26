@version 2
@writeup "## ISL 2022 G2\n\nIn the acute-angled triangle $ABC$, the point $F$ is the foot of the altitude from $A$, and $P$ is a point on the segment $AF$. The lines through $P$ parallel to $AC$ and $AB$ meet $BC$ at $D$ and $E$, respectively. Points $X\\ne A$ and $Y\\ne A$ lie on the circles $ABD$ and $ACE$, respectively, such that $DA=DX$ and $EA=EY$.\n\nProve that $B$, $C$, $X$ and $Y$ are concyclic.\n"
@title "ISL 2022 G2 · Where do the two chords meet?"
@layer ticks [visible=false]
@layer mirror [visible=false]
@layer triangles [visible=false]
@layer target [visible=false]
@view read [layers=main,-ticks,-mirror,-triangles,-target] [ask="B and X lie on one circle, C and Y on another. Which intersection would let one product test the target circle?"] [note="If P = A then D = C and E = B, so both circles are (ABC). Otherwise first consider distinct chord endpoints. A repetition such as X = B follows by a limit along AF, interpreting the reflected chord as a tangent. Seek a point whose two secants contain B, X and C, Y. Ask for the converse of the power theorem, including the order of points on a secant. Do not draw a circle through the target points yet."]
@view equal [layers=main,ticks,-mirror,-triangles,-target] [ask="DA = DX. What does that say about D on the arc AX? What happens to line BA when you reflect it in BC?"] [note="Equal chords DA and DX make D an arc midpoint. The line BD therefore bisects the two lines BA and BX, even if it is the external bisector of the angle between the rays. We need a fact about lines, so either case works."]
@view mirror [layers=main,-ticks,mirror,-triangles,-target] [ask="Both chord lines pass through the reflection R of A in BC. What must RA be for the two given circles?"] [note="The same argument at E reflects CA to CY. Hence R lies on BX and CY. Equal signed products RB·RX and RC·RY say that R has equal powers to the two circles. A is already common, so aim to show AF is their radical axis."]
@view parallel [layers=main,-ticks,-mirror,triangles,-target] [ask="The radical axis already contains A. Which products at F would put F on it too? Use the two parallels through P."] [note="If P = F then D = E = F. Both circles already contain F, so the powers are equal. For P between A and F, use the two parallels. On BC the powers at F are −FB·FD and −FC·FE. Since PD is parallel to AC, the triangles FPD and FAC give FD/FC = FP/FA. Use PE parallel to AB for FE/FB = FP/FA."]
@view power [layers=main,-ticks,mirror,triangles,-target] [ask="FD/FC = FE/FB gives FB·FD = FC·FE. Why does this locate R on the radical axis without computing its power?"] [note="Equal powers at F determine the radical axis AF through the common point A. R is on AF by reflection. Thus its two signed secant products agree. On the drawn configuration the two intersections on each line lie on the same ray from R."]
@view check [layers=main,-ticks,mirror,-triangles,target] [ask="Equal powers at R put B, C, X and Y on one circle. Where did the position of P enter the argument?"] [note="Converse power on the two secants finishes the proof. Move P slightly along AF. The reflected point R stays fixed. The parallels kept F on the radical axis. The chord equalities alone would not do that."]
# Parallels through a point on an altitude

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
F = foot(A, B, C)
P = on(segment(A, F), 2/5)
D = intersect(parallel(P, line(A, C)), line(B, C))
E = intersect(parallel(P, line(A, B)), line(B, C))
s_1 = segment(A, F) [color=gray]
s_2 = segment(P, D) [color=gray]
s_3 = segment(P, E) [color=gray]
u = circumcircle(A, B, D) [color=blue]
v = circumcircle(A, C, E) [color=teal]
X = intersect(u, circle(D, A), other(A))
Y = intersect(v, circle(E, A), other(A))
s_4 = segment(D, A) [color=blue]
s_5 = segment(D, X) [color=blue]
s_6 = segment(E, A) [color=teal]
s_7 = segment(E, Y) [color=teal]

da = mark_segment(D, A) [color=blue, layers=ticks]
dx = mark_segment(D, X) [color=blue, layers=ticks]
ea = mark_segment(E, A, 2) [color=teal, layers=ticks]
ey = mark_segment(E, Y, 2) [color=teal, layers=ticks]

R = reflect(A, line(B, C)) [color=orange, layers=mirror]
ar = segment(A, R) [color=orange, dash=dashed, layers=mirror]
rx = line(B, X) [color=blue, layers=mirror]
ry = line(C, Y) [color=teal, layers=mirror]

leftside = segment(F, E) [color=teal, width=3, layers=triangles]
rightside = segment(F, D) [color=blue, width=3, layers=triangles]
fp = segment(F, P) [color=orange, width=3, layers=triangles]

targetRing = circumcircle(B, C, X) [color=orange, layers=target]

claim collinear(B, X, R)
claim collinear(C, Y, R)
claim BCXY cyclic
