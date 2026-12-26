@version 2
@writeup "## IGO 2022 Advanced P4\n\nLet $ABCD$ be a trapezoid with $AB\\parallel CD$. Its diagonals intersect at a point $P$. The line passing through $P$ parallel to $AB$ intersects $AD$ and $BC$ at $Q$ and $R$, respectively. Exterior angle bisectors of angles $DBA$, $DCA$ intersect at $X$. Let $S$ be the foot of $X$ onto $BC$. Prove that if quadrilaterals $ABPQ$, $CDQP$ are circumscribed, then $PR=PS$.\n"
@title "IGO 2022 Advanced P4 · Locate X halfway between the bases"
@layer parameters [visible=false]
@layer goal [visible=false]
@layer base [visible=false]
@layer legs [visible=false]
@layer right [visible=false]
@layer result [visible=false]
@view start [layers=main,-parameters,-goal,-base,-legs,-right,-result] [ask="By similar triangles, PQ = PR = AB·CD/(AB+CD). Why would QX ⟂ BC be enough?"] [note="P bisects QR, so its circle through R has diameter QR. As S lies on BC and XS ⟂ BC, the perpendicularity would place S on QX and hence on the diameter circle. Our new target is a dot product involving Q and X."]
@view tangent [layers=main,-parameters,goal,-base,-legs,-right,-result] [ask="Set a = AB, c = CD, u = AD, v = BD, w = AC. What do the two sums of opposite sides tell us?"] [note="Equal tangents make the two sums equal in each circumscribed quadrilateral. In ABPQ, a+ac/(a+c) = a(u+v)/(a+c), since AQ/AD = BP/BD = a/(a+c). In CDQP the corresponding equation is c+ac/(a+c) = c(u+w)/(a+c). Thus u+v = a+2c and u+w = 2a+c."]
@view bisect [layers=main,-parameters,-goal,base,-legs,-right,-result] [ask="We have w−v = a−c. Put A = (0,0), B = (a,0), D = (d,h), C = (d+c,h). Where do the two exterior bisectors meet y = h/2?"] [note="An exterior bisector has direction equal to the difference of the two unit side vectors. At B use ((d−a)/v,h/v) − (−1,0), so at height h/2 the abscissa is (a+d+v)/2. At C use (−(d+c)/w,−h/w) − (−1,0), giving (d+c+w)/2. These agree since w−v = a−c."]
@view distance [layers=main,-parameters,-goal,base,legs,-right,-result] [ask="Thus X = ((a+d+v)/2,h/2). Write t = (a−c)/(a+c). Can you express d by subtracting the diagonal squares?"] [note="We have (w−v)(w+v) = (d+c)²−(d−a)² = (a+c)(2d+c−a). Substituting w−v = a−c yields d = t(a+v). Now h² = v²−(d−a)² = (1−t)(a+v)[(1+t)v−(1−t)a] = (1−t²)(a+v)(v−c)."]
@view normal [layers=main,-parameters,-goal,base,-legs,right,-result] [ask="Using d = t(a+v) and Q = aD/(a+c), compute the dot product of QX and BC."] [note="Twice vector QX is ((1−t²)(a+v),−th). Vector BC is (d+c−a,h) = (t(v−c),h). The dot product of these displayed vectors is t[(1−t²)(a+v)(v−c)−h²], zero by the previous factorization. Thus QS is perpendicular to BC."]
@view finish [layers=main,-parameters,goal,-base,-legs,right,result] [ask="S is on the circle of diameter QR, so PS = PR. Which consequence of the two incircles did we actually use?"] [note="Only w−v = a−c entered the determination of X and the dot product. In particular a trapezoid satisfying AC−BD = AB−CD already has the conclusion whenever X is defined. This isolates the role of the two tangency conditions."]
# Exterior angle bisectors in a trapezoid with two incircles

# Show the parameters layer and slide U along AB to change the top base.
A = (0, 0)
B = (8, 0)
U = on(ray(A, B), 9/20) [layers=parameters]
a = dist(A, B)
c = dist(A, U)
k = (a * a + c * c) * (a + c) / (a * a + a * c + c * c)
D = intersect(circle(A, k), circle(B, a + 2 * c - k), orient(+))
C = translate(D, A, U)
quad = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
P = intersect(ac, bd) [label_angle=155, label_dist=13]
m = parallel(P, line(A, B)) [hidden]
Q = intersect(m, line(A, D))
R = intersect(m, line(B, C))
qr = segment(Q, R)
I = intersect(bisector(Q, A, B), bisector(A, B, P)) [hidden]
J = intersect(bisector(P, C, D), bisector(C, D, Q)) [hidden]
u = circle(I, foot(I, line(A, B))) [color=teal]
v = circle(J, foot(J, line(C, D))) [color=teal]
X = intersect(ext_bisector(D, B, A), ext_bisector(D, C, A))
xb = segment(X, B) [color=blue]
xc = segment(X, C) [color=blue]
S = foot(X, line(B, C)) [label_angle=20, label_dist=13]
xs = segment(X, S) [color=gray]
r = mark_right(X, S, B)
ps = segment(P, S) [color=purple, layers=result]

diam = diameter_circle(Q, R) [color=purple, layers=goal]

Y = midpoint(A, D) [color=orange, layers=base]
half = parallel(Y, line(A, B)) [color=orange, dash=dashed, layers=base]

v1 = segment(B, D) [color=teal, width=2, layers=legs]
w1 = segment(A, C) [color=blue, width=2, layers=legs]

qx = line(Q, X) [color=orange, layers=right]
bc1 = line(B, C) [color=teal, layers=right]
