@version 2
@writeup "## IGO 2020 Intermediate P4\n\nTriangle $\\triangle ABC$ is given. An arbitrary circle with center $J$, passing through $B$ and $C$, intersects the sides $AC$ and $AB$ at $E$ and $F$, respectively. Let $X$ be a point such that triangle $\\triangle FXB$ is similar to triangle $\\triangle EJC$ (with the same order) and the points $X$ and $C$ lie on the same side of the line $AB$. Similarly, let $Y$ be a point such that triangle $\\triangle EYC$ is similar to triangle $\\triangle FJB$ (with the same order) and the points $Y$ and $B$ lie on the same side of the line $AC$. Prove that the line $XY$ passes through the orthocenter of the triangle $\\triangle ABC$.\n"
@title "IGO 2020 Intermediate P4 · Read the two isosceles triangles by projection"
@layer centers [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer alt [visible=false]
@layer goal [visible=false]
@view start [layers=main,-centers,-first,-second,-alt,-goal] [ask="Which two midpoints turn the similarity conditions into ratios of heights? Check where the centre J lies."] [note="Take U,V the midpoints of FB,EC. J lies on both perpendicular bisectors. Work first in the pictured case with J inside ∠BAC. We will test whether the side conditions guarantee this at the end."]
@view heights [layers=main,centers,first,-second,-alt,-goal] [ask="Put x = BF/2 and y = CE/2. How does similarity relate UX to VJ? Which direction is positive?"] [note="In the isosceles triangles FXB and EJC, the bases have lengths 2x and 2y. Their perpendicular heights satisfy UX = (x/y)VJ. Take heights above AB towards C and above AC towards B as positive. The sign of VJ matters in what follows."]
@view swap [layers=main,centers,-first,second,-alt,-goal] [ask="What is the partner equation for VY? What information would we lose by squaring these two equations?"] [note="VY = (y/x)UJ. Squaring cannot distinguish the two possible orientations. With J in the angle both right sides are positive, matching the prescribed sides for X and Y."]
@view project [layers=main,centers,-first,-second,-alt,-goal] [ask="Let u = AU, v = AV, c = cos A and s = sin A. By projecting AJ on AB, what is s·VJ?"] [note="On AB the projection of AV is vc, and the projection of VJ is s·VJ. The total is AU = u. Hence s·VJ = u−vc. By exchanging sides we also have s·UJ = v−uc."]
@view axis [layers=main,centers,first,-second,-alt,-goal] [ask="Let p(Z),q(Z) be signed projections of AZ on AB,AC. Can you simplify x·p(X) − y·q(X)?"] [note="We have p(X) = u and q(X) = uc+s·UX = uc+(x/y)(u−vc). Thus x·p(X)−y·q(X) = c(xv−yu). This linear equation describes a fixed line because the two projection directions are independent."]
@view reverse [layers=main,centers,-first,second,-alt,-goal] [ask="Using q(Y) = v and p(Y) = vc+s·VY, which line does Y lie on?"] [note="Substitution gives x·p(Y)−y·q(Y) = xvc+y(v−uc)−yv = c(xv−yu). Since X and Y are distinct in this case, the line defined by the projection equation is XY."]
@view goal [layers=main,-centers,-first,-second,alt,goal] [ask="Where do the altitudes put p(H) and q(H) for the orthocentre H? Use AB = u+x and AC = v+y."] [note="CH ⟂ AB gives p(H) = AC·c. Similarly q(H) = AB·c. Hence x·p(H)−y·q(H) = c[x(v+y)−y(u+x)] = c(xv−yu). This places H on XY."]
@view scope [layers=main,centers,first,second,-alt,goal] [ask="Can J be outside the angle? Which step would fail if “same order” only matches the vertices?"] [note="Yes. For A = (0,0), B = (1,0), C = (12/5,9/5), F = (1/2,0), E = C/18, the power products agree. J = (3/4,59/36) gives signed VJ = −31/36. The specified sides then force X = (3/4,31/204), Y = (1231/180,−3499/540). With H = (12/5,−28/15), det(X−H,Y−H) = −1457/1080. The unrestricted reading is false. The pictured configuration or signed heights as above are essential."]
# Two similar triangles on chords through the base vertices

B = (-4, 0)
C = (4, 0)
A = (-1.5, 5.3)
abc = polygon(A, B, C)
J = on(perp_bisector(B, C), -7/80)
ω = circle(J, B) [color=gray]
E = intersect(ω, segment(A, C), other(C))
F = intersect(ω, segment(A, B), other(B))
r = dist(F, B) * dist(E, J)/dist(E, C)
s = dist(E, C) * dist(F, J)/dist(F, B)
X = intersect(circle(F, r), perp_bisector(F, B), same_side(C, line(A, B)))
Y = intersect(circle(E, s), perp_bisector(E, C), same_side(B, line(A, C)))
u = polygon(F, X, B) [color=teal, layers=first]
v = polygon(E, J, C) [color=teal, layers=first]
w = polygon(E, Y, C) [color=blue, layers=second]
z = polygon(F, J, B) [color=blue, layers=second]
H = orthocenter(A, B, C) [layers=goal]
xy = line(X, Y) [color=purple, layers=goal]

U = midpoint(F, B) [color=orange, layers=centers]
V = midpoint(E, C) [color=orange, layers=centers]
ju = segment(J, U) [color=orange, layers=centers]
jv = segment(J, V) [color=orange, layers=centers]

sUX = segment(U, X) [color=teal, layers=first]

sVY = segment(V, Y) [color=blue, layers=second]

sCH = segment(C, H) [color=orange, dash=dashed, layers=alt]
sBH = segment(B, H) [color=orange, dash=dashed, layers=alt]

claim on(H, xy)
