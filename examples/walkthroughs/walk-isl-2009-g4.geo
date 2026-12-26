@version 2
@writeup "## ISL 2009 G4\n\nGiven a cyclic quadrilateral $ABCD$, let the diagonals $AC$ and $BD$ meet at $E$ and the lines $AD$ and $BC$ meet at $F$. The midpoints of $AB$ and $CD$ are $G$ and $H$, respectively.\n\nShow that $EF$ is tangent at $E$ to the circle through the points $E$, $G$, and $H$.\n"
@title "ISL 2009 G4 · A reflected similarity and two midpoints"
@layer axis [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer link [visible=false]
@layer result [visible=false]
@view start [layers=main,-axis,-first,-second,-link,-result] [ask="By secants from F, FA·FD = FB·FC. Which similarity centered at F exchanges the two rays and sends C to A?"] [note="Reflect across the internal bisector of the angle between the two secant rays, then dilate about F by FA/FC. Since B and C lie on one ray and A and D on the other, this sends C to A and D to B by the product equality. Call this transformation T."]
@view directions [layers=main,axis,-first,-second,-link,-result] [ask="T sends H to G. Which directions do AC and BD become under the same reflection?"] [note="The cyclic quadrilateral gives ∠BDA = ∠BCA modulo 180°. Thus the turn from BD to AD equals the turn from BC to AC. Since reflection exchanges the AD and BC directions it exchanges the BD and AC directions as well. The dilation preserves those directions."]
@view first [layers=main,axis,first,-second,-link,-result] [ask="E lies on CE and DE. Its image X lies on the parallels to BD through A and AC through B. What is G to EX?"] [note="Those parallels complete parallelogram EAXB. Its diagonals AB and EX bisect each other, so G is the midpoint of EX. This describes X without having to construct the dilation."]
@view second [layers=main,axis,first,second,-link,-result] [ask="Apply the inverse transformation to E. Which point Y do we get, and why are X,F,Y collinear?"] [note="The inverse has the same reflecting line and the reciprocal scale. It takes A to C and B to D, so Y completes parallelogram ECYD with H the midpoint of EY. Both transformations send line FE to its reflection in the same axis. Hence F,X,Y lie on that reflected line."]
@view angle [layers=main,-axis,first,second,link,-result] [ask="Now GH ∥ XY by the midpoint theorem. If T sends H,E,F to G,X,F, which directed angle equals ∠HEF?"] [note="The transformation reverses orientation, so ∠HEF = ∠FXG. Since FX is parallel to GH and XG follows GE as a line, this is ∠HGE. Use angles modulo 180° throughout."]
@view finish [layers=main,-axis,-first,-second,link,result] [ask="∠HEF = ∠HGE. Which chord makes this the tangency condition? Where did cyclicity enter the argument?"] [note="Chord EH subtends ∠HGE in the circle through E,G,H. The converse tangent–chord theorem gives tangency of EF at E. As the statement names this circle, E,G,H must be noncollinear. For example an isosceles trapezoid with AB ∥ CD would put them all on its symmetry axis. Cyclicity was essential both for the common dilation factor and for exchanging the two diagonal directions."]
# Diagonal intersection and opposite midpoints

w = circle((0, 0), 5) [color=gray]
A = on(w, 213)
B = on(w, 340)
C = on(w, 40)
D = on(w, 95)
q = polygon(A, B, C, D)
E = intersect(line(A, C), line(B, D))
F = intersect(line(A, D), line(B, C))
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]
s_3 = segment(D, F) [color=gray]
s_4 = segment(C, F) [color=gray]
G = midpoint(A, B)
H = midpoint(C, D)
u = circumcircle(E, G, H) [color=blue]
l = line(E, F) [color=teal, layers=result]

mirror = bisector(A, F, B) [color=orange, dash=dashed, layers=axis]

X = reflect(E, G) [color=orange, layers=first]
ax = segment(A, X) [color=orange, layers=first]
bx = segment(B, X) [color=orange, layers=first]
ex = segment(E, X) [color=orange, layers=first]

Y = reflect(E, H) [color=purple, label_angle=100, label_dist=9, layers=second]
cy = segment(C, Y) [color=purple, layers=second]
dy = segment(D, Y) [color=purple, layers=second]
ey = segment(E, Y) [color=purple, layers=second]

fx = line(F, X) [color=gray, dash=dashed, layers=link]
gh = segment(G, H) [color=teal, width=2, layers=link]
eh = segment(E, H) [color=teal, layers=link]
eg = segment(E, G) [color=teal, layers=link]
