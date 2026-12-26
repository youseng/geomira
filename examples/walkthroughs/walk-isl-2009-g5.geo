@version 2
@writeup "## ISL 2009 G5\n\nLet $P$ be a polygon that is convex and symmetric to some point $O$.\n\nProve that for some parallelogram $R$ satisfying $P\\subset R$ we have $\\frac{|R|}{|P|}\\le\\sqrt{2}$ where $|R|$ and $|P|$ denote the area of the sets $R$ and $P$, respectively.\n"
@title "ISL 2009 G5 · Choosing between two enclosing parallelograms"
@layer base [visible=true]
@layer alternate [visible=false]
@layer basis [visible=false]
@layer square [visible=false]
@layer diamond [visible=false]
@layer box [visible=false]
@layer corners [visible=false]
@view start [layers=main,base,-alternate,-basis,-square,-diamond,-box,-corners] [ask="Take A,B in P making the area of OAB as large as possible. Why may we use coordinates A = (1,0), B = (0,1) about O?"] [note="A maximum exists by compactness and it is positive. Choose OA and OB as a coordinate basis, sending them to the unit coordinate vectors. This invertible linear change of coordinates scales all areas by the same factor and preserves symmetry, containment and parallelograms. In the example the largest absolute determinant of two vertices is 1 in the indicated units. Bilinearity and convexity give the same bound for all pairs of points."]
@view bound [layers=main,base,-alternate,basis,-square,-diamond,-box,-corners] [ask="What does maximality say about the coordinates (x,y) of any point in P? Compare its triangles with OA and OB."] [note="Twice the normalized area of OAB is 1. With OA or OB as base and (x,y) as the third vertex, the corresponding doubles are |y| and |x|. Both are at most 1. The square |x|, |y| ≤ 1 encloses P and has area 4."]
@view inner [layers=main,base,-alternate,basis,square,diamond,-box,-corners] [ask="Symmetry supplies C = −A and D = −B. Their diamond ABCD lies in P. What second enclosure follows its four directions?"] [note="Use the smallest rectangle with sides parallel to the diamond’s sides. Write u = max(x + y) and v = max(y − x) over P. Both are at least 1, and symmetry gives the opposite extrema −u,−v. Thus the two strips |x + y| ≤ u and |y − x| ≤ v contain P."]
@view area [layers=main,base,-alternate,-basis,-square,diamond,box,-corners] [ask="The strips have widths √2u and √2v, so their rectangle has area 2uv. How can u and v also bound the area of P from below?"] [note="Choose E attaining x + y = u. Since x,y ≤ 1 and u ≥ 1, both its coordinates are nonnegative. Thus E lies in the first quadrant. Convexity includes triangle AEB, beyond the edge AB of our diamond or collapsed onto it. Its area is (u − 1)/2 by the distance to x + y = 1."]
@view wedges [layers=main,base,-alternate,-basis,-square,diamond,-box,corners] [ask="AEB contributes (u − 1)/2. How do the other three quadrants give |P| ≥ u + v?"] [note="Similarly F attaining y − x = v lies in the second quadrant and contributes (v − 1)/2 beyond BC. Use the two opposite triangles by symmetry. All four additions have disjoint interiors, so with the diamond of area 2 we get |P| ≥ 2 + (u − 1) + (v − 1) = u + v."]
@view product [layers=main,base,-alternate,-basis,square,-diamond,box,-corners] [ask="The two enclosures have areas 4 and 2uv. Compare their geometric mean with √2(u + v)."] [note="The smaller area is at most √(8uv) = √2 · 2√(uv) ≤ √2(u + v) ≤ √2|P| by AM–GM. Choose the smaller enclosure and undo the coordinate change. It becomes a parallelogram with exactly the same area ratio."]
@view check [layers=main,base,-alternate,-basis,-square,-diamond,box,corners] [ask="Here u = 1.30 and v = 1.32. Which enclosure works, and what is its area?"] [note="The example is the union of the diamond and its four added triangles, so |P| = 2.62. The square has area 4, exceeding √2 · 2.62. The rectangle has area 2 · 1.30 · 1.32 = 3.432 and meets the bound."]
@view reverse [layers=main,-base,alternate,-basis,square,-diamond,-box,-corners] [ask="Now E = (0.95,0.50) and F = (−0.95,0.50). What happens to our choice when u = v = 1.45?"] [note="The area of this polygon is 2.90 by the same triangle addition. The square fits the bound since 4 < 2.90√2. The tilted rectangle has area 2(1.45)² = 4.205 > 2.90√2. Both examples have |det(A,B)| = 1 maximal over all pairs of vertices, as direct substitution checks."]

O = (0, 0)
A = (4, 0)
B = (0, 4)
C = reflect(A, O)
D = reflect(B, O)
E = (3.2, 2) [layers=base]
F = (-1.76, 3.52) [layers=base]
E' = reflect(E, O) [label_angle=270, label_dist=9, layers=base]
F' = reflect(F, O) [label_angle=0, label_dist=9, layers=base]
P = polygon(A, E, B, F, C, E', D, F') [color=blue, layers=base]

E_2 = (3.8, 2) [label="E", layers=alternate]
F_2 = (-3.8, 2) [label="F", layers=alternate]
E_3 = reflect(E_2, O) [label="E′", layers=alternate]
F_3 = reflect(F_2, O) [label="F′", layers=alternate]
P_2 = polygon(A, E_2, B, F_2, C, E_3, D, F_3) [color=blue, layers=alternate]
R_2 = polygon((0, 5.8), (-5.8, 0), (0, -5.8), (5.8, 0)) [color=teal, width=2, layers=alternate]

oa = segment(O, A) [color=orange, layers=basis]
ob = segment(O, B) [color=orange, layers=basis]
ab = segment(A, B) [color=orange, layers=basis]

sq = polygon((4,4),(-4,4),(-4,-4),(4,-4)) [color=orange, width=2, layers=square]

inscribed = polygon(A, B, C, D) [color=purple, dash=dashed, layers=diamond]

up = parallel(E, line(A, B)) [color=teal, dash=dashed, layers=box]
vp = parallel(F, line(B, C)) [color=teal, dash=dashed, layers=box]
un = parallel(E', line(A, B)) [color=teal, dash=dashed, layers=box]
vn = parallel(F', line(B, C)) [color=teal, dash=dashed, layers=box]
R = polygon(intersect(up, vp), intersect(vp, un), intersect(un, vn), intersect(vn, up)) [color=teal, width=2, layers=box]

wed1 = polygon(A, E, B) [color=orange, layers=corners]
wed2 = polygon(B, F, C) [color=purple, layers=corners]
wed3 = polygon(C, E', D) [color=orange, layers=corners]
wed4 = polygon(D, F', A) [color=purple, layers=corners]
