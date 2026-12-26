@version 2
@writeup "## EGMO 2016 P2\n\nLet $ABCD$ be a cyclic quadrilateral, and let diagonals $AC$ and $BD$ intersect at $X$. Let $C_{1}, D_{1}$ and $M$ be the midpoints of segments $CX$, $DX$ and $CD$, respectively. Lines $AD_{1}$ and $BC_{1}$ intersect at $Y$, and line $MY$ intersects diagonals $AC$ and $BD$ at different points $E$ and $F$, respectively. Prove that line $XY$ is tangent to the circle through $E, F$ and $X$.\n"
@title "EGMO 2016 P2 · Swapping components along the diagonals"
@layer axis [visible=false]
@layer basis [visible=false]
@layer pair [visible=false]
@layer swap [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-axis,-basis,-pair,-swap,-goal] [ask="The tangent–chord theorem suggests ∠YXE = ∠XFE. Which reflection would make this automatic?"] [note="Use directed angles modulo 180°. The first turn is from XY to XC, and the second from XD to MY. Reflection in the bisector of CXD swaps XC and XD and reverses turns. It will suffice to show that the reflected direction of XY is parallel to MY."]
@view step_2 [layers=main,axis,-basis,-pair,-swap,-goal] [ask="Let u,v be unit vectors along XC,XD. Write XY = x u + y v in vectors. How does the reflection act on these components?"] [note="Because both basis vectors have unit length, reflection swaps them. Thus the image direction is y u + x v. Write a,b,c,d for XA,XB,XC,XD. The components of M relative to X are (c/2,d/2), so we want (x − c/2,y − d/2) proportional to (y,x)."]
@view step_3 [layers=main,-axis,basis,-pair,-swap,-goal] [ask="The coordinates of A and D₁ are (−a,0) and (0,d/2). What equation does Y on AD₁ satisfy?"] [note="Parameterise the line by (−a,0) + t(a,d/2). Then x = a(t − 1) and y = td/2, so y − d/2 = dx/(2a). This works even for points on an extension. It leaves the other component to the second line."]
@view step_4 [layers=main,-axis,basis,pair,-swap,-goal] [ask="We have y − d/2 = dx/(2a). What does the line through B = (0,−b) and C₁ = (c/2,0) give?"] [note="Exactly the same calculation gives x − c/2 = cy/(2b). The two coefficients we must compare are therefore d/(2a) and c/(2b). This is where cyclicity enters."]
@view step_5 [layers=main,-axis,-basis,pair,swap,-goal] [ask="Since ac = bd, why is the vector MY a positive multiple of the reflection of XY?"] [note="The intersecting chords give XA·XC = XB·XD, so d/(2a) = c/(2b) = k > 0. Hence MY = k(y u + x v). This is the component swap we set out to establish."]
@view step_6 [layers=main,axis,-basis,-pair,swap,goal] [ask="Reflection takes the direction XY to MY and XC to XD. Which angle equality now gives tangency?"] [note="Reversing the order of the reflected lines gives (XY,XC) = (XD,MY). Thus ∠YXE = ∠XFE modulo 180°, exactly the converse tangent–chord theorem for the circle XEF. Equal unit lengths for the two basis directions were essential to the swap."]
# The line through the two intersections

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=gray]
A = on(Γ, 26)
B = on(Γ, 81)
C = on(Γ, 153)
D = on(Γ, 229)
q = polygon(A, B, C, D)
u = segment(A, C)
v = segment(B, D)
X = intersect(u, v)
C_1 = midpoint(C, X) [label_angle=270, label_dist=7]
D_1 = midpoint(D, X)
M = midpoint(C, D) [label_angle=340]
Y = intersect(line(A, D_1), line(B, C_1))
g = segment(A, Y) [color=purple]
h = segment(B, Y) [color=purple]
E = intersect(line(M, Y), u)
F = intersect(line(M, Y), v)
s = segment(Y, E) [color=gray]
ω = circumcircle(E, F, X) [color=blue, layers=goal]
l = segment(X, Y) [color=teal]

bis = bisector(C, X, D) [color=orange, dash=dashed, layers=axis]

S = intersect(line(X, C), parallel(Y, line(X, D))) [color=orange, layers=basis]
T = intersect(line(X, D), parallel(Y, line(X, C))) [color=teal, layers=basis]
base_XS = segment(X, S) [color=orange, layers=basis]
base_SY = segment(S, Y) [color=orange, layers=basis]
base_YT = segment(Y, T) [color=orange, layers=basis]
base_TX = segment(T, X) [color=orange, layers=basis]

ax_XD = segment(X, D) [color=teal, layers=pair]
ax_XC = segment(X, C) [color=teal, layers=pair]

turned = reflect(line(X, Y), bis) [color=orange, dash=dashed, layers=swap]
turn_MY = segment(M, Y) [color=purple, layers=swap]
turn_XY = segment(X, Y) [color=purple, layers=swap]

end_XE = segment(X, E) [color=orange, layers=goal]
end_FE = segment(F, E) [color=orange, layers=goal]
