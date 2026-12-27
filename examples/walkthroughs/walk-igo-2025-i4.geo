@version 2
@writeup "## IGO 2025 Intermediate P4\n\nIn the convex hexagon $ABCYXD$ we have\n\n$$\n\\begin{gathered}\n\\angle ACY = \\angle BDX = 90^\\circ \\\\\n\\angle BAC = 2\\angle CAY,\\quad \\angle ABD = 2\\angle DBX \\\\\nXY = DX + CY\n\\end{gathered}\n$$\n\nProve that\n\n$$\n\\sqrt{(CD-DX)(CD-CY)} \\le \\frac{AC+BD-AB}{2}\n$$\n"
@title "IGO 2025 Intermediate P4 · Turn two half-angles into a horizontal distance"
@layer reflected [visible=false]
@layer feet [visible=false]
@layer base [visible=false]
@layer crossing [visible=false]
@layer horiz [visible=false]
@layer links [visible=false]
@view read [layers=main,-reflected,-feet,-base,-crossing,-horiz,-links] [ask="Let a=∠BAC, b=∠ABD, r=CY and s=DX. Reflect Y in C and X in D to get Y′,X′. Which two angles do AY′ and BX′ bisect?"] [note="The right triangles at C are mirror images across AC. The ray AY′ therefore makes an angle a/2 below AC, bisecting ∠BAC. Likewise BX′ bisects ∠ABD. Set AB horizontal with the hexagon above it."]
@view feet [layers=main,reflected,feet,-base,-crossing,-horiz,-links] [ask="Drop Y′E and X′F to the line AB. Why do AE=AC and BF=BD? What are the two heights?"] [note="Reflect C in AY′. Its image is the foot E on ray AB, since Y′C⊥AC. Thus AE=AC and EY′=r. Likewise BF=BD and FX′=s on ray BA. Since AC and BD cross, their lengths sum to more than AB by the triangle inequality at their crossing."]
@view distance [layers=main,reflected,feet,base,-crossing,-horiz,-links] [ask="Take AB horizontal and set L=FE=AC+BD−AB, t=r−s. What is X′Y′²? How do the midpoints bound 2CD?"] [note="The horizontal and vertical differences are L and t, so X′Y′²=L²+t². Also C,D are midpoints of YY′,XX′. With d=CD and m=XY=r+s, the vector sum (Y−X)+(Y′−X′)=2(C−D) gives 2d≤m+X′Y′."]
@view sign [layers=main,reflected,-feet,-base,crossing,-horiz,links] [ask="Write d=CD and m=XY=r+s. To square X′Y′≥2d−m, first check d≥r≥s after relabelling. Why does Y−X=(x,y) have x>0?"] [note="Convexity and the right angles give positive projections of Y−X along AC and DB, since X is on the A side of CY and Y on the B side of DX. The rightward unit direction is a positive combination of these two directions, as a+b<180° by the crossing W of AC and BD. Hence x>0."]
@view up [layers=main,reflected,-feet,-base,-crossing,horiz,links] [ask="L=x+2r sin a+2s sin b>x. For y≥0, is 4d²=(x+L)²+(y+t)² larger than (m+t)²? Use x²=m²−y²."] [note="The formula for L follows by resolving CY and DX horizontally. The difference exceeds 4x²+(y+t)²−(m+t)²=(m−y)(3(m+y)−2t)>0 as 0≤t<m and y<m. Thus 2d>m+t=2r. We still need the downward case."]
@view down [layers=main,reflected,feet,-base,-crossing,horiz,links] [ask="If y<0, the positive projection on AC gives a<90°. Use y=t+2r cos a−2s cos b. Why is x+L>2r?"] [note="Write y=3t−2r(1−cos a)+2s(1−cos b). Since sin a≥1−cos a, we get L=x+2r sin a+2s sin b>x+3t−y. Thus x+L>2x+3t−y≥m+t, because x−y≥√(x²+y²)=m. Again 2d≥x+L>2r."]
@view factor [layers=main,reflected,feet,base,-crossing,-horiz,links] [ask="Now d>r≥s, so L²+t²=X′Y′²≥(2d−m)². How does (2d−m)²−t² factor?"] [note="Subtract t². With m=r+s and t=r−s we obtain L²≥(2d−m−t)(2d−m+t)=4(d−r)(d−s). Both factors are positive. Because L=AC+BD−AB>0, taking square roots yields the desired bound."]
@view check [layers=main,reflected,-feet,base,-crossing,-horiz,links] [ask="We have L²≥4(d−r)(d−s). Which inequality decides equality? What would a left-right symmetric hexagon give?"] [note="Only the triangle inequality 2d≤XY+X′Y′ needs equality. The vectors Y−X and Y′−X′ must point in the same direction. In the symmetric case both are horizontal and rightward, so the bound is sharp."]
# Two right angles in a convex hexagon
# Keep C left of AB and 0° < β < 60°. Only positions with an intersection and a convex hexagon are valid. Try β = 20° on both branches.

A = (-4, 0)
B = (4, 0)
C = (7, 6.5)
α = angle(B, A, C) / 2
Y = intersect(rotate(ray(A, C), A, α), perp(C, line(A, C)))
β = param(0, 60, 21)
H = rotate(A, B, -3 * β) [hidden]
# The directrix is CY beyond BD, so XY is the sum of DX and CY.
m = rotate(line(B, A), B, -2 * β) [hidden]
G = intersect(perp(B, m), circle(B, dist(C, Y)), opposite_side(H, m)) [hidden]
X = intersect(ray(B, H), parabola(Y, parallel(G, m)), far_from(B))
D = foot(X, m)
hexagon = polygon(A, B, C, Y, X, D)
ac = segment(A, C) [color=blue]
ay = segment(A, Y) [color=blue]
bd = segment(B, D) [color=teal]
bx = segment(B, X) [color=teal]
cd = segment(C, D) [color=gray, dash=dashed]
r = mark_right(A, C, Y)
s = mark_right(B, D, X)

Y' = homothety(Y, C, -1) [color=blue, layers=reflected]
X' = homothety(X, D, -1) [color=teal, layers=reflected]
yy = segment(Y, Y') [color=blue, layers=reflected]
xx = segment(X, X') [color=teal, layers=reflected]
ayp = segment(A, Y') [color=blue, layers=reflected]
bxp = segment(B, X') [color=teal, layers=reflected]
claim angle(B, A, Y') = angle(Y', A, C)
claim angle(A, B, X') = angle(X', B, D)

E = foot(Y', A, B) [color=blue, layers=feet]
F = foot(X', A, B) [color=teal, layers=feet]
ey = segment(E, Y') [color=blue, layers=feet]
fx = segment(F, X') [color=teal, layers=feet]
ground = line(A, B) [color=gray, dash=dashed, layers=feet]
claim AE = AC
claim BF = BD
claim EY' = CY
claim FX' = DX

fe = segment(F, E) [color=purple, width=2, layers=base]
xpyp = segment(X', Y') [color=purple, width=2, layers=base]

W = intersect(line(A, C), line(B, D)) [color=purple, layers=crossing]

parallelX = parallel(X, line(A, B)) [color=gray, dash=dashed, layers=horiz]
parallelY = parallel(Y, line(A, B)) [color=gray, dash=dashed, layers=horiz]

xy = segment(X, Y) [color=orange, width=2, layers=links]
dc = segment(D, C) [color=orange, width=2, layers=links]

assume convex(A, B, C, Y, X, D)
