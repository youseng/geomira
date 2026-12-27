@version 2
@writeup "## ISL 2011 G1\n\nLet $ABC$ be an acute triangle. Let $\\omega$ be a circle whose center $L$ lies on the side $BC$. Suppose that $\\omega$ is tangent to $AB$ at $B'$ and to $AC$ at $C'$. Suppose also that the circumcenter $O$ of the triangle $ABC$ lies on the shorter arc $B'C'$ of $\\omega$.\n\nProve that the circumcircle of $ABC$ and $\\omega$ meet at two points.\n"
@title "ISL 2011 G1 · Making two arcs cross a circle"
@layer trianglePts [visible=true]
@layer diameter [visible=false]
@layer base [visible=false]
@layer kite [visible=false]
@layer angles [visible=false]
@layer hits [visible=false]
@view distance [layers=main,trianglePts,-diameter,-base,-kite,-angles,-hits] [ask="Write R = OB and r = LO. Since O lies on ω, how far is its opposite point on ω from O? What inequality would be enough?"] [note="The opposite point is 2r from O. If 2r > R, one endpoint of this diameter lies inside the circumcircle and the other outside. Each semicircle of ω must then cross it. We need a lower bound on r."]
@view base [layers=main,trianglePts,diameter,-base,-kite,-angles,-hits] [ask="We need 2r > R. Let M bisect BC. How do r and OM compare, and how can ∠BAC = α help?"] [note="OM is the shortest distance from O to BC, so r = OL ≥ OM. Since ABC is acute, ∠BOC = 2α and ∠BOM = α. Hence OM = R cos α. It suffices to show α < 60°."]
@view contact [layers=main,trianglePts,-diameter,base,-kite,-angles,-hits] [ask="OM = R cos α, so α < 60° would work. In the kite AB′LC′, what central angle at L cuts off the short arc B′C′?"] [note="LB′ and LC′ are perpendicular to the two tangents, so ∠B′LC′ = 180° − α. The arc inside the corner bounded by these tangents is the shorter arc."]
@view arc [layers=main,trianglePts,-diameter,-base,kite,-angles,-hits] [ask="The short arc measures 180° − α. Because O lies on that arc, how large is ∠B′OC′?"] [note="The angle at O intercepts the other arc, whose measure is 180° + α. Thus ∠B′OC′ = 90° + α/2. Compare it with ∠BOC at the same vertex."]
@view inside [layers=main,trianglePts,-diameter,-base,-kite,angles,-hits] [ask="We have ∠B′OC′ = 90° + α/2. Why does it strictly contain ∠BOC = 2α?"] [note="B′ and C′ are interior to their sides by acuteness. The short arc between them lies inside triangle AB′C′ except at the endpoints. O is interior to ABC, so it is on the open arc. The rays OB and OC must therefore exit the smaller triangle through the interior of B′C′. Hence 2α < 90° + α/2, giving α < 60°."]
@view cross [layers=main,trianglePts,diameter,base,-kite,-angles,-hits] [ask="Now α < 60° gives 2r ≥ 2R cos α > R. Why does each half of ω give a different intersection?"] [note="Along either half from O to its antipode O′ the distance to O changes continuously from 0 to 2r. It takes the value R in the interior of each half. These halves have disjoint interiors. Two distinct circles have at most two intersections."]
@view check [layers=main,-trianglePts,diameter,-base,-kite,-angles,hits] [ask="The two crossings are distinct. What would happen if our estimate gave only 2r = R?"] [note="Then only the antipode would be on the circumcircle. The smaller circle would be internally tangent there. This explains the need for a strict angular comparison."]
# A circumcentre on a contact arc

B = (-4, 0) [layers=trianglePts]
C = (4, 0) [layers=trianglePts]
# Here p = sin²(A/2), v = cos²((B-C)/2). The incidence at O gives the quadratic.
# The shorter arc requires p < 1/4. The lower limit p_0 is the isosceles case.
# Vary t strictly between -1 and 1. The sign selects which base angle is larger.
t = param(-1, 1, 0.3572625199383433)
Z = translate(divide(B, C, -3*sqrt(3)), B, rotate(divide(B, C, sqrt(37)), B, 90)) [hidden]
p_0 = 1 - 2*cos(angle(C, B, Z)/3)/sqrt(3)
p = p_0 + (1/4-p_0)*t*t
g_0 = 2*p - 1 + 1/(4*p)
v = (g_0 + sqrt(g_0*g_0 + 4*p*(1-p)))/2
d = 2*sqrt(p*(1-p))
m = t*sqrt(v*(1/4-p_0)*(p*p+p*p_0+p_0*p_0-3*(p+p_0)+2)/(p*(1-g_0+v)))
A = translate(divide(B, C, 1/2-m/d), B, rotate(divide(B, C, (v-p)/d), B, 90)) [layers=trianglePts]
abc = polygon(A, B, C) [layers=trianglePts]
L = intersect(bisector(B, A, C), line(B, C))
B' = foot(L, A, B) [label_angle=105, label_dist=17, layers=trianglePts]
C' = foot(L, A, C) [layers=trianglePts]
ω = circle(L, B') [color=teal, label="ω"]
O = circumcenter(A, B, C)
g = circumcircle(A, B, C) [color=blue]
s_1 = segment(L, B') [color=gray, layers=trianglePts]
s_2 = segment(L, C') [color=gray, layers=trianglePts]

O_1 = reflect(O, L) [label="O′", layers=diameter]
oo = segment(O, O_1) [color=orange, layers=diameter]

M = midpoint(B, C) [layers=base]
om = segment(O, M) [color=orange, layers=base]
ob = segment(O, B) [color=blue, layers=base]
oc = segment(O, C) [color=blue, layers=base]
rm = mark_right(O, M, C) [layers=base]

q = polygon(A, B', L, C') [color=orange, layers=kite]
bb = mark_right(L, B', A) [layers=kite]
cc = mark_right(L, C', A) [layers=kite]
ch = segment(B', C') [color=teal, layers=kite]

side = segment(B', C') [color=teal, layers=angles]
bb1 = segment(O, B') [color=orange, layers=angles]
cc1 = segment(O, C') [color=orange, layers=angles]
bo = segment(O, B) [color=purple, layers=angles]
co = segment(O, C) [color=purple, layers=angles]

X = intersect(g, ω, orient(+)) [color=orange, label="", layers=hits]
Y = intersect(g, ω, orient(-)) [color=orange, label="", layers=hits]
ox = segment(O, X) [color=blue, layers=hits]
oy = segment(O, Y) [color=blue, layers=hits]
