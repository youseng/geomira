@version 2
@writeup "## Iran TST 2015 P10\n\nLet $ABC$ be an acute-angled triangle. Point $Z$ on the altitude of vertex $A$ and points $X$ and $Y$ on the extensions of the altitudes of vertices $B$ and $C$ are selected such that,\n\n$$\\angle AYB=\\angle BZC=\\angle CXA=90^\\circ.$$\n\nProve that $X$, $Y$ and $Z$ are collinear if and only if the length of the tangent from vertex $A$ to the nine-point circle of the triangle is equal to the sum of the lengths of tangents from vertices $B$ and $C$ to this circle.\n"
@title "Iran TST 2015 P10 · One set of square roots for both sides of an equivalence"
@layer goal [visible=true]
@layer tangents [visible=true]
@layer triangleA [visible=false]
@layer powerCue [visible=false]
@layer rays [visible=false]
@view aim [layers=main,goal,tangents,-triangleA,-powerCue,-rays] [ask="How could we express the three tangent lengths so that a sum of lengths becomes a simple equation?"] [note="Label the altitude feet D,E,F and the orthocentre H. Put x = √cot A, y = √cot B, z = √cot C. The angles are acute so all three are positive. We will see the same numbers in the locations of X,Y,Z."]
@view height [layers=main,-goal,-tangents,triangleA,-powerCue,-rays] [ask="Let a = BC, h = AD and Δ be the area. Express BD, CD and HD in terms of h,y,z."] [note="We have BD = hy² and CD = hz². From the perpendiculars, AD·HD = BD·CD, so HD = hy²z². Also x²y²+y²z²+z²x² = 1 by cotangent addition. Thus AH = h(1−y²z²) = ax²."]
@view powers [layers=main,-goal,tangents,triangleA,powerCue,-rays] [ask="Which two points on AH belong to the nine-point circle? What does this give for the tangent from A?"] [note="Use D and the midpoint of AH. The squared tangent length is h·AH/2 = Δx². Similarly the lengths from B and C are √Δ times y and z. Hence the length statement is exactly x = y+z."]
@view sign [layers=main,-goal,-tangents,-triangleA,-powerCue,rays] [ask="Use right triangles BZC, CXA and AYB. Which of X,Y,Z is on the positive side if each altitude points from H toward its vertex?"] [note="DZ² = BD·CD gives DZ = hyz. As yz < 1, the signed length HZ is hyz(1−yz), positive. But X,Y are past their feet on the extensions. With hB and hC the other altitudes, HX = −hB·zx(1+zx) and HY = −hC·xy(1+xy)."]
@view criterion [layers=main,goal,-tangents,-triangleA,-powerCue,rays] [ask="How can we test collinearity on three rays through H? Call the inward unit normals to BC,CA,AB respectively u,v,w."] [note="Rotating the three successive side vectors gives au+bv+cw = 0, with b = CA, c = AB. The three position vectors from H are HZ·u, HX·v, HY·w. Their unique linear dependence has coefficients a/HZ, b/HX, c/HY. Collinearity means that the coefficients sum to zero."]
@view substitute [layers=main,-goal,-tangents,triangleA,-powerCue,rays] [ask="Simplify a/HZ using a = h(y²+z²). Which factor from cotangent addition cancels the denominator?"] [note="Since x²(y²+z²) = (1−yz)(1+yz), we obtain a/HZ = (1+yz)/(x²yz). The other two terms are −(1−zx)/(y²zx) and −(1−xy)/(z²xy). Keep the signs coming from the extensions."]
@view square [layers=main,goal,tangents,-triangleA,-powerCue,rays] [ask="Multiply the sum by x²y²z². What equation is left, and how does it compare with x = y+z?"] [note="Collinearity is equivalent to yz−zx−xy + (y²z²+z²x²+x²y²) = 0. So x(y+z)−yz = 1. Try squaring to exploit the cotangent identity again, but check the reverse implication separately."]
@view close [layers=main,goal,tangents,-triangleA,powerCue,-rays] [ask="Factor [x(y+z)−yz]²−1. How do we know we have not added a spurious root?"] [note="It equals 2xyz(x−y−z). Thus collinearity forces x = y+z. Conversely this equality gives square 1, and x(y+z)−yz becomes y²+yz+z² > 0. Hence it is +1. The two conditions are equivalent."]
@view sample [layers=main,goal,-tangents,-triangleA,-powerCue,-rays] [ask="Why did the starting picture work? Can you find the ratio x:y:z directly from its coordinates?"] [note="Here BD = 1.6, DC = 6.4 and AD = 11.2. Thus y² = 1/7, z² = 4/7 and x² = 9/7. The ratio is 3:1:2. A freely changed triangle should usually lose both properties together."]
# Right angles on altitudes and three tangent lengths
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 2, problem 4.

# 2015 Team Selection Test, p. 21.

B = (-4, 0)
C = (4, 0)
A = (-2.4, 11.2)
abc = polygon(A, B, C)

# Move a vertex to compare the two conditions.
D = foot(A, line(B, C))
H = orthocenter(A, B, C) [color=orange]
E = foot(B, line(C, A))
F = foot(C, line(A, B)) [label_angle=140, label_dist=11]
Z = intersect(segment(A, D), diameter_circle(B, C), near(A))
X = intersect(line(B, E), diameter_circle(C, A), opposite_side(B, line(A, C)))
Y = intersect(line(C, F), diameter_circle(A, B), opposite_side(C, line(A, B)))
ad = segment(A, D) [color=gray]
bx = segment(B, X) [color=gray]
cy = segment(C, Y) [color=gray]
ay = segment(A, Y) [color=gray]
by = segment(B, Y) [color=gray]
bz = segment(B, Z) [color=gray]
cz = segment(C, Z) [color=gray]
cx = segment(C, X) [color=gray]
ax = segment(A, X) [color=gray]
xy = segment(X, Y) [color=purple, layers=goal]
N = circumcenter(D, E, F) [hidden]
n = circle(N, D) [color=blue]
U = tangent_point(A, n, same_side(B, line(A, N))) [label="", color=teal, layers=tangents]
V = tangent_point(B, n, same_side(C, line(B, N))) [label="", color=teal, layers=tangents]
W = tangent_point(C, n, same_side(A, line(C, N))) [label="", color=teal, layers=tangents]
au = segment(A, U) [color=teal, layers=tangents]
bv = segment(B, V) [color=teal, layers=tangents]
cw = segment(C, W) [color=teal, layers=tangents]

hgt = segment(A, D) [color=orange, width=2, layers=triangleA]
bd = segment(B, D) [color=blue, layers=triangleA]
dc = segment(D, C) [color=purple, layers=triangleA]

J = midpoint(A, H) [color=orange, layers=powerCue]
aj = segment(A, J) [color=orange, width=3, layers=powerCue]

hz = segment(H, Z) [color=orange, width=3, layers=rays]
hx = segment(H, X) [color=blue, width=2, layers=rays]
hy = segment(H, Y) [color=purple, width=2, layers=rays]

claim collinear(X, Y, Z)
claim BV + CW = AU
