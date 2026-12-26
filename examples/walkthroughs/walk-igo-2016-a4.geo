@version 2
@writeup "## IGO 2016 Advanced P4\n\nIn a convex quadrilateral $ABCD$, the lines $AB$ and $CD$ meet at point $E$ and the lines $AD$ and $BC$ meet at point $F$. Let $P$ be the intersection point of diagonals $AC$ and $BD$. Suppose that $\\omega_1$ is a circle passing through $D$ and tangent to $AC$ at $P$. Also suppose that $\\omega_2$ is a circle passing through $C$ and tangent to $BD$ at $P$. Let $X$ be the intersection point of $\\omega_1$ and $AD$, and $Y$ be the intersection point of $\\omega_2$ and $BC$. Suppose that the circles $\\omega_1$ and $\\omega_2$ intersect each other in $Q$ for the second time.\n\nProve that the perpendicular from $P$ to the line $EF$ passes through the circumcenter of triangle $XQY$.\n"
@title "IGO 2016 Advanced P4 · Invert two tangent circles into coordinate lines"
@layer given [visible=true]
@layer axes [visible=false]
@layer images [visible=false]
@layer joins [visible=false]
@layer centre [visible=false]
@layer answer [visible=false]
@view read [layers=main,given,-axes,-images,-joins,-centre,-answer] [ask="What will inversion about P do to the two circles through P? Which directions make good coordinate axes?"] [note="Use unit vectors e,f along PA,PB as an oblique basis with dot product k. Let A=ae, C=−ce, B=bf, D=−df, taking the inversion radius as our unit. Write X=xe+yf, so |X|²=x²+2kxy+y². Circles through P become lines."]
@view target [layers=main,given,axes,-images,-joins,-centre,-answer] [ask="E lies on x/a+y/b=1 and −x/c−y/d=1. Add them. Why does F satisfy the same summed equation?"] [note="For F add x/a−y/d=1 and −x/c+y/b=1 from AD and BC. In either case the result is L(x,y)=(1/a−1/c)x+(1/b−1/d)y=2. Our target is a vector normal to this line."]
@view images [layers=main,-given,axes,images,-joins,-centre,-answer] [ask="The circle tangent to the e-axis at P through D has equation |X|²+dy=0. What are the two image lines?"] [note="After dividing by |X|², its image is y′=−1/d. Similarly the other circle gives x′=−1/c. Thus Q′=(−1/c,−1/d), X′ lies on the first line and Y′ on the second."]
@view roots [layers=main,-given,-axes,images,joins,-centre,-answer] [ask="Under inversion AD becomes |X′|²=x′/a−y′/d. Put y′=−1/d. One root is D′. Where is X′?"] [note="The equation becomes x′(x′−2k/d−1/a)=0. Thus X′=(1/a+2k/d,−1/d). In just the same way Y′=(−1/c,1/b+2k/c). The mixed terms in the oblique norm will soon cancel."]
@view centre [layers=main,-given,-axes,images,joins,centre,-answer] [ask="For T the circumcentre of X′Q′Y′, project the midpoint of X′Q′ onto e. Why is 2T·e = 1/a−1/c?"] [note="The chord X′Q′ is parallel to e. Its midpoint has first coordinate (1/a+2k/d−1/c)/2 and second coordinate −1/d. The dot product with e adds −k/d to the first coordinate. Likewise 2T·f=1/b−1/d."]
@view normal [layers=main,-given,axes,images,-joins,centre,-answer] [ask="Thus 2T·(xe+yf)=L(x,y). Why does this prove PT ⟂ EF? What remains after undoing the inversion?"] [note="The equation of EF becomes T·X=1, so its normal is T. The circle through X′,Q′,Y′ inverts to that through X,Q,Y. Their centres and the inversion centre P are collinear."]
@view finish [layers=main,given,-axes,-images,-joins,-centre,answer] [ask="The original centre O lies on the normal through P. How can you prove the line of centres property directly?"] [note="Reflection in PT preserves the image circle and commutes with inversion about P. It therefore preserves the original circle, forcing O onto the mirror. This argument works without treating the oblique coordinates as perpendicular axes."]
# Two circles tangent to the diagonals at their intersection

A = (-2, 3) [label_angle=75, label_dist=9]
B = (1.6, 1.9) [label_angle=330, label_dist=14]
C = (2.2, -1.1)
D = (-5.8, -1.7)
q = polygon(A, B, C, D)
E = intersect(line(A, B), line(C, D))
F = intersect(line(A, D), line(B, C))
s_1 = segment(B, E) [color=gray]
s_2 = segment(C, E) [color=gray]
s_3 = segment(A, F) [color=gray]
s_4 = segment(B, F) [color=gray]
s_5 = segment(E, F)
s_6 = segment(A, C)
s_7 = segment(B, D)
P = intersect(s_6, s_7)
O_1 = intersect(perp(P, s_6), perp_bisector(P, D)) [hidden]
O_2 = intersect(perp(P, s_7), perp_bisector(P, C)) [hidden]
ω_1 = circle(O_1, P) [color=blue, label="ω_1", label_angle=178, label_dist=25, layers=given]
ω_2 = circle(O_2, P) [color=teal, label="ω_2", label_angle=332, label_dist=20, layers=given]
X = intersect(ω_1, line(A, D), other(D)) [layers=given]
Y = intersect(ω_2, line(B, C), other(C)) [layers=given]
Q = intersect(ω_1, ω_2, other(P)) [layers=given]
g = perp(P, s_5) [color=purple, layers=answer]
O = circumcenter(X, Q, Y) [label_angle=210, label_dist=17, layers=answer]
u = circumcircle(X, Q, Y) [color=purple, dash=dashed, layers=answer]

pa = line(P, A) [color=orange, layers=axes]
pb = line(P, B) [color=purple, layers=axes]
ef = line(E, F) [color=teal, layers=axes]

inv = inversion(circle(P, 3.6)) [layers=images]
X' = apply(inv, X) [color=blue, layers=images]
Q' = apply(inv, Q) [color=orange, layers=images]
Y' = apply(inv, Y) [color=teal, layers=images]
l1 = line(X', Q') [color=blue, layers=images]
l2 = line(Y', Q') [color=teal, layers=images]

xx = line(P, X) [color=gray, dash=dashed, layers=joins]
yy = line(P, Y) [color=gray, dash=dashed, layers=joins]
qq = line(P, Q) [color=gray, dash=dashed, layers=joins]

T = circumcenter(X', Q', Y') [color=orange, layers=centre]
w = circumcircle(X', Q', Y') [color=orange, layers=centre]
pt = line(P, T) [color=purple, layers=centre]
tm = segment(T, midpoint(X', Q')) [color=blue, layers=centre]

claim parallel(l1, pa)
claim parallel(l2, pb)
claim perpendicular(pt, ef)
claim on(O, g)
