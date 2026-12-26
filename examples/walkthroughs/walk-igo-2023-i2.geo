@version 2
@writeup "## IGO 2023 Intermediate P2\n\nA convex hexagon $ABCDEF$ with an interior point $P$ is given. Assume that $BCEF$ is a square and both $ABP$ and $PCD$ are right isosceles triangles with right angles at $B$ and $C$, respectively. Lines $AF$ and $DE$ intersect at $G$. Prove that $GP$ is perpendicular to $BC$.\n"
@title "IGO 2023 Intermediate P2 · Predicting where the extended sides meet"
@layer feet [visible=false]
@layer base [visible=false]
@layer top [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer height [visible=false]
@layer finish [visible=false]
@view start [layers=main,-feet,-base,-top,-left,-right,-height,-finish] [ask="Each right isosceles triangle contains a quarter-turn. What happens to the height of P when we rotate it around B and C?"] [note="Take BC horizontal and the square above it. Convexity puts A outside BF to the left, D outside CE to the right and P above BC. So the rotation at B is anticlockwise through 90° and the one at C is clockwise. The height of P becomes two horizontal lengths."]
@view feet [layers=main,feet,base,-top,-left,-right,-height,-finish] [ask="Let H,U,V be the feet of P,A,D on BC,BF,CE. Why are AU = DV = PH? How do BH and HC reappear?"] [note="The quarter-turns send the components perpendicular to BC to horizontal components of the same length. Write s = BC, h = PH, x for the signed distance from B to H toward C. Then U has height x, and V has height s−x. Convexity at F and E places A,D strictly below FE, so x < s and s−x < s. Thus 0 < x < s, with BU = BH = x and CV = HC = s−x."]
@view top [layers=main,feet,base,top,-left,-right,-height,-finish] [ask="Let K be the foot of P on FE. With BH = x, BC = s and PH = h, what are FK, KE, FU and EV?"] [note="The two projections of P are directly above one another. Thus FK = x and KE = s−x. Subtract BU and CV from the side length s to obtain FU = s−x and EV = x. Compare how far AF and DE climb above FE to reach the vertical through K."]
@view left [layers=main,feet,-base,top,left,-right,-height,-finish] [ask="FK = EV = x and KE = FU = s−x. How high above K does the extension of AF cross the vertical through K?"] [note="The left triangle AUF rises s−x on a horizontal run h. By similar right triangles, moving from F a horizontal distance FK = x toward E raises its extension by x(s−x)/h. The highlighted upper triangle shows the predicted crossing. Still check the other line independently."]
@view right [layers=main,feet,-base,top,-left,right,-height,-finish] [ask="On AF the rise to the vertical through K is x(s−x)/h. What does the same calculation from E give on DE?"] [note="Viewed from D toward E the line rises x over the horizontal run h. From E it must travel horizontally KE = s−x toward F, so the additional rise is (s−x)x/h. The heights agree, hence both extensions meet that vertical at G."]
@view finish [layers=main,-feet,-base,top,-left,-right,height,finish] [ask="G lies directly above K and P. What gave the same denominator in both height calculations? What exchanged the numerators?"] [note="Thus GP ⟂ BC. The two quarter-turns produced the equal horizontal runs h. Subtracting the rotated heights from the square side exchanged x and s−x. Those separate ingredients made the product the same from either side."]
# A square inside a convex hexagon

B = (-3, -3)
C = (3, -3)
E = rotate(B, C, -90)
F = translate(B, C, E)
P = (-1, 0)
A = rotate(P, B, 90)
D = rotate(P, C, -90)
hexagon = polygon(A, B, C, D, E, F)
bf = segment(B, F) [color=gray]
ce = segment(C, E) [color=gray]
ap = segment(A, P) [color=teal]
bp = segment(B, P) [color=teal]
cp = segment(C, P) [color=blue]
dp = segment(D, P) [color=blue]
r = mark_right(A, B, P)
s = mark_right(P, C, D)
G = intersect(line(A, F), line(D, E))
fg = segment(F, G) [color=gray, dash=dashed]
eg = segment(E, G) [color=gray, dash=dashed]
gp = segment(G, P) [color=purple, layers=finish]

U = foot(A, B, F) [color=teal, layers=feet]
V = foot(D, C, E) [color=blue, layers=feet]
au = segment(A, U) [color=teal, width=2, layers=feet]
dv = segment(D, V) [color=blue, width=2, layers=feet]

H = foot(P, B, C) [color=orange, layers=base]
ph = segment(P, H) [color=orange, width=2, layers=base]
bh = segment(B, H) [color=teal, width=3, layers=base]
hc = segment(H, C) [color=blue, width=3, layers=base]

K = foot(P, F, E) [color=purple, layers=top]
fk = segment(F, K) [color=teal, width=3, layers=top]
ke = segment(K, E) [color=blue, width=3, layers=top]
kp = segment(K, P) [color=purple, dash=dashed, layers=top]

first = polygon(A, U, F) [color=teal, layers=left]
upper = polygon(F, K, G) [color=teal, layers=left]

other = polygon(D, V, E) [color=blue, layers=right]
last = polygon(E, K, G) [color=blue, layers=right]

gk = segment(G, K) [color=purple, width=2, layers=height]
rgt = mark_right(G, K, F) [color=purple, layers=height]
