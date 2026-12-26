@version 2
@writeup "## IGO 2026 Advanced P2\n\nLet $ABC$ be a triangle with circumcircle $\\omega$, circumcenter $O$, and orthocenter $H$. Points $X$ and $Y$ lie on $\\omega$ such that $X, Y$, and $H$ are collinear and $XY \\parallel AO$. The lines $AX$ and $AY$ meet $BC$ at $P$ and $Q$, respectively. Prove that $A, O, P$, and $Q$ are concyclic.\n"
@title "IGO 2026 Advanced P2 · One circle equation for both secants"
@layer normal [visible=false]
@layer height [visible=false]
@layer level [visible=false]
@layer goal [visible=false]
@view start [layers=main,-normal,-height,-level,-goal] [ask="Use A as origin and O = (1,0). Both ends of XY have the same height. How could we compute it from BC?"] [note="Let n = (u,v) be a unit normal to BC and write its equation n·Z = d. We have d ≠ 0 since A is off BC. The midpoint M of BC is the projection of O onto that line, so M − O = (d−u)n."]
@view altitude [layers=main,normal,-height,-level,-goal] [ask="M − O = (d−u)n. Why does the vector from A to H equal twice the vector from O to M?"] [note="With O taken temporarily as origin, the vector sum A+B+C is the orthocenter. Its difference from A is B+C, perpendicular to C−B since OB = OC. The same argument works from B. Hence H−A = B+C = 2(M−O) in these coordinates."]
@view level [layers=main,normal,height,-level,-goal] [ask="Back at origin A, H = 2(d−u)n. Thus XY has height 2(d−u)v. Where does a ray in the direction (x,y) meet ω again?"] [note="Use the whole line to allow either orientation. A point t(x,y) on ω satisfies t²(x²+y²) = 2tx. The second point has t = 2x/(x²+y²). Its height is 2xy/(x²+y²)."]
@view secant [layers=main,-normal,-height,level,-goal] [ask="For either W = P or Q we have xy = (d−u)v(x²+y²). Can we use ux+vy = d to make the equation linear in x²+y²?"] [note="Since v = 0 would put XY through A, one secant would be undefined. Thus v ≠ 0. Set r² = x²+y². The equation becomes d r² = u r² + xy/v. Look for a product containing ux+vy."]
@view factor [layers=main,normal,-height,level,-goal] [ask="Use u²+v² = 1 to factor u(x²+y²)+xy/v. Which circle contains both P and Q?"] [note="The expression factors as (ux+vy)(x+uy/v). The first factor is d. Cancelling d gives x²+y² = x+uy/v. Both choices of W satisfy this equation, and it also holds at A = (0,0) and O = (1,0)."]
@view check [layers=main,-normal,-height,-level,goal] [ask="The common equation proves cyclicity. What is the center of the circle, and why did choosing AO as axis help?"] [note="Completing the squares gives center (1/2,u/(2v)). Choosing AO as the horizontal axis made the chord condition a single height. That produced one equation for both secants, without solving for X and Y separately."]
# A chord through the orthocenter parallel to AO

A = (-2.3, 6.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
H = orthocenter(A, B, C)
o = segment(A, O) [color=teal]
l = parallel(H, line(A, O)) [hidden]
X = intersect(ω, l, along(-))
Y = intersect(ω, l, other(X))
h = segment(X, Y) [color=teal]
P = intersect(line(A, X), line(B, C)) [label_angle=180]
Q = intersect(line(A, Y), line(B, C)) [label_angle=315]
b = segment(P, B)
p = segment(A, P) [color=purple]
q = segment(A, Y) [color=purple]

M = midpoint(B, C) [color=orange, layers=normal]
om = segment(O, M) [color=orange, width=3, layers=normal]
ah = segment(A, H) [color=orange, dash=dashed, layers=normal]

alt = segment(H, foot(H, A, O)) [color=purple, layers=height]
xh = line(X, Y) [color=teal, dash=dashed, layers=height]

ax = line(A, X) [color=orange, dash=dashed, layers=level]
ay = line(A, Y) [color=orange, dash=dashed, layers=level]
xx = segment(X, foot(X, A, O)) [color=teal, layers=level]
yy = segment(Y, foot(Y, A, O)) [color=teal, layers=level]

result = circumcircle(A, O, P) [color=purple, layers=goal]
