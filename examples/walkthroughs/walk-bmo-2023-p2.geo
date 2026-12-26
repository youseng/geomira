@version 2
@writeup "## BMO 2023 P2\n\nIn triangle $ABC$, the incircle touches sides $BC,CA,AB$ at $D,E,F$ respectively. Assume there exists a point $X$ on the line $EF$ such that\n\n$$\\angle{XBC} = \\angle{XCB} = 45^{\\circ}.$$\n\nLet $M$ be the midpoint of the arc $BC$ on the circumcircle of $ABC$ not containing $A$. Prove that the line $MD$ passes through $E$ or $F$.\n"
@title "BMO 2023 P2 · A contact chord forces a right angle"
@layer radius [visible=false]
@layer chord [visible=false]
@layer legs [visible=false]
@layer arc [visible=false]
@layer answer [visible=false]
@view start [layers=main,-radius,-chord,-legs,-arc,-answer] [ask="Put D at the origin with I = (0,1), B = (−u,0), C = (v,0) and A above BC. What are the two possible positions of X?"] [note="The equal angles make BX and CX the legs of an isosceles right triangle. Its right vertex X has abscissa (v−u)/2 and height ε(u+v)/2, where ε = 1 or −1. Keep both signs until the contact condition decides."]
@view contacts [layers=main,radius,-chord,-legs,-arc,-answer] [ask="Find F = (x,y) without knowing A. How do IF ⟂ BF and IF = 1 simplify together?"] [note="Since (F−I)·(F−B) = 0 and |F−I|² = 1, we have (F−I)·(B−I) = 1. Thus y = −ux. Substitution in x²+(y−1)² = 1 gives the second point after D as F = (−2u,2u²)/(1+u²). Likewise E = (2v,2v²)/(1+v²)."]
@view chord [layers=main,radius,chord,-legs,-arc,-answer] [ask="Check that EF has equation (u−v)x+(uv+1)y = 2uv. Which sign for the height of X is possible?"] [note="Both coordinates from the previous step satisfy this equation. At X it becomes −(u−v)²+ε(uv+1)(u+v) = 4uv. The right side after adding (u−v)² is (u+v)². Since u,v > 0, we must have ε = 1 and uv+1 = u+v."]
@view factor [layers=main,-radius,-chord,legs,-arc,-answer] [ask="The last equation says (u−1)(v−1) = 0. If u = 1, which angle of ABC is right?"] [note="Then BD = ID = 1, so ∠DBI = 45°. As BI bisects ∠ABC, we get a right angle at B. Also v > 1 since the other base angle is acute. If v = 1, interchange B and C."]
@view arc [layers=main,-radius,-chord,legs,arc,-answer] [ask="With B right, AC is a diameter. Where is M in terms of u = 1 and v? Use the height of the circumcenter O."] [note="The center O is the midpoint of AC, with abscissa (v−1)/2 and height AB/2. M is directly below O by the radius AC/2. Equal tangent lengths from A give AB−AC = BD−DC = 1−v. Hence M = ((v−1)/2,(1−v)/2)."]
@view finish [layers=main,-radius,-chord,-legs,arc,answer] [ask="Since F = (−1,1), what does the slope of DM tell you? What if the right angle was at C?"] [note="Both DF and DM lie on y = −x. Thus MD passes through F when B is right. Exchanging B and C also swaps E and F, so MD passes through E when C is right. The factorization shows these are the only two possibilities."]
# The contact chord and an arc midpoint

B = (-4, 0)
C = (4, 0)
A = (-4, 6)
abc = polygon(A, B, C)
I = incenter(A, B, C) [color=teal]
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
ω = circle(I, D) [color=teal]
X = intersect(line(E, F), perp_bisector(B, C))

s = line(E, F) [color=gray]
x = segment(B, X) [color=gray]
y = segment(C, X) [color=gray]
Γ = circumcircle(A, B, C) [color=blue]
M = intersect(Γ, perp_bisector(B, C), opposite_side(A, line(B, C)))
l = line(M, D) [color=purple, layers=answer]

if1 = segment(I, F) [color=orange, layers=radius]
ie1 = segment(I, E) [color=orange, layers=radius]
id1 = segment(I, D) [color=orange, layers=radius]

df = segment(D, F) [color=blue, layers=chord]
de = segment(D, E) [color=blue, layers=chord]

bi = segment(B, I) [color=orange, layers=legs]
id2 = segment(I, D) [color=orange, layers=legs]
r = mark_right(A, B, C) [color=purple, layers=legs]

O = midpoint(A, C) [color=orange, layers=arc]
oc = segment(A, C) [color=orange, width=2, layers=arc]
om = segment(O, M) [color=orange, layers=arc]
