@version 2
@writeup "## IGO 2019 Intermediate P5\n\nLet $ABC$ be a triangle with $\\angle A = 60^\\circ$. Points $E$ and $F$ are the foot of angle bisectors of vertices $B$ and $C$ respectively. Points $P$ and $Q$ are considered such that quadrilaterals $BFPE$ and $CEQF$ are parallelograms. Prove that $\\angle PAQ > 150^\\circ$. (Consider the angle $PAQ$ that does not contain side $AB$ of the triangle.)\n"
@title "IGO 2019 Intermediate P5 · Use the difference of the two side lengths"
@layer first [visible=false]
@layer second [visible=false]
@layer bisect [visible=false]
@layer rays [visible=false]
@view start [layers=main,-first,-second,-bisect,-rays] [ask="Put a = BC, b = CA, c = AB. With ∠A = 60°, which formula expresses a²? What does it say about |b−c|/a?"] [note="The cosine rule gives a² = b²+c²−bc. In particular a²−(b−c)² = bc > 0. Write z = (b−c)/a, so −1 < z < 1. This dimensionless number will control both directions."]
@view lengths [layers=main,first,-second,-bisect,-rays] [ask="Which two short lengths let us read the direction of AP from BFPE? Express them by the bisector theorem."] [note="The vector AP is AE minus FB, writing FB from F to B. The two lengths are AE = bc/(a+c) from the B bisector and FB = ac/(a+b) from the C bisector. We only need their ratio."]
@view ratio [layers=main,first,-second,bisect,-rays] [ask="Check AE/FB = b(a+b)/(a(a+c)). What remains after subtracting 1 and using the cosine rule?"] [note="The new numerator is ab+b²−a²−ac = (b−c)(a+c). Hence AE/FB = 1+z. Exchanging B and C gives AF/EC = 1−z. The two ratios add to 2."]
@view directions [layers=main,-first,second,-bisect,-rays] [ask="Take unit vectors u along AB and v along AC, with v 60° counterclockwise from u. Which vectors point along AP and AQ?"] [note="Divide AP by FB to obtain p = (1+z)v−u. Divide AQ by EC to get q = (1−z)u−v. The factors are positive. Relative to AB the first ray lies above and the second below, so the counterclockwise sector from p to q avoids AB."]
@view turn [layers=main,-first,-second,-bisect,rays] [ask="Use u·v = 1/2 and det(u,v) = √3/2. What are p·q and det(p,q)?"] [note="Expansion gives p·q = (1−z²)/2 − 2 + 1/2 = −1−z²/2. Also det(p,q) = [1−(1−z²)]√3/2 = √3 z²/2. Thus the chosen angle lies in (90°,180°], and reaches 180° when b = c."]
@view finish [layers=main,first,second,-bisect,rays] [ask="For δ = 180°−∠PAQ, how does |z| < 1 force tan δ below tan 30°?"] [note="Divide the determinant by the negative of the dot product. Then tan δ = √3 z²/(2+z²) < 1/√3 since z² < 1. Hence δ < 30° and the required angle exceeds 150°. Approaching a very thin triangle explains the strict bound."]
# Parallelograms on the angle bisectors

A = (0, 0)
B = (6, 0)
C = on(ray(A, rotate(B, A, 60)), 2/3)
abc = polygon(A, B, C)
E = intersect(bisector(A, B, C), segment(A, C))
F = intersect(bisector(A, C, B), segment(A, B))
P = translate(F, B, E)
Q = translate(E, C, F)
u = polygon(B, F, P, E) [color=teal, layers=first]
v = polygon(C, E, Q, F) [color=blue, layers=second]
ap = segment(A, P) [color=purple, layers=rays]
aq = segment(A, Q) [color=purple, layers=rays]
a = angle(B, A, C) [show, digits=0]

sBE = segment(B, E) [color=orange, layers=bisect]
sCF = segment(C, F) [color=orange, layers=bisect]
