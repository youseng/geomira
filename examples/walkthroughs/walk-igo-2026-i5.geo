@version 2
@writeup "## IGO 2026 Intermediate P5\n\nLet $ABC$ be an isosceles triangle with $AB = AC$, and let $G$ be its centroid. Points $D$ (distinct from $C$) and $E$ (distinct from $B$) lie on $CG$ and $AB$, respectively, such that\n\n$$GD = GE = GB = GC.$$\n\nLet $H$ be the orthocenter of triangle $ADE$. Point $X$ lies on $AH$ such that $\\angle BCX = 90^\\circ$. Prove that the line joining the centroids of triangles $ACH$ and $BGX$ is tangent to the circumcircle of triangle $BDG$.\n"
@title "IGO 2026 Intermediate P5 · A tangent test without finding the contact point"
@layer centre [visible=false]
@layer data [visible=false]
@layer height [visible=false]
@layer means [visible=false]
@layer guide [visible=false]
@layer test [visible=false]
@view read [layers=main,-centre,-data,-height,-means,-guide,-test] [ask="Take B=(−1,0), C=(1,0) and A=(0,3h) with h>0. Where are G and D? Which line contains the centre of (BDG)?"] [note="The centroid is G=(0,h). Since GC=GD and D≠C, the point D lies beyond G on line CG and equals (−1,2h). The perpendicular bisector of BD is horizontal at height h, passing through G."]
@view circle [layers=main,centre,-data,-height,-means,-guide,-test] [ask="Let W=(−r,h) be the centre. What equation comes from WG=WB? Why keep the radius in this form?"] [note="Equating squares gives r²=(1−r)²+h². Thus r=(1+h²)/2>0 and WG=r. If we can find the equation of the centroid line we can test its distance to W against this simple radius."]
@view chord [layers=main,-centre,data,-height,-means,-guide,-test] [ask="The radius is (1+h²)/2. Write E=B+u(1,3h). How does GE=GB give u and then the slope of DE?"] [note="Subtracting GB² gives u²(1+9h²)−2u(1+3h²)=0. Since E≠B, u=2(1+3h²)/(1+9h²). Then DE has slope (3hu−2h)/u=2h/(1+3h²). If h=1/√3, E would equal A and the given orthocentre would not be defined."]
@view altitude [layers=main,-centre,data,height,-means,-guide,-test] [ask="DE has slope 2h/(1+3h²). Write the equations of the altitudes from A and D. Which coordinates give X and H?"] [note="The lines are y=3h−(1+3h²)x/(2h) and y=2h−(x+1)/(3h). At x=1 the first gives X=(1,(3h²−1)/(2h)). Equating the heights gives (1+9h²)x=2(1+3h²), so H=(u,2h−(u+1)/(3h))."]
@view means [layers=main,-centre,-data,height,means,-guide,-test] [ask="Use H=(u,2h−(u+1)/(3h)), X=(1,(3h²−1)/(2h)). Find centroids U of ACH and V of BGX. Which lies on the axis?"] [note="Average the three coordinates in each direction. U=((1+u)/3,5h/3−(1+u)/(9h)) and V=(0,(5h²−1)/(6h)). Thus V lies on the axis. To obtain the slope use 1+u=3(1+5h²)/(1+9h²)."]
@view line [layers=main,-centre,-data,-height,means,guide,-test] [ask="V=(0,(5h²−1)/(6h)). Find the slope of UV using 1+u=3(1+5h²)/(1+9h²). What normal vector has length 9h²+1?"] [note="The slope is (1+5h²)/(2h(1+u))−1/(3h)=(9h²−1)/(6h). So UV has equation (9h²−1)x−6hy+5h²−1=0. Its normal has length √((9h²−1)²+36h²)=9h²+1."]
@view check [layers=main,centre,-data,-height,means,guide,test] [ask="For UV use (9h²−1)x−6hy+5h²−1=0. At W=(−r,h) what distance do you get after dividing by 9h²+1?"] [note="Substitution gives −(9h²−1)r−h²−1=−(9h²+1)r because 1+h²=2r. Its absolute value divided by the normal length is exactly r. Thus the perpendicular foot from W lies on (BDG) and UV is tangent."]
# Two centroids in an isosceles triangle

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 5/4)
abc = polygon(A, B, C)
G = centroid(A, B, C)
D = homothety(C, G, -1)
E = intersect(circle(G, B), line(A, B), other(B))
c = segment(C, D) [color=gray]
d = segment(A, D)
e = segment(D, E)
H = orthocenter(A, D, E)
X = intersect(line(A, H), perp(C, line(B, C)))
a = segment(A, X) [color=gray]
b = segment(C, X) [color=gray]
U = centroid(A, C, H) [color=blue, layers=means]
V = centroid(B, G, X) [color=teal, layers=means]
l = line(U, V) [color=purple, layers=guide]
ω = circumcircle(B, D, G) [color=blue, layers=centre]

W = circumcenter(B, D, G) [color=orange, layers=centre]
wg = segment(W, G) [color=orange, layers=centre]
wb = segment(W, B) [color=orange, layers=centre]
claim WG = WB

aux = circle(G, B) [color=orange, dash=dashed, layers=data]
ge = segment(G, E) [color=orange, layers=data]
de = line(D, E) [color=blue, layers=data]
claim on(D, aux)
claim on(E, aux)

dh = line(D, H) [color=teal, layers=height]
ah = line(A, H) [color=teal, layers=height]
claim perpendicular(DH, AB)
claim perpendicular(AH, DE)

ach = polygon(A, C, H) [color=blue, layers=means]
bgx = polygon(B, G, X) [color=teal, layers=means]

claim tangent(l, ω)

T = foot(W, l) [color=purple, layers=test]
wt = segment(W, T) [color=purple, layers=test]
claim on(T, ω)
claim WT = WG
