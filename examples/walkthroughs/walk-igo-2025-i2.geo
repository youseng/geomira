@version 2
@writeup "## IGO 2025 Intermediate P2\n\nA square $ABCD$ is given. Point $E$ is the midpoint of side $BC$ and $F$ lies on the side $AB$ such that $DE \\perp EF$. Point $G$ lies inside the square such that $GF=EF$ and $GF \\perp EF$. Lines $AC,DE$ intersect at point $X$. Prove that the points $G,B,E,X$ lie on a circle.\n"
@title "IGO 2025 Intermediate P2 · Where could the circle centre be?"
@layer slope [visible=false]
@layer turn [visible=false]
@layer axis [visible=false]
@layer radii [visible=false]
@layer result [visible=false]
@view read [layers=main,-slope,-turn,-axis,-radii,-result] [ask="Use a square of side 4 with D=(0,0), C=(4,0), B=(4,4). Where is E, and what is the slope of EF?"] [note="A=(0,4) and the midpoint E=(4,2). Since DE has slope 1/2, the perpendicular EF has slope −2. The choice of four units keeps the next few coordinates integral."]
@view quarter [layers=main,slope,-turn,-axis,-radii,-result] [ask="Starting at E=(4,2), go to AB with slope −2. What are F and the vector from F to E?"] [note="The rise of two units costs one unit to the left, so F=(3,4). The vector from F to E is (1,−2). Its two quarter-turns are candidates for the vector from F to G."]
@view choose [layers=main,slope,turn,-axis,-radii,-result] [ask="The turns of (1,−2) give (−2,−1) and (2,1). Which one keeps G inside the square? Which diagonal contains G?"] [note="The first gives G=(1,3). The other would give (5,5) outside. Since 1+3=4, G is on AC. Intersecting x+y=4 and y=x/2 now gives X=(8/3,4/3)."]
@view centre [layers=main,-slope,turn,axis,-radii,-result] [ask="G=(1,3) and X=(8/3,4/3). The perpendicular bisector of BE is y=3. Where on it is a point equidistant from G and B?"] [note="For O=(t,3), equate OG²=(t−1)² and OB²=(t−4)²+1. This gives 6t=16, so O=(8/3,3). Being on the bisector of BE already ensures OE=OB."]
@view radius [layers=main,-slope,-turn,axis,radii,-result] [ask="For O=(8/3,3), G=(1,3) and X=(8/3,4/3), how can you compare OG and OX without taking square roots?"] [note="OG is horizontal with length 8/3−1=5/3. OX is vertical with length 3−4/3=5/3. Thus O is equidistant from all four points and the circle exists."]
@view check [layers=main,-slope,-turn,-axis,radii,result] [ask="The equal radii OG and OX are perpendicular. What inscribed angle does that predict at B?"] [note="The shorter arc GX measures 90°. B is on the other arc, so ∠GBX=45°. This checks the placement of the circle using an angle instead of a length."]
# A right isosceles triangle inside a square

A = (-4, 4)
B = (4, 4)
C = rotate(A, B, 90)
D = translate(A, B, C)
square = polygon(A, B, C, D)
E = midpoint(B, C) [label_angle=0]
F = intersect(segment(A, B), perp(E, line(D, E)))
G = rotate(E, F, -90)
ac = segment(A, C) [color=gray]
de = segment(D, E) [color=teal]
X = intersect(ac, de)
ef = segment(E, F) [color=blue]
gf = segment(G, F) [color=blue]
r = mark_right(D, E, F)
s = mark_right(G, F, E)
u = mark_segment(E, F)
v = mark_segment(G, F)

bf = segment(B, F) [color=orange, width=2, layers=slope]
be = segment(B, E) [color=orange, width=2, layers=slope]

efg = polygon(E, F, G) [color=blue, layers=turn]
claim collinear(A, G, C)

bis = perp_bisector(B, E) [color=orange, layers=axis]
bisG = perp_bisector(B, G) [color=purple, layers=axis]

O = circumcenter(B, E, G) [color=purple, layers=radii]
og = segment(O, G) [color=teal, layers=radii]
ox = segment(O, X) [color=teal, layers=radii]
claim OG = OX
claim perpendicular(OG, OX)

circleG = circle(O, G) [color=purple, layers=result]
bg = segment(B, G) [color=purple, layers=result]
bx = segment(B, X) [color=purple, layers=result]
claim on(X, circleG)
