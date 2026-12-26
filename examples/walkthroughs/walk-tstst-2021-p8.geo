@version 2
@writeup "## USA TSTST 2021 P8\n\nLet $ABC$ be a scalene triangle. Points $A_1, B_1$ and $C_1$ are chosen on segments $BC$, $CA$, and $AB$, respectively, such that $\\triangle A_1B_1C_1$ and $\\triangle ABC$ are similar. Let $A_2$ be the unique point on line $B_1C_1$ such that $AA_2=A_1A_2$. Points $B_2$ and $C_2$ are defined similarly. Prove that $\\triangle A_2B_2C_2$ and $\\triangle ABC$ are similar.\n"
@title "USA TSTST 2021 P8 · Iterate the similarity with a trace calculation"
@layer first [visible=true]
@layer bisectors [visible=false]
@layer result [visible=false]
@layer test [visible=false]
@layer ratios [visible=false]
@layer sides [visible=false]
@view read [layers=main,first,-bisectors,-result,-test,-ratios,-sides] [ask="Let f take A,B,C to A₁,B₁,C₁. Since A₁ lies on BC, what candidate on B₁C₁ might equal A₂?"] [note="The natural candidate is X=f(A₁). If this works cyclically, the requested triangle is simply the image under f applied twice. The points A₁,B₁,C₁ occur in the same boundary order as A,B,C, so f is direct."]
@view iterate [layers=main,first,-bisectors,-result,test,-ratios,-sides] [ask="Write f(z)=rz+t with r complex. For X=f(A₁), how do the vectors X−A₁ and X−A compare with A₁−A?"] [note="Since A₁=f(A), subtraction gives X−A₁=r(A₁−A), hence X−A=(1+r)(A₁−A). Thus the required equality is |r|=|1+r|. Sharing the factor A₁−A lets us test all three vertices at once."]
@view trace [layers=main,first,-bisectors,-result,-test,ratios,-sides] [ask="The equality |r|=|1+r| needs Re r=−1/2. Write f as a 3×3 matrix acting on (x,y,1). What is its trace?"] [note="The upper-left block is multiplication by r, with both diagonal entries equal to Re r. Translation occupies the first two positions of the last column and the last row is (0,0,1). Thus the trace is 1+2 Re r."]
@view basis [layers=main,first,-bisectors,-result,-test,-ratios,sides] [ask="The trace is 1+2 Re r. Use (A,1),(B,1),(C,1) as a basis. Why is each diagonal entry now zero?"] [note="The three vectors are independent since the triangle has positive area. The first maps to (A₁,1), a linear combination of (B,1) and (C,1) alone by the side condition. Likewise for the other columns. Trace is basis independent, so 1+2 Re r=0."]
@view identify [layers=main,first,bisectors,-result,-test,-ratios,-sides] [ask="Thus |r|=|1+r|. Why does X now have to be A₂, and which map gives the entire last triangle?"] [note="We have AX=A₁X and X lies on B₁C₁, so uniqueness gives X=A₂. The same argument at B,C gives the triangle as f²(ABC), proving similarity."]
@view check [layers=main,first,bisectors,result,-test,-ratios,-sides] [ask="The final similarity is f². As a check, what scale and direction do we expect if A₁,B₁,C₁ are all side midpoints?"] [note="The first map is a homothety of ratio −1/2 about the centroid. Its square is a positive homothety of ratio 1/4, so corresponding sides of the outer and final triangles are parallel."]
# An inscribed similar triangle and three perpendicular bisectors
# Source: https://web.evanchen.cc/exams/TSTST-2021.pdf

A = (-0.5, 6.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A_1 = on(segment(B, C), 21/50)
U = translate(A_1, A, C) [hidden]
V = translate(A_1, A, B) [hidden]
B_1 = intersect(segment(C, A), spiral(line(A, B), A_1, U, A_1, V))
C_1 = spiral(C, A, B, A_1, B_1) [label_angle=20, label_dist=10]
p = polygon(A_1, B_1, C_1) [color=blue, layers=first]
l = perp_bisector(A, A_1) [color=gray, dash=dashed, layers=bisectors]
m = perp_bisector(B, B_1) [color=gray, dash=dashed, layers=bisectors]
n = perp_bisector(C, C_1) [color=gray, dash=dashed, layers=bisectors]
A_2 = intersect(line(B_1, C_1), l) [layers=bisectors]
B_2 = intersect(line(C_1, A_1), m) [layers=bisectors]
C_2 = intersect(line(A_1, B_1), n) [layers=bisectors]
q = polygon(A_2, B_2, C_2) [color=purple, layers=result]

ax2 = segment(A, A_2) [color=orange, layers=bisectors]
a1x2 = segment(A_1, A_2) [color=orange, layers=bisectors]

X = spiral(A_1, A, B, A_1, B_1) [color=orange, layers=test]
s = segment(A, X) [color=orange, layers=test]
t = segment(A_1, X) [color=orange, layers=test]
claim AX = A_1X

r = segment(A, A_1) [color=orange, layers=ratios]
v = segment(B, B_1) [color=orange, layers=ratios]
w = segment(C, C_1) [color=orange, layers=ratios]

a = segment(B, C) [color=orange, layers=sides]
b = segment(C, A) [color=teal, layers=sides]
c = segment(A, B) [color=purple, layers=sides]
claim similar(A_2B_2C_2, ABC)
