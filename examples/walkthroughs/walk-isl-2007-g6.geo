@version 2
@writeup "## ISL 2007 G6\n\nDetermine the smallest positive real number $k$ with the following property. Let $ABCD$ be a convex quadrilateral, and let points $A_1$, $B_1$, $C_1$ and $D_1$ lie on sides $AB$, $BC$, $CD$ and $DA$, respectively. Consider the areas of triangles $AA_1D_1$, $BB_1A_1$, $CC_1B_1$, and $DD_1C_1$; let $S$ be the sum of the two smallest ones, and let $S_1$ be the area of quadrilateral $A_1B_1C_1D_1$. Then we always have $kS_1\\ge S$.\n"
@title "ISL 2007 G6 · Fitting an inner triangle inside three larger corners"
@layer caseA [visible=true]
@layer split [visible=false]
@layer lift [visible=false]
@layer compare [visible=false]
@layer middle [visible=false]
@layer caseB [visible=false]
@layer limit [visible=false]
@view split [layers=main,caseA,-split,-lift,-compare,-middle,-caseB,-limit] [ask="Call the corner areas a, b, c, d in order. After a split along A₁C₁, which two corners border triangle A₁B₁C₁?"] [note="Compare it with corners B and C, whose areas we call b and c. If the piece is at least min(b,c) and the other piece at least min(d,a), their sum is at least the sum S of the two smallest corners. Call a piece small if it falls below both adjacent corners. Assume side points are interior for now."]
@view two [layers=main,caseA,split,-lift,-compare,-middle,-caseB,-limit] [ask="If S₁ < S, each diagonal gives a piece below both adjacent corners. Why can we relabel so X = [A₁B₁C₁] < min(a,b,c)?"] [note="The two small pieces from different diagonals share a side. Name them X = [A₁B₁C₁] and Y = [D₁A₁B₁], reversing the labelling if needed so X ≤ Y. Then X < b,c and Y < a,b. We will make X the inner triangle of a larger triangle with all three corner areas greater than X."]
@view outside [layers=main,caseA,-split,lift,-compare,-middle,-caseB,-limit] [ask="Now X < a,b,c. Choose K beyond A on BA and L beyond C on BC with C₁ on KL. Which two corners of KBL already exceed X?"] [note="The corner at B is b. The corner at L has base LB₁ longer than CB₁ and the same height from C₁, so exceeds c. At K we need [KA₁C₁] > X. Compare with a = [AA₁D₁] using heights above AB."]
@view height [layers=main,caseA,-split,lift,compare,-middle,-caseB,-limit] [ask="B and L work. If C₁ is at least as high above AB as D₁, take KL ∥ AC. If lower, how can we enlarge the corner at K?"] [note="Since D is across AC from B, the parallel gives K and L beyond A and C. Here KA₁ > AA₁, so height at least that of D₁ suffices since a > X. Otherwise D is higher than D₁ and C₁ is higher than C, since C₁ lies on CD. Move K far out along BA. Line KC₁ tends to the parallel to AB through C₁, so meets BC beyond C with C₁ between K and L, while [KA₁C₁] grows without bound."]
@view lemma [layers=main,caseA,-split,lift,-compare,-middle,-caseB,-limit] [ask="All three corners would exceed X. Set x = KA₁/KB, y = BB₁/BL, z = LC₁/LK. What fraction t of KBL is the inner triangle?"] [note="Let x = KA₁/KB, y = BB₁/BL and z = LC₁/LK. At K, B, L the fractions are x(1 − z), y(1 − x), z(1 − y). Subtracting their sum from 1 gives the inner fraction t = xyz + (1 − x)(1 − y)(1 − z)."]
@view mixed [layers=main,caseA,-split,lift,-compare,middle,-caseB,-limit] [ask="If x ≤ ½ ≤ z, compare t = xyz + (1 − y)(1 − x)(1 − z) with the corner x(1 − z). What if x, y, z all lie on one side of ½?"] [note="Both xz and (1 − x)(1 − z) are at least x(1 − z), so t is too. Cycle the names for any fractions on opposite sides of ½. If all lie on one side, put u = x − ½, v = y − ½, w = z − ½. Expanding gives t = ¼ + uv + vw + wu ≥ ¼. After cycling so x ≤ z, the corner x(1 − z) ≤ x(1 − x) ≤ ¼."]
@view sharp [layers=main,-caseA,-split,-lift,-compare,-middle,caseB,-limit] [ask="So X cannot be below all three corners, and S₁ ≥ S. To test sharpness, let D, C₁ and D₁ approach the midpoint M of AC. What happens?"] [note="Take A₁ and B₁ as midpoints. Let D approach M along BM from beyond M and keep C₁, D₁ interior on their sides while approaching D. The corner at D tends to zero. The other three corners and the inner quadrilateral approach the four triangles cut out by the midlines of ABC, each of area [ABC]/4."]
@view check [layers=main,-caseA,-split,-lift,-compare,-middle,caseB,limit] [ask="Both S and S₁ approach [ABC]/4. Why does this rule out every k < 1 even though the limiting shape is degenerate?"] [note="The ratio S/S₁ tends to 1 along valid convex quadrilaterals, so for each smaller k it eventually exceeds k. The upper bound also extends to any allowed endpoints by continuity of areas and of the minimum of the six pair sums. Hence the least constant is 1."]
# Four corner triangles and an inscribed quadrilateral

A = (-5, 1)
B = (0, -4)
C = (5, 1)
D = (-0.7, 2.7) [layers=caseA]
q = polygon(A, B, C, D) [layers=caseA]
# Set A₁ and B₁ back to the midpoints before the limiting example.
A_1 = on(segment(A, B), 1/2)
B_1 = on(segment(B, C), 1/2)
C_1 = on(segment(C, D), 0.61) [layers=caseA]
D_1 = on(segment(D, A), 0.25) [layers=caseA]
u = polygon(A_1, B_1, C_1, D_1) [color=teal, layers=caseA]

ac = segment(A_1, C_1) [color=orange, layers=split]
bd = segment(B_1, D_1) [color=purple, layers=split]
x1 = polygon(A_1, B_1, C_1) [color=orange, layers=split]

K = intersect(line(B, A), parallel(C_1, line(A, C))) [layers=lift]
L = intersect(line(B, C), parallel(C_1, line(A, C))) [layers=lift]
outerK = polygon(K, B, L) [color=purple, layers=lift]
x2 = polygon(A_1, B_1, C_1) [color=orange, layers=lift]

a1 = polygon(A, A_1, D_1) [color=purple, layers=compare]
k1 = polygon(K, A_1, C_1) [color=orange, layers=compare]
dh = segment(D_1, foot(D_1, A, B)) [color=purple, layers=compare]
ch = segment(C_1, foot(C_1, A, B)) [color=orange, layers=compare]

md = polygon(midpoint(K, B), midpoint(B, L), midpoint(L, K)) [color=gray, dash=dashed, layers=middle]

M = midpoint(A, C) [label_angle=259, label_dist=8, layers=caseB]
D_2 = divide(B, M, 1.17) [label="D", layers=caseB]
C_2 = divide(C, D_2, 0.85) [label="C₁", label_angle=30, label_dist=9, layers=caseB]
D_3 = divide(D_2, A, 0.15) [label="D₁", layers=caseB]
quad = polygon(A, B, C, D_2) [layers=caseB]
inner = polygon(A_1, B_1, C_2, D_3) [color=teal, layers=caseB]
bm = segment(B, D_2) [color=gray, dash=dashed, layers=caseB]

acb = polygon(A, B, C) [color=gray, layers=limit]
med = polygon(A_1, B_1, M) [color=orange, layers=limit]

# Keep the four outer vertices in convex order. Compare all pairings without fixing the two winners.
# The smaller of x,y is half their sum minus half their absolute difference.
command lesser(x: number, y: number)
  result m = (x+y-sqrt((x-y)*(x-y)))/2
end
a = otherwise(area(polygon(A, A_1, D_1)), 0)
b = otherwise(area(polygon(B, B_1, A_1)), 0)
c = otherwise(area(polygon(C, C_1, B_1)), 0)
d = otherwise(area(polygon(D, D_1, C_1)), 0)
# The two smallest corners can both be in one pair, or one in each pair.
S = lesser(lesser(a+b, c+d), lesser(a,b)+lesser(c,d))
S_1 = area(u)
