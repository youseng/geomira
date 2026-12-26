@version 2
@writeup "## China TST 2024 P2\n\nIn an acute triangle $ABC$, $\\angle A > \\angle B > \\angle C$. Triangles $AC_1B$ and $CB_1A$ are isosceles triangles such that triangles $AC_1B$ and $CB_1A$ are directly similar. Let the lines $BB_1$ and $CC_1$ intersect at $T$. Prove that if all the points mentioned are distinct, then $\\angle ATC$ is not a right angle.\n"
@title "China TST 2024 P2 · Testing the right angle by projection"
@layer bounds [visible=false]
@layer test [visible=false]
@layer join [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-bounds,-test,-join,-goal] [ask="Take the marked equal sides, with apexes C₁ and B₁. For A = 0, B = 1 and C = x+iy, what bounds follow from the angle order?"] [note="Reflect if necessary to make y > 0. Since A is acute, x > 0. We have BC > AC > AB, giving x < 1/2 after squaring the first inequality, and r² = x²+y² > 1 from the second. We will need both strict bounds."]
@view step_2 [layers=main,bounds,-test,-join,-goal] [ask="Write C₁ = 1/2+it using the perpendicular bisector. What is B₁ by direct similarity?"] [note="The similarity takes A to C, B to A and C₁ to B₁. Its formula is z ↦ (1−z)(x+iy). Thus B₁ = (x/2+ty, y/2−tx). We can now test the proposed right angle without solving for T."]
@view step_3 [layers=main,bounds,test,-join,-goal] [ask="Let F be the projection of A on CC₁. With d = x−1/2, e = y−t and L = d²+e², what are its coordinates?"] [note="The line has normal (e,−d) and equation eX−dY = xe−yd. Hence F = (xe−yd)(e,−d)/L. The right angle would require T = F. We have L > 0 from distinctness."]
@view step_4 [layers=main,-bounds,test,join,-goal] [ask="For F to lie on BB₁, the cross product of F−B and B₁−B must vanish. What happens when we multiply by 8L?"] [note="Write h = xe−yd. The product becomes 8[(he−L)(y/2−tx)+hd(x/2+ty−1)]. Insert d,e and collect powers of t. It factors as (2tx−y)[4(1−x)t²−4yt+2r²+x−1]. If the first factor vanishes then A,C,C₁ are collinear and F = A, contradicting T ≠ A."]
@view step_5 [layers=main,bounds,-test,join,-goal] [ask="Complete the square in the second factor. Why is its minimum positive?"] [note="The minimum occurs at t = y/[2(1−x)]. Its value is 2r²+x−1−y²/(1−x) = (1−2x)(r²−1)/(1−x), strictly positive by both angle inequalities. Thus F cannot be the distinct intersection T."]
@view step_6 [layers=main,-bounds,test,-join,goal] [ask="Where did the apex convention matter? Would any two directly similar isosceles triangles suffice?"] [note="The mark C₁A = C₁B was needed for the real part 1/2. With unrestricted apexes the assertion could fail. Take A=0, B=1, C=(16+72i)/55 and C₁=(32−40i)/41. Then BC₁=AB and B₁=(1−C₁)C=(−2736+1288i)/2255 gives AB₁=AC. These distinct points satisfy the acute angle order, but T=(112+24i)/205 lies on both lines and T·(T−C)=0 in real coordinates. The intended equalities are those marked here."]
# Two directly similar isosceles triangles
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.1.2
# Day 1, Problem 2.

A = (-1, 5.3)
B = (-4, 0)
C = (4.2, 0)
abc = polygon(A, B, C)
M = midpoint(A, B) [hidden]
C_1 = homothety(rotate(A, M, 90), M, 7/10) [color=blue]
B_1 = spiral(C_1, A, B, C, A) [color=teal]
acb = polygon(A, C_1, B) [color=blue]
cba = polygon(C, B_1, A) [color=teal]
u = mark_segment(A, C_1) [color=blue]
v = mark_segment(C_1, B) [color=blue]
w = mark_segment(C, B_1, 2) [color=teal]
x = mark_segment(B_1, A, 2) [color=teal]
T = intersect(line(B, B_1), line(C, C_1)) [color=purple]
bb = segment(B, B_1)
cc = segment(C, C_1)
at = segment(A, T) [color=purple]
α = mark_angle(A, T, C) [color=purple]

axis = perp_bisector(A, B) [color=orange, dash=dashed, layers=bounds]
base_AB = segment(A, B) [color=orange, layers=bounds]

F = foot(A, C, C_1) [color=orange, layers=test]
perp_AF = segment(A, F) [color=orange, layers=test]
perp_CF = segment(C, F) [color=orange, layers=test]
r_AFC = mark_right(A, F, C) [color=teal, layers=test]

cross_BB_1 = segment(B, B_1) [color=purple, layers=join]
cross_BF = segment(B, F) [color=purple, layers=join]

ang_AT = segment(A, T) [color=purple, layers=goal]
ang_CT = segment(C, T) [color=purple, layers=goal]
