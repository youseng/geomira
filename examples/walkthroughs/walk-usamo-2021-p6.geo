@version 2
@writeup "## USAMO 2021 P6\n\nLet $ABCDEF$ be a convex hexagon satisfying $\\overline{AB} \\parallel \\overline{DE}$, $\\overline{BC} \\parallel \\overline{EF}$, $\\overline{CD} \\parallel \\overline{FA}$, and\n\n$$\nAB \\cdot DE = BC \\cdot EF = CD \\cdot FA.\n$$\n\nLet $X$, $Y$, and $Z$ be the midpoints of $\\overline{AD}$, $\\overline{BE}$, and $\\overline{CF}$. Prove that the circumcenter of $\\triangle ACE$, the circumcenter of $\\triangle BDF$, and the orthocenter of $\\triangle XYZ$ are collinear.\n"
@title "USAMO 2021 P6 · The orthocenter bisects the join"
@layer circles [visible=false]
@layer first [visible=false]
@layer sigma [visible=false]
@layer others [visible=false]
@layer common [visible=false]
@layer sides [visible=false]
@layer result [visible=false]
@view start [layers=main,-circles,-first,-sigma,-others,-common,-sides,-result] [ask="Let U and R be the midpoints of AE and BD. Where do they lie relative to X and Y?"] [note="The segments UX and YR are parallel to ED and have half its length. The segments UY and XR are parallel to AB and have half its length. Thus all four points are collinear. Assume XYZ is a genuine triangle as required to speak of its orthocenter."]
@view power [layers=main,-circles,first,sigma,-others,-common,-sides,-result] [ask="Write k for the common product. What is the power of U in the circumcircle of XYZ?"] [note="Vectors UX and UY are (D−E)/2 and (B−A)/2. By convexity these are in the same direction, so the power is the positive product k/4. The same is true of R using the two vectors RX and RY, both pointing back along that line."]
@view cycle [layers=main,-circles,first,sigma,others,-common,-sides,-result] [ask="Repeat on YZ and ZX. What does equal power tell us about the six side midpoints of ACE and BDF?"] [note="For YZ the midpoints of CE and BF use BC·EF, and for ZX those of AC and DF use CD·FA. All six points have power k/4 in (XYZ). Thus their squared distances from its center G are all equal to the radius squared plus k/4. The six points lie on a circle centered at G."]
@view medial [layers=main,-circles,first,-sigma,others,common,-sides,-result] [ask="Why is P, the circumcenter of ACE, the orthocenter of the triangle of its side midpoints U,V,W?"] [note="For instance PU is perpendicular to AE and hence to VW by the midpoint theorem. The other two perpendiculars give the other altitudes. The same argument places Q at the orthocenter of the medial triangle RST of BDF."]
@view vectors [layers=main,-circles,first,-sigma,others,common,sides,-result] [ask="Use G as origin. How can you express the orthocenter of any triangle centered there in terms of its three vertex vectors?"] [note="For vectors of equal length the sum is the orthocenter. Subtracting any one vertex leaves the sum of the other two, perpendicular to their difference. Thus P = U+V+W = A+C+E and Q = R+S+T = B+D+F."]
@view finish [layers=main,-circles,-first,sigma,-others,-common,-sides,result] [ask="Since H = X+Y+Z, compare 2H with P+Q. How much more than collinearity follows?"] [note="The three diagonal midpoints give 2H = A+B+C+D+E+F = P+Q. Thus H is exactly the midpoint of PQ. The equal product hypothesis was used to place both medial circumcenters at G."]
# The midpoints of three diagonals of a hexagon
# Source: https://web.evanchen.cc/exams/USAMO-2021-notes.pdf#page=3

A = (-4, 0)
R = (-3, 0) [hidden]
α = param(16, 54, 29)
β = param(107, 157, 152)
k = param(2, 6, 2.6)
U = rotate(R, A, α) [hidden]
V = rotate(R, A, β) [hidden]
x = k*sin(β-α)
y = -k*sin(β)
z = k*sin(α)
p = (sqrt(16+x*x)+x)/2
q = (sqrt(16+y*y)+y)/2
r = (sqrt(16+z*z)+z)/2
B = divide(A, R, p)
C = translate(B, A, divide(A, U, q))
D = translate(C, A, divide(A, V, r))
E = translate(D, divide(A, R, 4/p), A)
F = translate(E, divide(A, U, 4/q), A)
h = polygon(A, B, C, D, E, F)
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
X = midpoint(A, D)
Y = midpoint(B, E)
Z = midpoint(C, F) [label_angle=320, label_dist=7]
xyz = polygon(X, Y, Z) [color=teal]
u = circumcircle(A, C, E) [color=blue, layers=circles]
v = circumcircle(B, D, F) [color=teal, layers=circles]
P = circumcenter(A, C, E)
Q = circumcenter(B, D, F) [label_angle=270, label_dist=9]
H = orthocenter(X, Y, Z)
pq = line(P, Q) [color=purple, layers=result]

U_1 = midpoint(A, E) [label="U", color=blue, label_angle=250, label_dist=13, layers=first]
R_1 = midpoint(B, D) [label="R", color=teal, label_angle=210, label_dist=5, layers=first]
xy = line(X, Y) [color=orange, layers=first]

G = circumcenter(X, Y, Z) [color=orange, label_angle=215, label_dist=5, layers=sigma]
c1 = circumcircle(X, Y, Z) [color=orange, layers=sigma]

V_1 = midpoint(A, C) [label="V", color=blue, label_angle=110, label_dist=5, layers=others]
W = midpoint(C, E) [color=blue, layers=others]
S = midpoint(B, F) [color=teal, label_angle=45, label_dist=5, layers=others]
T = midpoint(D, F) [color=teal, label_angle=40, label_dist=6, layers=others]

six = circumcircle(U_1, V_1, W) [color=orange, layers=common]
tri1 = polygon(U_1, V_1, W) [color=blue, layers=common]
tri2 = polygon(R_1, S, T) [color=teal, layers=common]

ace = polygon(A, C, E) [color=blue, layers=sides]
bdf = polygon(B, D, F) [color=teal, layers=sides]
