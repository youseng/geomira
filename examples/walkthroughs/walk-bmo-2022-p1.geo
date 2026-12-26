@version 2
@writeup "## BMO 2022 P1\n\nLet $ABC$ be an acute triangle such that $CA \\neq CB$ with circumcircle $\\omega$ and circumcentre $O$. Let $t_{A}$ and $t_{B}$ be the tangents to $\\omega$ at $A$ and $B$ respectively, which meet at $X$. Let $Y$ be the foot of the perpendicular from $O$ onto the line segment $CX$. The line through $C$ parallel to line $AB$ meets $t_{A}$ at $Z$. Prove that the line $YZ$ passes through the midpoint of the line segment $AC$.\n"
@title "BMO 2022 P1 · Two projections of one product"
@layer chord [visible=false]
@layer axis [visible=false]
@layer rays [visible=false]
@layer finish [visible=false]
@view start [layers=main,-chord,-axis,-rays,-finish] [ask="Let XC meet the circle again at D. What does the foot Y do to chord CD?"] [note="The perpendicular from the center bisects a chord, so Y is the midpoint of CD. The order on the secant is X,D,Y,C since X is outside and Y is on segment XC. Let M bisect AC. We can target a parallel instead of collinearity."]
@view midline [layers=main,chord,-axis,-rays,-finish] [ask="The midpoint theorem gives YM ∥ DA. What ratio would make YZ parallel to DA as well?"] [note="Since X,A,Z lie on a line and X,D,Y on another, we want XZ/XA = XY/XD with the same ray directions. The tangent power identity XA² = XD·XC suggests multiplying the numerators by XC."]
@view axis [layers=main,chord,axis,-rays,-finish] [ask="Let U,N be the projections of A,C onto XO. Why is XZ/XA = XN/XU?"] [note="Both O and X are equidistant from A and B, so XO is perpendicular to AB. Thus AU lies along AB and CN along CZ. The parallel projection gives the ratio on the two lines through X. Both N and U are on ray XO, since XC makes an acute angle with XO as does XA. Hence Z is on ray XA."]
@view product [layers=main,-chord,axis,rays,-finish] [ask="Use the projections of C onto XO and O onto XC. How are XN·XO and XY·XC related?"] [note="Both equal the dot product of vectors XC and XO. Equivalently each is XC·XO·cos∠CXO. In right triangle XAO the analogous product is XU·XO = XA². Thus XZ/XA = XY·XC/XA²."]
@view power [layers=main,chord,-axis,rays,-finish] [ask="Insert XA² = XD·XC into that ratio. Which two lines must coincide?"] [note="We obtain XZ/XA = XY/XD. Therefore YZ ∥ AD, and YM has the same direction by the midpoint theorem. Both pass through Y, so YZ contains M."]
@view check [layers=main,chord,-axis,-rays,finish] [ask="Which of the two projection identities used tangency, and which holds for an arbitrary pair of rays?"] [note="The equality XN·XO = XY·XC just evaluates one dot product in two ways. The simplification XU·XO = XA² also needs AO ⟂ AX. Tangency then appears again in the secant product."]
# Two tangents and the foot on CX

A = (-4, 0)
B = (4, 0)
C = (-2.9, 7.2)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
t_A = perp(A, line(O, A)) [color=gray, label="t_A", label_angle=180, label_dist=7]
t_B = perp(B, line(O, B)) [color=gray, label="t_B", label_angle=0, label_dist=11]
X = intersect(t_A, t_B)
x = segment(C, X)
Y = foot(O, C, X)
h = segment(O, Y) [color=teal]
Z = intersect(parallel(C, line(A, B)), t_A)
g = segment(C, Z) [color=teal]
M = midpoint(A, C) [color=purple]
l = line(Y, Z) [color=purple, layers=finish]

D = intersect(ω, line(C, X), other(C)) [color=orange, layers=chord]
ad = segment(A, D) [color=orange, layers=chord]
my = segment(M, Y) [color=purple, layers=chord]

xo = line(X, O) [color=orange, layers=axis]
U = foot(A, X, O) [color=orange, layers=axis]
N = foot(C, X, O) [color=orange, layers=axis]
cn = segment(C, N) [color=orange, layers=axis]
au = segment(A, U) [color=orange, layers=axis]

ao = segment(A, O) [color=blue, layers=rays]
xo1 = segment(X, O) [color=orange, layers=rays]
xa = segment(X, A) [color=purple, layers=rays]
r = mark_right(X, A, O) [color=purple, layers=rays]
