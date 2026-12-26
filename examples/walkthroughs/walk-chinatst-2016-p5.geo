@version 2
@writeup "## China TST 2016 P5\n\nRefer to the diagram below. Let $ABCD$ be a cyclic quadrilateral with center $O$. Let the internal angle bisectors of $\\angle A$ and $\\angle C$ intersect at $I$ and let those of $\\angle B$ and $\\angle D$ intersect at $J$. Now extend $AB$ and $CD$ to intersect $IJ$ at $P$ and $R$ respectively and let $IJ$ intersect $BC$ and $DA$ at $Q$ and $S$ respectively. Let the midpoints of $PR$ and $QS$ be $M$ and $N$ respectively. Given that $O$ does not lie on the line $IJ$, show that $OM$ and $ON$ are perpendicular.\n"
@title "China TST 2016 P5 · Choose the axes before finding the midpoints"
@layer bisectors [visible=true]
@layer finish [visible=true]
@layer strip [visible=false]
@layer axes [visible=false]
@layer feet [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@view read [layers=main,bisectors,finish,-strip,-axes,-feet,-first,-second] [ask="Computing I and J separately looks costly. What linear equation do they both satisfy?"] [note="Number the side lines AB,BC,CD,DA in order. Use signed distances f₁,…,f₄ positive inside. The internal angle bisectors are equations of equal signed distances, even on their extensions. At I, f₁ = f₄ and f₂ = f₃. At J, f₁ = f₂ and f₃ = f₄."]
@view line [layers=main,bisectors,-finish,strip,-axes,-feet,-first,-second] [ask="Show that f₁+f₃ = f₂+f₄ describes IJ. What could make the linear parts agree identically?"] [note="The inward unit normals turn by the exterior angles. The turns from side 1 to 2 and from 3 to 4 add to 180° by cyclicity. So the mean directions of pairs 1,3 and 2,4 are perpendicular. Equal sums of normals would both vanish, giving a rectangle where I and J are not uniquely defined."]
@view frame [layers=main,-bisectors,-finish,-strip,axes,-feet,-first,-second] [ask="Use O as origin and the two mean directions as axes. What signs should appear in the side equations?"] [note="Take continuous headings around the polygon, averaging the headings of 1 and 3 for the x-axis and of 2 and 4 for y. Then f₁ = px+qy+a, f₃ = px−qy+c, f₂ = rx+sy+b, f₄ = −rx+sy+d. Opposite normals are reflected across the corresponding axis."]
@view feet [layers=main,-bisectors,-finish,-strip,-axes,feet,-first,-second] [ask="Where are the four perpendicular projections of O onto the sides? Which vector sums must agree?"] [note="They are the side midpoints. For a signed distance f = n·X+a with unit normal n the projection of O is −an. Opposite midpoints have the same sum, since each sum is (A+B+C+D)/2."]
@view relations [layers=main,-bisectors,-finish,-strip,axes,feet,-first,-second] [ask="Take components of the midpoint identity. Which two substitutions can you save for later?"] [note="We get p(a+c) = r(b−d) and q(a−c) = s(b+d). Keep the signs. We now have information about the side equations without computing any vertex."]
@view cancel [layers=main,-bisectors,-finish,strip,-axes,-feet,first,-second] [ask="At P, replace px in f₁ by using the IJ equation 2px+a+c = 2sy+b+d. At R do this in f₃. What remains?"] [note="The equations are 2(s+q)yP = −(b+d)−(a−c) and 2(s−q)yR = −(b+d)+(a−c). These denominators cannot vanish for the specified unique intersections."]
@view one [layers=main,-bisectors,-finish,-strip,axes,-feet,first,-second] [ask="Why must M lie on the x-axis? Which of our two substitutions makes the sum vanish?"] [note="Adding after division gives yP+yR = [q(a−c)−s(b+d)]/(s²−q²) = 0. Thus yM = 0. Seeing a midpoint should suggest looking for opposite coordinates, even if neither point is easy to locate."]
@view two [layers=main,-bisectors,-finish,-strip,axes,-feet,-first,second] [ask="Eliminate sy at Q and S instead. Finish the calculation for N."] [note="We obtain 2(p+r)xQ = −(a+c)−(b−d) and 2(p−r)xS = −(a+c)+(b−d). Hence xQ+xS = [r(b−d)−p(a+c)]/(p²−r²) = 0. This puts N on the y-axis."]
@view finish [layers=main,bisectors,finish,-strip,axes,-feet,-first,-second] [ask="Why is the condition on O needed? Which two roles did cyclicity play?"] [note="O off IJ ensures that neither midpoint equals O. Therefore OM and ON are the perpendicular axes. Cyclicity gave the mean directions and made the perpendicular projections into side midpoints."]
# The line through the intersections of opposite angle bisectors
# Source: https://artofproblemsolving.com/community/c6h1212576p6016996
# Test 1, Day 2, Problem 5.

O = (0, 0) [label_angle=320, label_dist=21]
ω = circle(O, 5) [color=blue]
A = on(ω, 150)
B = on(ω, 42.4)
C = on(ω, -59.4)
D = on(ω, -125)
p = polygon(A, B, C, D)
I = intersect(bisector(D, A, B), bisector(B, C, D)) [color=teal]
J = intersect(bisector(A, B, C), bisector(C, D, A)) [color=teal]
ai = segment(A, I) [color=gray, layers=bisectors]
ci = segment(C, I) [color=gray, layers=bisectors]
bj = segment(B, J) [color=gray, layers=bisectors]
dj = segment(D, J) [color=gray, layers=bisectors]
g = line(I, J) [hidden]
P = intersect(g, line(A, B))
Q = intersect(g, line(B, C))
R = intersect(g, line(C, D))
S = intersect(g, line(D, A)) [label_angle=240]
bp = segment(B, P) [dash=dashed]
dr = segment(D, R) [dash=dashed]
pr = segment(P, R) [color=teal]
M = midpoint(P, R) [color=purple, label_angle=248]
N = midpoint(Q, S) [color=purple]
om = segment(O, M) [color=purple, width=2, layers=finish]
on = segment(O, N) [color=purple, width=2, layers=finish]

stripLine = line(I, J) [color=orange, width=2, layers=strip]

axis1 = line(O, M) [color=orange, dash=dashed, layers=axes]
axis2 = line(O, N) [color=purple, dash=dashed, layers=axes]

fs = polygon(midpoint(A, B), midpoint(B, C), midpoint(C, D), midpoint(D, A)) [color=orange, layers=feet]
h1 = segment(O, midpoint(A, B)) [color=teal, width=2, layers=feet]
h2 = segment(O, midpoint(B, C)) [color=blue, width=2, layers=feet]
h3 = segment(O, midpoint(C, D)) [color=teal, width=2, layers=feet]
h4 = segment(O, midpoint(D, A)) [color=blue, width=2, layers=feet]

pf = segment(P, R) [color=orange, width=2, layers=first]
part = segment(O, M) [color=orange, width=2, layers=first]

qs = segment(Q, S) [color=purple, width=2, layers=second]
part2 = segment(O, N) [color=purple, width=2, layers=second]

claim OM ⟂ ON
claim MP = MR
claim NQ = NS
