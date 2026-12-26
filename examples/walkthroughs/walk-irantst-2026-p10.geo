@version 2
@writeup "## Iran TST 2026 P10\n\nLet $ABCD$ be a cyclic quadrilateral with circumcenter $O$. Let $P$ be the intersection of $AC$ and $BD$. Points $X$ and $Y$ are on the plane such that $PX \\parallel AB$ and $PY \\parallel CD$. It is also known that $AC$ bisects $\\angle XCD$ and $BD$ bisects $\\angle ABY$. Prove that $XY \\perp OP$.\n"
@title "Iran TST 2026 P10 · Compare two signed projections"
@layer first [visible=false]
@layer second [visible=false]
@layer radial [visible=false]
@layer chords [visible=false]
@layer result [visible=false]
@view start [layers=main,-first,-second,-radial,-chords,-result] [ask="Which way along the parallel to AB does PX point? How does the bisector at B orient PY?"] [note="Reflecting CD in AC places X on the B side of AC. Thus PX points along AB from A to B. Similarly Y is on the C side of BD and PY points from D to C. We can now use positive multiples of the two side vectors."]
@view similar [layers=main,first,-second,-radial,-chords,-result] [ask="Use PX ∥ AB and the inscribed angle at D to compare triangles XPC and PDC."] [note="We have ∠XPC = ∠BAC = ∠PDC and ∠XCP = ∠PCD by the bisector. Hence PX = PC·PD/CD. Similarly ∠YPB = ∠CDB = ∠PAB and ∠YBP = ∠PBA, so PY = PA·PB/AB."]
@view vectors [layers=main,-first,second,-radial,-chords,-result] [ask="Take P as origin. Write the vectors X,Y as multiples of B−A and C−D. Why use the same denominator?"] [note="Writing m = AB·CD gives mX = PC·PD(B−A) and mY = PA·PB(C−D). The target becomes O·X = O·Y. The common denominator lets us compare the two dot products directly."]
@view power [layers=main,-first,-second,radial,-chords,-result] [ask="Why does 2O·(B−A) equal PB²−PA²? What is the corresponding formula for C−D?"] [note="Expand |B−O|² = |A−O|² and |C−O|² = |D−O|². The second gives 2O·(C−D) = PC²−PD². Thus we need PC·PD(PB²−PA²) = PA·PB(PC²−PD²)."]
@view cancel [layers=main,-first,-second,-radial,chords,-result] [ask="Divide by PA·PB·PC·PD. Which chord identity matches the two differences of ratios?"] [note="The left becomes PB/PA−PA/PB and the right PC/PD−PD/PC. Intersecting chords give PA·PC = PB·PD, so PB/PA = PC/PD. The two differences coincide."]
@view finish [layers=main,-first,-second,-radial,chords,result] [ask="The projections along PO agree. What would change if we had used only the lengths of PX and PY?"] [note="The dot products give O·(Y−X) = 0, hence XY ⟂ OP whenever both lines are defined. In a rectangle, for example, P = O and the two vector formulas give X = Y, so no line directions are specified. Knowing the lengths alone would not fix the signs of the two projections. The ray orientations supplied by the bisectors were essential."]
# Two diagonals bisecting angles
# Source: https://artofproblemsolving.com/community/c6h3845466p38333712

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 120)
B = on(w, 163)
C = on(w, 247)
D = on(w, 317)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
g = reflect(line(C, D), line(A, C)) [hidden]
h = reflect(line(A, B), line(B, D)) [hidden]
X = intersect(parallel(P, line(A, B)), g)
Y = intersect(parallel(P, line(C, D)), h) [label_angle=200, label_dist=11]
px = segment(P, X) [color=blue]
py = segment(P, Y) [color=teal]
xc = segment(X, C) [color=blue]
by = segment(B, Y) [color=teal]
xy = line(X, Y) [color=purple, layers=result]
op = line(O, P) [color=purple, dash=dashed, layers=result]

tri1 = polygon(X, P, C) [color=orange, layers=first]
tri2 = polygon(P, D, C) [color=blue, layers=first]

tri3 = polygon(Y, P, B) [color=orange, layers=second]
tri4 = polygon(P, A, B) [color=teal, layers=second]

oa = segment(O, A) [color=orange, layers=radial]
ob = segment(O, B) [color=orange, layers=radial]
oc = segment(O, C) [color=blue, layers=radial]
od = segment(O, D) [color=blue, layers=radial]

ca = segment(C, A) [color=orange, layers=chords]
db = segment(D, B) [color=orange, layers=chords]
