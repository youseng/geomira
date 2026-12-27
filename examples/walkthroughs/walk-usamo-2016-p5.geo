@version 2
@writeup "## USAMO 2016 P5\n\nAn equilateral pentagon $AMNPQ$ is inscribed in triangle $ABC$ such that $M\\in\\overline{AB}$, $Q\\in\\overline{AC}$, and $N,P\\in\\overline{BC}$. Let $S$ be the intersection of $\\overleftrightarrow{MN}$ and $\\overleftrightarrow{PQ}$. Denote by $\\ell$ the angle bisector of $\\angle MSQ$.\n\nProve that $\\overline{OI}$ is parallel to $\\ell$, where $O$ is the circumcenter of triangle $ABC$, and $I$ is the incenter of triangle $ABC$.\n"
@title "USAMO 2016 P5 · Add three equal edge vectors"
@layer arc [visible=false]
@layer radii [visible=false]
@layer short [visible=false]
@layer legs [visible=false]
@layer result [visible=false]
@view start [layers=main,-arc,-radii,-short,-legs,-result] [ask="Let X,Y,Z be the midpoints of arcs BC,CA,AB opposite A,B,C on the circumcircle. How do their radii encode the side directions?"] [note="Orient ABC counterclockwise. Each radius OX,OY,OZ is perpendicular to the corresponding side and points toward its outward normal direction. A positive quarter-turn therefore sends them to vectors of length R, the circumradius, along BC, CA, AB respectively."]
@view sum [layers=main,arc,-radii,-short,-legs,-result] [ask="Why is I the orthocenter of XYZ? Check AX ⟂ YZ with intersecting chords."] [note="The angle bisectors give A,I,X collinear and its cyclic analogues. Around the circle the order is A,Z,B,X,C,Y. Chords AX and YZ meet at right angles since the intercepted arcs AY and XZ through B have measures ∠B and ∠A+∠C, adding to 180°. Repeat cyclically."]
@view vectors [layers=main,arc,radii,-short,-legs,-result] [ask="Use O as origin. Why is I = X+Y+Z? What does rotating this vector through 90° give?"] [note="The sum is the orthocenter vector because Y+Z is perpendicular to Y−Z and similarly at the other vertices. Thus rotating OI through 90° gives R times the sum of the three directed unit vectors along AB,BC,CA."]
@view edges [layers=main,-arc,-radii,short,-legs,-result] [ask="Let the common edge length be d. Multiply the three unit vectors by d. How do AM, NP and QA telescope?"] [note="These three directed segments run along AB,BC,CA. Writing their sum in position vectors gives (M−A)+(P−N)+(A−Q) = (M−N)−(Q−P). Thus this difference is perpendicular to OI."]
@view angles [layers=main,-arc,-radii,-short,legs,-result] [ask="Why is (M−N)−(Q−P) also perpendicular to the internal angle bisector at S?"] [note="The vectors M−N and Q−P have equal lengths. Their difference is perpendicular to their sum. Both are directed from BC into the triangle. The boundary order A,M,N,P,Q makes the pentagon convex, so S is outside both segments. It lies either past both upper endpoints or below BC. Thus the two vectors agree with rays SM,SQ in orientation or both reverse, so their sum is parallel to ℓ."]
@view finish [layers=main,-arc,-radii,short,legs,result] [ask="The two lines have a common normal. Why is the difference vector nonzero?"] [note="Equal vectors M−N and Q−P would force MN ∥ PQ, contradicting the given intersection S. Thus the difference supplies a genuine normal and OI ∥ ℓ."]
# An equilateral pentagon inscribed in a triangle
# Source: https://web.evanchen.cc/exams/USAMO-2016-notes.pdf#page=2

N = (-2, 0)
P = (2, 0)
M = on(circle(N, P), 134)
Q = on(circle(P, N), 97)
A = intersect(circle(M, N), circle(Q, P), opposite_side(N, line(M, Q)))
B = intersect(line(A, M), line(N, P))
C = intersect(line(A, Q), line(N, P))
abc = polygon(A, B, C)
p = polygon(A, M, N, P, Q) [color=blue]
S = intersect(line(M, N), line(P, Q))
mn = segment(N, S) [color=gray, dash=dashed]
pq = segment(P, S) [color=gray, dash=dashed]
l = bisector(M, S, Q) [color=teal, label="ℓ"]
R = intersect(l, segment(M, Q)) [hidden]
O = circumcenter(A, B, C)
I = incenter(A, B, C) [label_angle=180]
oi = segment(O, I) [color=purple, layers=result]

circ = circumcircle(A, B, C) [color=gray, layers=arc]
X = intersect(circ, perp_bisector(B, C), opposite_side(A, line(B, C))) [color=orange, layers=arc]
Y = intersect(circ, perp_bisector(C, A), opposite_side(B, line(C, A))) [color=orange, layers=arc]
Z = intersect(circ, perp_bisector(A, B), opposite_side(C, line(A, B))) [color=orange, layers=arc]
frame = polygon(X, Y, Z) [color=orange, layers=arc]
ax = segment(A, X) [color=orange, dash=dashed, layers=arc]

ox = segment(O, X) [color=purple, layers=radii]
oy = segment(O, Y) [color=purple, layers=radii]
oz = segment(O, Z) [color=purple, layers=radii]

am = segment(A, M) [color=orange, width=3, layers=short]
np = segment(N, P) [color=orange, width=3, layers=short]
qa = segment(Q, A) [color=orange, width=3, layers=short]

mn1 = segment(M, N) [color=teal, width=3, layers=legs]
pq1 = segment(P, Q) [color=teal, width=3, layers=legs]
U = translate(N, P, Q) [color=purple, layers=legs]
mu = segment(M, U) [color=purple, layers=legs]
