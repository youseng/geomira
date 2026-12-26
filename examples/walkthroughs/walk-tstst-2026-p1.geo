@version 2
@writeup "## USA TSTST 2026 P1\n\nLet $ABC$ be an acute scalene triangle. Let $O$ be the circumcenter of $ABC$, $D$ be the foot of the altitude from $A$ to $BC$, and $P$ be a point on line $AO$ not lying on the circumcircle of $ABC$. The circle with diameter $AP$ intersects the circumcircle of $BCP$ at $E \\neq P$, and the line through $A$ parallel to $BC$ at $F \\neq A$. Prove that $D$, $E$, and $F$ are collinear.\n"
@title "USA TSTST 2026 P1 · Find a radical centre and a Pascal line"
@layer axes [visible=false]
@layer foot [visible=false]
@layer hex [visible=false]
@layer result [visible=false]
@view read [layers=main,-axes,-foot,-hex,-result] [ask="Two circles through A have centres on AO. What do they share there? Which two lines are the other radical axes?"] [note="The circumcircle of ABC and the circle of diameter AP are tangent at A. They are distinct since P is off the circumcircle. Their radical axis is the tangent at A. The circle BCP shares chords BC and PE with them."]
@view axes [layers=main,axes,-foot,-hex,-result] [ask="The three radical axes are the tangent at A, BC and PE. If R is where the tangent meets BC, why is R on PE?"] [note="The point R has equal powers to the three circles. It is finite because a tangent parallel to BC would put A on the perpendicular bisector of BC, contrary to scaleneness. We have two lines through R involving points on the diameter circle."]
@view parallel [layers=main,axes,foot,-hex,-result] [ask="We want FE to pass through D on AD. Project P to X on AD. Which circle contains X, and what is parallel to PX?"] [note="AX is perpendicular to PX, so X lies on the diameter circle and PX is parallel to AF and BC. Thus we have a tangent and four other points on a conic. Try Pascal with A counted twice. If E=F, the target collinearity already holds."]
@view pascal [layers=main,axes,foot,hex,-result] [ask="Consider the cyclic hexagon A,A,F,E,P,X. What are the intersections of its three pairs of opposite sides?"] [note="The repeated side AA means the tangent at A. Its intersection with EP is R. Next AF and PX meet at infinity in the direction BC. The third pair consists of FE and XA. Pascal’s theorem says these three meets are collinear."]
@view finish [layers=main,-axes,foot,hex,result] [ask="The Pascal line goes through R parallel to BC. Which point does this force onto FE? Why was P on AO essential?"] [note="The Pascal line is BC itself, so FE∩XA=BC∩AD=D. The initial tangency depended on the two centres lying on AO. Without it the tangent used in Pascal would no longer be the radical axis we needed."]
# A circle with diameter on the circumcenter line
# Source: https://github.com/usa-tst-public/USA-TST-Archive/blob/bc728288790e62c16a0026a11ab4cc1b034519ac/TSTST2026Problems.pdf

A = (-1.75, 4.25)
B = (-4, 0) [label_angle=315, label_dist=10]
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
D = foot(A, B, C)
ad = segment(A, D)
m = mark_right(A, D, C)
w = circle(O, A) [color=gray, dash=dashed]
P = on(line(A, O), 247/100)
ap = segment(A, P)
u = diameter_circle(A, P) [color=blue]
v = circumcircle(B, C, P) [color=teal]
l = parallel(A, line(B, C)) [color=gray]
E = intersect(u, v, other(P)) [label_angle=187, label_dist=16]
F = intersect(u, l, other(A)) [label_angle=116, label_dist=18]
ef = segment(E, F) [color=purple, layers=hex]

g = tangent(A, w) [color=orange, layers=axes]
bc = line(B, C) [color=teal, layers=axes]
pe = line(P, E) [color=purple, layers=axes]
R = intersect(g, bc) [color=orange, layers=axes]
claim on(R, pe)
claim tangent(g, u)

X = foot(P, A, D) [color=teal, layers=foot]
xp = segment(X, P) [color=teal, layers=foot]
xa = segment(X, A) [color=teal, layers=foot]
af = segment(A, F) [color=orange, layers=foot]
ax = mark_right(A, X, P) [layers=foot]
claim on(X, u)
claim parallel(xp, l)

ep = segment(E, P) [color=purple, layers=hex]

br = segment(B, R) [color=orange, layers=result]
r0 = intersect(g, bc) [label="R", color=orange, layers=result]
claim collinear(D, E, F)
