@version 2
@writeup "## ISL 2022 G8\n\nLet $AA'BCC'B'$ be a convex cyclic hexagon such that $AC$ is tangent to the incircle of the triangle $A'B'C'$, and $A'C'$ is tangent to the incircle of the triangle $ABC$. Let the lines $AB$ and $A'B'$ meet at $X$ and let the lines $BC$ and $B'C'$ meet at $Y$.\n\nProve that if $XBYB'$ is a convex quadrilateral, then it has an incircle.\n"
@title "ISL 2022 G8 · Two inradii and one chord product"
@layer bis [visible=false]
@layer normals [visible=false]
@layer chord [visible=false]
@layer cross [visible=false]
@layer rays [visible=false]
@layer target [visible=false]
@view read [layers=main,-bis,-normals,-chord,-cross,-rays,-target] [ask="The four desired sides come in two pairs through B and B′. Where must a candidate centre lie? Check which way the rays point."] [note="X is inside the circle since AB and A′B′ cross as chords. Convexity puts Y across BB′ from X, hence on rays BC and B′C′. So the required bisectors are the internal ones from B and B′ in the given triangles."]
@view centres [layers=main,bis,-normals,-chord,-cross,-rays,-target] [ask="Call the given incentres I, J. Extend BI and B′J to the circle again at U and V. What do we know about OU and OV?"] [note="O is the circumcentre. U and V bisect the arcs AC and A′C′ away from B and B′, so OU ⟂ AC and OV ⟂ A′C′. Consider signed distances measured in the directions OU and OV. Locate I and J relative to each base."]
@view sides [layers=main,bis,normals,-chord,-cross,-rays,-target] [ask="The blue circle is on the B side of AC. Which side of A′C′ is it on? Use the point where it touches BC. Repeat for the green circle."] [note="B and C are on the same side of A′C′. Touching BC forces the blue disk onto that side, since it is also tangent to A′C′. Similarly B′ and C′ are on the same side of AC. Thus I and J are across both lines from one another."]
@view parallel [layers=main,bis,normals,chord,-cross,-rays,-target] [ask="Let r and r′ be the inradii. Project the vector IJ on the unit directions OU and OV. You get r + r′ and −(r + r′). How does this locate a point S inside IU and JV?"] [note="Measure the angular positions a,c,d of A′,C,C′ from A in the listed order. Then 0 < a < c < d < 360°. U and V have positions 180° + c/2 and (a+d)/2, which differ by strictly between 0° and 180°. So the sum of the two unit vectors is nonzero and perpendicular to IJ and UV. The positive projection on OU gives J−I = t(U−V) for some t > 0. Thus S = (I+tU)/(1+t) = (J+tV)/(1+t) is inside both IU and JV."]
@view similar [layers=main,bis,-normals,chord,cross,-rays,-target] [ask="We now have SU/IU = SV/JV. How can intersecting chords help compare SB·IU and SB′·JV?"] [note="The two expressions for S give SU/IU = SV/JV = 1/(1+t), even if the two bisectors coincide. Since SB·SU = SB′·SV by power in the circumcircle, divide by the common fraction to obtain SB·IU = SB′·JV."]
@view power [layers=main,bis,-normals,-chord,cross,rays,-target] [ask="Euler gives OI² = R² − 2Rr. How does BI·IU turn the distance from S to AB into SB·IU divided by 2R?"] [note="By power at I, BI·IU = R² − OI² = 2Rr. Distance to AB scales along the ray BI, so it is r·SB/BI = SB·IU/(2R). The same expression gives the distance to BC. Exchange the primed and unprimed data for the other pair."]
@view finish [layers=main,-bis,-normals,-chord,cross,-rays,target] [ask="All four distances agree. Why is the resulting circle inside the quadrilateral? Which calculation replaced a four-side length chase?"] [note="S lies on the inward bisector rays at B and B′. Their wedges are exactly the four interior half-planes. Hence S is inside and the common radius fits all sides. The two chord products transfer the distance from one pair of sides to the other."]
# Two incircles in a cyclic hexagon

O = (0, 0) [layers=bis]
w = circle(O, 5) [color=gray]
A = on(w, 5)
A' = on(w, 70)
C = on(w, 170)
C' = on(w, 240)
L = intersect(line(A, C), line(A', C')) [hidden]
U = intersect(perp_bisector(A, C), w, opposite_side(A', line(A, C))) [layers=bis]
V = intersect(perp_bisector(A', C'), w, opposite_side(A, line(A', C'))) [layers=bis]
I = intersect(bisector(C, L, A'), circle(U, A), same_side(A', line(A, C))) [layers=bis]
J = intersect(bisector(C', L, A), circle(V, A'), same_side(A, line(A', C'))) [layers=bis]
B = intersect(reflect(line(A, C), line(A, I)), reflect(line(A, C), line(C, I)))
B' = intersect(reflect(line(A', C'), line(A', J)), reflect(line(A', C'), line(C', J)))
q = polygon(A, A', B, C, C', B')
u = incircle(A, B, C) [color=blue]
v = incircle(A', B', C') [color=teal]
s_1 = segment(A, B) [color=blue]
s_2 = segment(B, C) [color=blue]
s_3 = segment(A, C) [color=blue]
s_4 = segment(A', B') [color=teal]
s_5 = segment(B', C') [color=teal]
s_6 = segment(A', C') [color=teal]
X = intersect(line(A, B), line(A', B'))
Y = intersect(line(B, C), line(B', C'))
z = polygon(X, B, Y, B') [color=purple]

bu = segment(B, U) [color=blue, layers=bis]
bv = segment(B', V) [color=teal, layers=bis]

ou = segment(O, U) [color=orange, layers=normals]
ov = segment(O, V) [color=orange, layers=normals]

ij = segment(I, J) [color=purple, layers=chord]
uv = segment(U, V) [color=orange, layers=chord]

S = intersect(line(B, U), line(B', V)) [color=red, layers=cross]
bs = segment(B, S) [color=red, layers=cross]
bps = segment(B', S) [color=red, layers=cross]

ir = segment(I, foot(I, A, B)) [color=blue, layers=rays]
jr = segment(J, foot(J, A', B')) [color=teal, layers=rays]
sr = segment(S, foot(S, A, B)) [color=orange, layers=rays]
sp = segment(S, foot(S, A', B')) [color=orange, layers=rays]

goal = circle(S, foot(S, A, B)) [color=orange, layers=target]
rt = segment(S, foot(S, A, B)) [color=orange, layers=target]
ru = segment(S, foot(S, B, C)) [color=orange, layers=target]
rv = segment(S, foot(S, A', B')) [color=orange, layers=target]
rw = segment(S, foot(S, B', C')) [color=orange, layers=target]

claim parallel(IJ, UV)
claim tangent(AB, goal)
claim tangent(BC, goal)
claim tangent(A'B', goal)
claim tangent(B'C', goal)
