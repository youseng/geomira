@version 2
@writeup "## IGO 2015 Advanced P2\n\nLet $ABC$ be an equilateral triangle with circumcircle $\\omega$ and circumcenter $O$. Let $P$ be the point on the arc $BC$ (the arc which $A$ doesn’t lie). Tangent to $\\omega$ at $P$ intersects extensions of $AB$ and $AC$ at $K$ and $L$ respectively. Show that $\\angle KOL > 90^\\circ$.\n"
@title "IGO 2015 Advanced P2 · Test an obtuse angle with a tangent product"
@layer radius [visible=false]
@layer arcs [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer goal [visible=false]
@view read [layers=main,-radius,-arcs,-left,-right,-goal] [ask="Take OP as unit length. The tangent is perpendicular to OP. How can you turn the angle test at O into a product test?"] [note="Suppose K and L straddle P, as we will check. Use coordinates P=(0,0), O=(0,1), K=(−KP,0), L=(LP,0). The dot product of OK and OL is 1−KP·LP. We need to beat 1."]
@view arcs [layers=main,radius,arcs,-left,-right,-goal] [ask="Write u = ∠BAP and v = ∠PAC. We have u+v = 60°. Why are K and L on opposite sides of P?"] [note="The minor arcs PB and PC measure less than 120° each, whereas the minor arc PA exceeds 120°. So B and C project farther along OP than A does. Each ray from A reaches the tangent beyond B or C. The interior ray AP then meets segment KL."]
@view angles [layers=main,radius,arcs,left,-right,-goal] [ask="The tangent–chord theorem gives ∠KPB = u. Why is ∠KBP = 60°+u, and what is ∠PKB?"] [note="∠ABP subtends arc ACP of size 120°+2v, so its supplement is 120°−v=60°+u. The angle at K is 120°−2u=2v. Equivalently the stated extensions and the tangent place K beyond B and L beyond C."]
@view sines [layers=main,-radius,arcs,left,right,-goal] [ask="Since BP = 2 sin u, the sine rule gives KP = 2 sin u sin(60°+u)/sin(2v). What will cancel against LP?"] [note="By symmetry LP=2 sin v sin(60°+v)/sin(2u). Both double angles cancel to give KP·LP=sin(60°+u)sin(60°+v)/(cos u cos v). All factors are positive."]
@view product [layers=main,radius,-arcs,left,right,-goal] [ask="The numerator angles sum to 180°. Use product-to-sum on both numerator and denominator. Which is larger?"] [note="Twice the numerator is cos(u−v)+1, twice the denominator is cos(u−v)+cos 60°. The positive difference 1/2 is independent of P. Thus KP·LP>1."]
@view finish [layers=main,radius,-arcs,-left,-right,goal] [ask="The dot product 1−KP·LP is negative. What lower bound on KP·LP occurs when P is the arc midpoint?"] [note="The product is 1+(1/2)/(cos(u−v)+1/2), minimized when u=v. It is always at least 4/3 in these units, giving a check on the strict inequality. The endpoints are excluded since the tangent construction then degenerates."]
# A tangent to the circumcircle of an equilateral triangle

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = center(ω)
P = on(ω, 282)
t = tangent(P, ω) [color=teal]
K = intersect(t, line(A, B))
L = intersect(t, line(A, C))
s_1 = segment(B, K)
s_2 = segment(C, L)
s_3 = segment(K, O) [color=purple, layers=goal]
s_4 = segment(L, O) [color=purple, layers=goal]
a = mark_angle(K, O, L) [color=purple, layers=goal]

op = segment(O, P) [color=orange, layers=radius]
mark = mark_right(O, P, K) [layers=radius]

ap = segment(A, P) [color=orange, layers=arcs]
arc1 = mark_angle(B, A, P) [color=blue, layers=arcs]
arc2 = mark_angle(P, A, C) [color=teal, layers=arcs]

bp = segment(B, P) [color=blue, layers=left]
kp = segment(K, P) [color=blue, layers=left]

cp = segment(C, P) [color=purple, layers=right]
lp = segment(L, P) [color=purple, layers=right]

claim perpendicular(op, t)
