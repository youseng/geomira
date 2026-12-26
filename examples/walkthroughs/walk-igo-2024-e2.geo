@version 2
@writeup "## IGO 2024 Elementary P2\n\n$ABCD$ is a square with side length 20. A light beam is radiated from $A$ and intersects sides $BC,CD,DA$ respectively and reaches the midpoint of side $AB$. What is the length of the path that the beam has taken?\n"
@title "IGO 2024 Elementary P2 · Unfold the last bounce first"
@layer first [visible=false]
@layer second [visible=false]
@layer third [visible=false]
@view read [layers=main,-first,-second,-third] [viewport=0,0,11] [frame=370,425] [ask="Call the bounces X,Y,Z and the midpoint M. Which point can you reflect so that YZ and ZM turn into one straight segment?"] [note="Reflect the endpoint M across the last mirror DA to U. The angles of incidence and reflection are equal, so Y,Z,U are collinear with Z in the middle. Since ZM=ZU, the broken tail YZ+ZM has length YU."]
@view last [layers=main,first,-second,-third] [viewport=-5,0,9] [frame=370,425] [ask="Set A=(0,0), B=(20,0), D=(0,20). Where does M=(10,0) reflect in DA to give U? Which mirror now comes last?"] [note="Reflecting in the vertical axis sends M to U=(−10,0). The remaining broken path is A,X,Y,U, so the final mirror is CD, the line of height 20. Reflect U across that line."]
@view next [layers=main,first,second,-third] [viewport=-5,10,6.3] [frame=370,425] [ask="U=(−10,0) reflects to V=(−10,40). Why is XY+YU=XV, and what is the only bounce left?"] [note="Z lies on YU, so the direction out of Y has been preserved. Reflecting the new end across CD puts X,Y,V on one line and preserves the distance from Y. This leaves A,X,V with the single bounce X on BC."]
@view straight [layers=main,-first,second,third] [ask="Reflect V=(−10,40) across x=20. What point W do you get, and how long is AW?"] [note="W=(50,40), and A,X,W are collinear by the same law of reflection. The full length is AW=√(50²+40²)=10√41. Each unfolding preserved length, so there is no need to add the four individual distances."]
@view check [layers=main,-first,-second,third] [ask="AW has length 10√41 and slope 4/5. After folding back, where do its three bounces land? Are they on the required sides?"] [note="At x=20 we get X=(20,16). Reversing horizontal direction gives Y=(15,20). Reversing vertical direction gives Z=(0,8). One more horizontal reversal lands at (10,0). All three bounces are interior to the prescribed sides."]
# A light path with three reflections

A = (-10, -10)
B = on(circle(A, 20), 0)
C = rotate(A, B, -90)
D = translate(A, B, C)
square = polygon(A, B, C, D)
M = midpoint(A, B)
U = reflect(M, line(D, A)) [color=orange, layers=first]
V = reflect(U, line(C, D)) [color=teal, layers=second]
W = reflect(V, line(B, C)) [color=purple, layers=third]
X = intersect(ray(A, W), segment(B, C))
Y = intersect(ray(X, V), segment(C, D))
Z = intersect(ray(Y, U), segment(D, A))
ax = segment(A, X) [color=blue]
xy = segment(X, Y) [color=blue]
yz = segment(Y, Z) [color=blue]
zm = segment(Z, M) [color=blue]
m = mark_segment(A, M)
n = mark_segment(M, B)

yu = segment(Y, U) [color=orange, width=2, layers=first]
zu = segment(Z, U) [color=orange, width=2, layers=first]
claim collinear(Y, Z, U)
claim ZM = ZU

xv = segment(X, V) [color=teal, width=2, layers=second]
claim collinear(X, Y, V)
claim YU = YV

aw = segment(A, W) [color=purple, width=2, layers=third]
claim collinear(A, X, W)
claim XV = XW
