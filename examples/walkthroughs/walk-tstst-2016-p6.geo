@version 2
@writeup "## USA TSTST 2016 P6\n\nLet $ABC$ be a triangle with incenter $I$, and whose incircle is tangent to $\\overline{BC}, \\overline{CA}$, $\\overline{AB}$ at $D, E, F$, respectively. Let $K$ be the foot of the altitude from $D$ to $\\overline{EF}$. Suppose that the circumcircle of $\\triangle AIB$ meets the incircle at two distinct points $C_1$ and $C_2$, while the circumcircle of $\\triangle AIC$ meets the incircle at two distinct points $B_1$ and $B_2$. Prove that the radical axis of the circumcircles of $\\triangle BB_1B_2$ and $\\triangle CC_1C_2$ passes through the midpoint $M$ of $\\overline{DK}$.\n"
@title "USA TSTST 2016 P6 · Compute circle powers from the three contact midpoints"
@layer given [visible=true]
@layer first [visible=false]
@layer second [visible=false]
@layer line [visible=false]
@layer mid [visible=false]
@layer cuts [visible=false]
@view read [layers=main,given,-first,-second,-line,-mid,-cuts] [viewport=-0.7,3.7,35] [frame=370,430] [ask="Take the unit incircle centred at I=0. Let X,Y,Z be the midpoints of EF,FD,DE. How do they locate A,B,C?"] [note="The tangents at E,F give A·E=A·F=1 and A parallel to X, hence A=X/|X|². Similarly B=Y/|Y|² and C=Z/|Z|². The midpoints are the inverses of the vertices."]
@view chords [layers=main,given,-first,-second,-line,mid,-cuts] [viewport=-0.7,3.7,35] [frame=370,430] [ask="Inversion sends (AIC) to XZ. Which chord of the incircle lies along XZ, and what is its counterpart?"] [note="Since the incircle is fixed pointwise, B₁B₂ is XZ. The same argument gives C₁C₂ along XY. Thus X has equal powers in our two target circles. We will evaluate both powers at M by starting with the incircle."]
@view first [layers=main,-given,-first,-second,-line,mid,cuts] [viewport=-0.7,3.7,35] [frame=370,430] [ask="XZ is parallel to FD and perpendicular to Y. How does the power in (BB₁B₂) differ from |p|²−1 at any point p?"] [note="A difference of circle powers is affine linear. Since it vanishes on XZ it must have the form −λY·(p−X). At p=B we need zero total power. Since Y·B=1 we get λ=(1−|Y|²)/(|Y|²(1−Y·X))."]
@view coordinates [layers=main,-given,-first,-second,-line,mid,-cuts] [viewport=-0.7,3.7,35] [frame=370,430] [ask="Write E=(t,h), F=(−t,h), D=(u,v). What does Y·(M−X) become when K=(u,h)?"] [note="Use X=(0,h), Y=((u−t)/2,(v+h)/2), M=(u,(v+h)/2). Then Y·(M−X)=u(u−t)/2+(v²−h²)/4=(u−t)²/4 since u²+v²=t²+h²=1. This is the square of the horizontal component of Y."]
@view turn [layers=main,-given,first,-second,-line,mid,-cuts] [viewport=-0.7,3.7,35] [frame=370,430] [ask="The power correction is −(1−|Y|²)(u−t)²/[4|Y|²(1−Y·X)]. How does a right angle simplify it?"] [note="The vector (D−F)/2 is perpendicular to Y=(D+F)/2 with squared length 1−|Y|². Thus the squared fraction of its length in the vertical direction equals the squared horizontal fraction of Y. Hence (1−|Y|²)(u−t)²/|Y|²=(v−h)²."]
@view other [layers=main,-given,-first,second,-line,mid,-cuts] [viewport=-0.7,3.7,35] [frame=370,430] [ask="The correction is −(v−h)²/[4(1−Y·X)]. Replace F with E to compute the second power. What stays fixed?"] [note="For (CC₁C₂) replace Y with Z and t with −t. The numerator remains (v−h)². The denominator also remains unchanged since X=(0,h) and both Y,Z have vertical component (v+h)/2."]
@view finish [layers=main,-given,first,second,line,-mid,-cuts] [viewport=-0.7,3.7,35] [frame=370,430] [ask="Both corrections coincide, so M lies on the radical axis. Why were the denominators safe to divide by?"] [note="The midpoints have distance from I strictly less than one, so X·Y and X·Z are both less than one. None is zero as a vector, since the corresponding pair of tangents has a finite intersection."]
# Two pairs of intersections on an incircle
# Source: https://web.evanchen.cc/exams/TSTST-2016.pdf

A = (0, 7.6)
B = (-4.5, 0)
C = (3.15, 2.28)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = foot(I, B, C) [label_angle=90]
E = foot(I, C, A)
F = foot(I, A, B)
w = circle(I, D)
ef = segment(E, F)
K = foot(D, E, F)
dk = segment(D, K)
u = circumcircle(A, I, B) [color=gray, dash=dashed, layers=given]
v = circumcircle(A, I, C) [color=gray, dash=dashed, layers=given]
C_1 = intersect(u, w, near(A)) [label_angle=90, label_dist=24]
C_2 = intersect(u, w, other(C_1)) [label_angle=200, label_dist=14]
B_1 = intersect(v, w, near(A)) [label_angle=190, label_dist=27]
B_2 = intersect(v, w, other(B_1))
r = circumcircle(B, B_1, B_2) [color=blue, layers=first]
s = circumcircle(C, C_1, C_2) [color=teal, layers=second]
m = radical_axis(r, s) [color=purple, layers=line]
M = midpoint(D, K)

X = midpoint(E, F) [color=orange, layers=mid]
Y = midpoint(F, D) [color=orange, layers=mid]
Z = midpoint(D, E) [color=orange, layers=mid]
tri = polygon(X, Y, Z) [color=orange, layers=mid]
claim collinear(I, X, A)
claim collinear(I, Y, B)
claim collinear(I, Z, C)

ch = segment(B_1, B_2) [color=blue, layers=cuts]
ch2 = segment(C_1, C_2) [color=teal, layers=cuts]
iy = segment(I, Y) [color=purple, layers=cuts]
fd = segment(F, D) [color=purple, layers=cuts]
claim collinear(B_1, X, Z)
claim collinear(C_1, X, Y)
claim perpendicular(ch, iy)
claim on(X, m)
claim on(M, m)
