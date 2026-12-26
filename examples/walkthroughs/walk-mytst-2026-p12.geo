@version 2
@writeup "## Malaysian IMO TST 2026 P12\n\nWe say a quadrilateral $P_1P_2P_3P_4$ is *trivial* with respect to triangle $ABC$ if:\n\n- no three of the points $P_1,P_2,P_3,P_4$ are collinear;\n- no point $P_i$ lies on the circle $(ABC)$ or on any side line of triangle $ABC$;\n- the isogonal conjugate of $P_{i+3}$ with respect to triangle $ABC$ lies on the circle $(P_iP_{i+1}P_{i+2})$ for every $i=1,2,3,4$, where indices are taken modulo $4$.\n\nLet $ABC$ be an acute triangle. Prove that there exists a point $D$ on the minor arc $BC$ of the circle $(ABC)$ such that there exist infinitely many trivial quadrilaterals $XYZT$ with respect to both triangles $ABC$ and $DBC$ satisfying:\n\n- in directed angles, $\\measuredangle BAX=\\measuredangle BAY=\\measuredangle ZAC=\\measuredangle TAC$; and\n- the midpoints of the segments $XZ$, $YT$ and $BC$ are collinear.\n"
@title "Malaysian IMO TST 2026 P12 · Two pairings and a quarter-turn"
@layer diam [visible=false]
@layer pairs [visible=false]
@layer pts [visible=false]
@layer zx [visible=false]
@layer yt [visible=false]
@layer both [visible=false]
@layer mid [visible=false]
@layer feet [visible=false]
@view start [layers=main,-diam,-pairs,-pts,-zx,-yt,-both,-mid,-feet] [ask="The condition mentions four circles. How could the missing point’s conjugate lie on each circle for free?"] [note="Try pairing the four points so each point’s conjugate is already one of the other three. The pairing is allowed to change with the triangle. At A the two requested lines should be isogonal, so in ABC try X with T and Y with Z. In DBC try X with Y and Z with T."]
@view antipode [layers=main,diam,-pairs,-pts,-zx,-yt,-both,-mid,-feet] [ask="For the same X, how much do its conjugate lines at B and C turn if we replace A by D?"] [note="At B we reflect BX across an angle bisector. Turning the side BA by θ changes the reflected line by θ. The same turn occurs at C since A, B, D, C are concyclic. A quarter-turn is its own inverse on lines. Take D antipodal to A. Acuteness puts D inside the minor arc BC since angles ABD and ACD are right and the base angles are acute."]
@view pair [layers=main,diam,pairs,-pts,-zx,-yt,-both,-mid,-feet] [ask="Suppose X and Y are isogonal in DBC with A on XY. Where must the ABC conjugate of Y lie?"] [note="In DBC the conjugate of Y is X. Thus the ABC conjugate Z of Y has BZ perpendicular to BX and CZ perpendicular to CX. This determines Z as the antipode of X on (BCX). Try the same construction for T using Y."]
@view centres [layers=main,-diam,pairs,pts,zx,yt,-both,-mid,-feet] [ask="Why does taking two antipodes settle the midpoint condition without an angle chase?"] [note="M and N, the midpoints of XZ and YT, are circumcentres of BCX and BCY, hence both lie on the perpendicular bisector of BC. This accounts for the third midpoint. Check the quarter-turn at both B and C before continuing."]
@view swap [layers=main,diam,pairs,pts,-zx,-yt,both,mid,-feet] [ask="Which pairs are isogonal in each triangle? Why must A, Z and T line up?"] [note="In ABC, X pairs with T and Y with Z by the quarter-turn. Since AX and AY are the same line, AZ and AT are its isogonal at A. In DBC, X pairs with Y and Z with T because at both B and C rotating both paired lines by 90° preserves their angle sum modulo 180°. Every missing conjugate belongs to the other triple, just as planned. We still owe existence and the exclusions."]
@view choose [layers=main,diam,pairs,-pts,-zx,-yt,-both,-mid,-feet] [ask="Can we prescribe the line through A first? Express X and Y using two real distances u and v along it."] [note="Use complex coordinates with BC horizontal, B to the left, and let e be a unit complex direction. Write X = A + ue and Y = A + ve. Set s = u + v, p = uv. Put w = A − B. Since BD is perpendicular to BA, isogonality at B in DBC means (w + ue)(w + ve)/w is purely imaginary. Indeed the two arguments at B add to arg(BD) modulo 180°."]
@view linear [layers=main,-diam,pairs,-pts,-zx,-yt,-both,-mid,feet] [ask="Why do we get linear equations for s and p? Test the sign of p when e is horizontal."] [note="Taking real parts gives Re(w) + s Re(e) + p Re(e²/w) = 0 for w = A − B and w = A − C. At e = 1 the coefficients Re(1/w) have opposite signs, positive at B, negative at C, since the altitude falls between them. Subtract. The constant difference is BC > 0, so p < 0, and both unknowns are uniquely determined. The roots of r² − sr + p are real, distinct and nonzero."]
@view vary [layers=main,diam,pairs,-pts,-zx,-yt,-both,-mid,feet] [ask="What survives a small tilt? Which lines through A should we discard first?"] [note="The determinant remains nonzero and p remains negative by continuity. Exclude lines through B, C or D and the two bisectors at A. X and Y cannot be on AB or AC. If X is on BC then Y must be on both BD and CD, so Y = D. If X is on BD, Y is on BC, forcing X = D. The case of CD and the cases for Y are identical. The two equations therefore give a genuine isogonal pair."]
@view circle [layers=main,-diam,pairs,pts,-zx,-yt,both,-mid,-feet] [ask="Why can neither member of the pair land on the original circle? Which side lines are still at risk for Z and T?"] [note="If X is on (DBC), the reflected lines at B and C are parallel since ∠BXC = ∠BDC modulo 180°. Their finite intersection Y off BC rules this out. Likewise for Y. Each of Z and T lies on a circle through B and C other than (ABC), away from B,C. They miss DB and DC because a quarter-turn back would put X or Y on AB or AC. They miss AB and AC by the isogonal pairing in ABC, or by the same quarter-turn."]
@view finish [layers=main,-diam,pairs,pts,-zx,-yt,both,mid,-feet] [ask="Can three vertices fall on a line? How does tilting produce infinitely many different examples?"] [note="Z and T are distinct as conjugates of distinct points, and neither equals A since neither is on (ABC). The two isogonal lines through A are different since we excluded the bisectors. Each holds exactly two vertices, so no three are collinear. Varying XY through the remaining open set of directions yields infinitely many quadrilaterals. Use the slider to test the midpoint line while the other two sides swing."]
# An acute triangle and its minor arc
# Source: https://nghia71.github.io/contests/malaysia-tst-2026#p12
# Day 4, Problem 3.

A = (1.6, 6.1) [label_angle=150, label_dist=9]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circle(A, B, C) [color=blue]
t = param(-2, 7, 1)
d = dist(B, C)
b = dist(B, foot(A, B, C))
c = d-b
h = dist(A, foot(A, B, C))
k = (b*cos(2*t)+h*sin(2*t))/(b*b+h*h)
l = (h*sin(2*t)-c*cos(2*t))/(c*c+h*h)
p = -d/(k-l)
s = (-b-p*k)/cos(t)
W = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C))) [hidden]
minor = arc(B, W, C) [color=purple, width=2.5]

D = reflect(A, center(ω)) [color=purple, layers=diam]
ad = segment(A, D) [color=purple, dash=dashed, layers=diam]
bd = segment(B, D) [color=purple, layers=diam]
cd = segment(C, D) [color=purple, layers=diam]

X = homothety(rotate(translate(A, B, C), A, t), A, (s+sqrt(s*s-4*p))/(2*d)) [color=orange, layers=pairs]
Y = homothety(rotate(translate(A, B, C), A, t), A, (s-sqrt(s*s-4*p))/(2*d)) [color=orange, layers=pairs]
xy = segment(X, Y) [color=orange, width=2, layers=pairs]

Z = reflect(X, circumcenter(B, C, X)) [color=teal, layers=pts]
T = reflect(Y, circumcenter(B, C, Y)) [color=teal, layers=pts]

bxz = circle(B, C, X) [color=orange, layers=zx]
xz = segment(X, Z) [color=orange, dash=dashed, layers=zx]

byt = circle(B, C, Y) [color=teal, layers=yt]
yt = segment(Y, T) [color=teal, dash=dashed, layers=yt]

zt = segment(Z, T) [color=teal, width=2, layers=both]

M = midpoint(X, Z) [color=orange, layers=mid]
N = midpoint(Y, T) [color=teal, layers=mid]
L = midpoint(B, C) [layers=mid]
ax = perp_bisector(B, C) [color=purple, layers=mid]

U = foot(A, B, C) [layers=feet]
au = segment(A, U) [color=gray, dash=dashed, layers=feet]

claim collinear(M, N, L)
claim Y = isogonal(X, D, B, C)
claim Z = isogonal(Y, A, B, C)
claim T = isogonal(X, A, B, C)
claim T = isogonal(Z, D, B, C)
