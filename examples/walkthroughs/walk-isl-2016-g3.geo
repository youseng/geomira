@version 2
@writeup "## ISL 2016 G3\n\nLet $B=(-1,0)$ and $C=(1,0)$ be fixed points on the coordinate plane. A nonempty, bounded subset $S$ of the plane is said to be nice if\n\n(i) there is a point $T$ in $S$ such that for every point $Q$ in $S$, the segment $TQ$ lies entirely in $S$; and\n\n(ii) for any triangle $P_1P_2P_3$, there exists a unique point $A$ in $S$ and a permutation $\\sigma$ of the indices $\\{1,2,3\\}$ for which triangles $ABC$ and $P_{\\sigma(1)}P_{\\sigma(2)}P_{\\sigma(3)}$ are similar.\n\nProve that there exist two distinct nice subsets $S$ and $S'$ of the set $\\{(x,y):x\\ge0,y\\ge0\\}$ such that if $A\\in S$ and $A'\\in S'$ are the unique choices of points in (ii), then the product $BA\\cdot BA'$ is a constant independent of the triangle $P_1P_2P_3$.\n"
@title "ISL 2016 G3 · Choosing two scales for a fixed base"
@layer base [locked]
@layer first [visible=false]
@layer second [visible=false]
@layer small [visible=false]
@layer large [visible=false]
@layer star [visible=false]
@view step_1 [layers=main,base,-first,-second,-small,-large,-star] [ask="Sort the side lengths of the input triangle as a ≥ b ≥ c. How could we force BA and BA′ to have constant product?"] [note="Assign BC = 2 first to the longest side a, then to the middle side b. Assign BA to b and BA′ to a. The two scales would give BA = 2b/a and BA′ = 2a/b, whose product is 4. Now turn these two assignments into fixed regions that work for every input."]
@view step_2 [layers=main,base,first,-second,-small,-large,-star] [ask="For the first assignment we want BC ≥ BA ≥ CA. If A = (x,y), which inequality gives x ≥ 0?"] [note="Subtract squared distances to find BA² − CA² = (x + 1)² − (x − 1)² = 4x. Thus BA ≥ CA is exactly x ≥ 0. The condition BA ≤ BC is the disk of radius 2 centered at B. Restrict to y > 0 to avoid collinear triples."]
@view step_3 [layers=main,base,first,-second,small,-large,-star] [ask="Take S where x ≥ 0, y > 0 and BA ≤ 2. Why does it contain one representative of each triangle and satisfy (i)?"] [note="With BC corresponding to a, the other two distances are forced to be BA = 2b/a and CA = 2c/a. They determine a unique point above BC by side–side–side congruence, and its distance order puts it in S. The disk and both half-planes are convex. Hence their intersection is bounded, nonempty and convex, so every point of S can serve as T."]
@view step_4 [layers=main,base,-first,second,small,-large,-star] [ask="Now BC represents b. To enforce BA′ ≥ BC ≥ CA′, which side of each radius-two circle should S′ retain?"] [note="Keep points above BC with x ≥ 0, at least 2 from B and at most 2 from C. Thus S′ lies outside or on the blue circle and inside or on the teal one. For each triangle the forced distances BA′ = 2a/b and CA′ = 2c/b again give exactly one point above BC. Equal side lengths may give more than one labeling, but the point is still unique."]
@view step_5 [layers=main,base,-first,second,small,large,-star] [ask="S′ is bounded by the disk about C. Try T = (1,2). For Q in S′, why does TQ stay in this disk and in the quadrant?"] [note="T belongs to S′ since CT = 2 and BT > 2. A disk and both half-planes are convex, so their constraints persist along TQ. The only concern is the removed interior of the blue circle. The position of T directly over C suggests splitting at x = 1."]
@view step_6 [layers=main,base,-first,-second,small,large,star] [ask="If Q = (x,y) is in S′, why is every point of TQ at least 2 from B? Consider x ≥ 1 and x ≤ 1 separately."] [note="For x ≥ 1 the whole segment has first coordinate at least 1, already a horizontal distance of 2 from B. For x ≤ 1, also y ≤ 2 by the disk about C. Moving from Q to T increases or preserves both coordinates. Hence distance to B cannot decrease below BQ ≥ 2. This establishes the segment property. The displayed segment uses an example Q in S′."]
@view step_7 [layers=main,base,first,second,small,large,-star] [ask="Why are the regions distinct? Check BA·BA′ and explain what happens if the two largest sides tie."] [note="The point (1,2) lies in S′ and outside S. Since BC = 2, the product is (2b/a)(2a/b) = 4. When a = b the same side data give the same point in both sets, on the shared boundary BA = 2. This causes no ambiguity within either set."]

B = (-1, 0) [layers=base]
C = (1, 0) [layers=base]
x = line(B, C) [color=gray]
y = perp_bisector(B, C) [color=gray]
P_1 = (6.5, 0.5)
P_2 = (3.5, -1.5)
P_3 = (6.5, -1.5)
p = polygon(P_1, P_2, P_3) [color=teal]
command larger(x: number, y: number)
  result m = (x + y + sqrt((x - y)*(x - y))) / 2
end

u = dist(P_1, P_2)
v = dist(P_1, P_3)
w = dist(P_2, P_3)
a = larger(larger(u, v), w)
c = -larger(larger(-u, -v), -w)
b = u + v + w - a - c
A = intersect(circle(B, 2*b/a), circle(C, 2*c/a), same_side((0, 2), x)) [color=blue, label_angle=255, label_dist=8, layers=first]
K = intersect(circle(B, 2*a/b), circle(C, 2*c/b), same_side((0, 2), x)) [color=teal, label="A′", label_angle=0, label_dist=8, layers=second]
k = polygon(K, B, C) [color=teal, layers=second]
q = polygon(A, B, C) [color=blue, layers=first]

U = rotate(C, B, 60) [color=blue, label_angle=180, label_dist=8, layers=small]
inner = arc(U, (sqrt(3) - 1, 1), C) [color=blue, layers=small]
leftEdge = segment((0, 0), U) [color=blue, layers=small]
lowEdge = segment((0, 0), C) [color=blue, dash=dashed, layers=small]

T = translate(C, B, rotate(C, B, 90)) [color=teal, label_angle=50, label_dist=8, layers=large]
R = reflect(B, C) [color=teal, layers=large]
outer = arc(U, T, R) [color=teal, layers=large]
lowEdge2 = segment(C, R) [color=teal, dash=dashed, layers=large]

Q = (0.6, 1.3) [color=orange, label_angle=0, label_dist=8, layers=star]
tq = segment(T, Q) [color=orange, layers=star]
bq = segment(B, Q) [color=orange, layers=star]
