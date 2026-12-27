@version 2
@writeup "## Malaysian IMO TST 2022 P6\n\nGiven a triangle $ABC$ with $AB=AC$ and circumcenter $O$. Let $D$ and $E$ be midpoints of $AC$ and $AB$ respectively, and let $DE$ intersect $AO$ at $F$. Denote $\\omega$ to be the circle $(BOE)$. Let $BD$ intersect $\\omega$ again at $X$ and let $AX$ intersect $\\omega$ again at $Y$.\n\nSuppose the line parallel to $AB$ passing through $O$ meets $CY$ at $Z$. Prove that the lines $FX$ and $BZ$ meet at $\\omega$.\n"
# Explore with A. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "Malaysian IMO TST 2022 P6 · Find the second point on FX first"
@layer diameter [visible=false]
@layer secant [visible=false]
@layer candidate [visible=false]
@layer other [visible=false]
@layer cross [visible=false]
@layer goal [visible=false]
@view start [layers=main,-diameter,-secant,-candidate,-other,-cross,-goal] [ask="Which diameter does ω have? Why might it help to put the midpoint M of BC at the origin and use AB as a direction?"] [note="O lies on the perpendicular bisector of AB through E, so ∠BEO=90° and ω has diameter BO. Centre the coordinates at M with B=(−1,0), C=(1,0), A=(0,t), t>0. A line parallel to AB has slope t, the same direction as OZ."]
@view scale [layers=main,diameter,-secant,-candidate,-other,-cross,-goal] [ask="For shorter formulas let [x,y] mean the actual point (x,ty) and put u=t². In these coordinates what is the equation of ω?"] [note="The circumcenter is O=[0,(u−1)/(2u)] by OA=OB. Taking the dot product of the vectors from [x,y] to B and O gives Φ=x²+x+uy²−(u−1)y/2=0. Also F=[0,1/2] and D=[1/2,1/2]. The brackets scale only the vertical coordinate."]
@view first [layers=main,diameter,secant,-candidate,-other,-cross,-goal] [ask="Parametrize BD by [−1+3s,s]. On substitution in Φ, one root is zero. Which point comes from the other root?"] [note="The equation is s[(u+9)s−(u+5)/2]=0. Thus X=[u−3,u+5]/[2(u+9)], with division applied to both entries. Consequently FX has equation 4x+(u−3)(y−1/2)=0."]
@view candidate [layers=main,-diameter,secant,candidate,-other,-cross,-goal] [ask="Try intersecting FX with y=x, the parallel to AB through M. Does this point T lie on the circle?"] [note="The intersection has T=[a,a] with a=(u−3)/[2(u+1)]. Since Φ(x,x)=x[(u+1)x−(u−3)/2], T belongs to ω. It remains to put T on BZ. This calculation also works if a=0."]
@view second [layers=main,-diameter,-secant,candidate,other,-cross,-goal] [ask="Parametrize AX by [(u−3)s,1−(u+13)s]. X gives s=1/[2(u+9)]. How does the product of roots give Y?"] [note="Put d=u²+18u+1. After substitution in Φ, the leading coefficient is (u−3)²+u(u+13)²=(u+9)d and the constant is (u+1)/2. The second root is (u+1)/d. It exceeds the first since 2(u+1)(u+9)−d=(u+1)²+16>0. Thus Y=(u−3)[u+1,4]/d."]
@view test [layers=main,-diameter,-secant,-candidate,other,cross,-goal] [ask="Line CY has equation (u−3)(x−1)+(5u+1)y=0. Intersect it with y−x=(u−1)/(2u). What is Z?"] [note="The first equation follows by substituting C and Y. The second is the parallel through O. Solving gives Z=[−(u+1),u−3]/(4u). This never divides by u−3, so the equilateral case is included."]
@view finish [layers=main,-diameter,-secant,candidate,-other,cross,goal] [ask="Compare BZ=[3u−1,u−3]/(4u) and BT=[3u−1,u−3]/[2(u+1)] as vectors. Why use vectors here instead of slopes?"] [note="They differ by a positive scalar, so B,Z,T are collinear. Since T is on FX and ω, it is the required intersection. Vectors avoid dividing by 3u−1 when BZ is vertical. For u=3 both equations still give T=M."]
# Two secants in an isosceles triangle
# Source: https://artofproblemsolving.com/community/c6h2844364p25201955
# Day 2, April 24, 2022. Proposed by Ivan Chan Kai Chin.

B = (-4, 0)
C = (4, 0)
M = midpoint(B, C)
A = on(ray(M, rotate(C, M, 90)), 0.78)
abc = polygon(A, B, C)
ab = mark_segment(A, B)
ac = mark_segment(A, C)
O = circumcenter(A, B, C)
D = midpoint(A, C)
E = midpoint(A, B)
de = segment(D, E)
ao = segment(A, O)
F = midpoint(D, E)
ω = circle(B, O, E) [color=blue]
name = text(rotate(B, center(ω), -32), "ω") [color=blue, label_angle=134, label_dist=14]
bd = segment(B, D) [color=teal]
X = intersect(ω, line(B, D), other(B)) [color=blue, label_angle=211, label_dist=18]
Y = intersect(ω, line(A, X), other(X)) [color=blue, label_angle=320, label_dist=15]
ay = segment(A, Y) [color=teal]
Z = intersect(parallel(O, line(A, B)), line(C, Y)) [color=teal]
cz = segment(C, Z) [color=teal]
oz = segment(O, Z) [color=teal]
T = intersect(line(F, X), parallel(M, line(A, B))) [color=purple, label_angle=155, label_dist=13, layers=candidate]
ft = segment(F, T) [color=purple, width=2, layers=candidate]
bz = segment(B, Z) [color=purple, width=2, layers=goal]

bo = segment(B, O) [color=orange, layers=diameter]
oe = segment(O, E) [color=orange, layers=diameter]
r = mark_right(B, E, O) [color=orange, layers=diameter]

fx = segment(F, X) [color=purple, width=2, layers=secant]
ox = segment(O, X) [color=blue, layers=secant]

g = parallel(M, line(A, B)) [color=orange, dash=dashed, layers=candidate]
mt = segment(M, T) [color=orange, layers=candidate]

cy = segment(C, Y) [color=purple, width=2, layers=other]
xy = segment(X, Y) [color=purple, width=2, layers=other]

oz1 = segment(O, Z) [color=orange, width=2, layers=cross]

claim T on ω
claim B, Z, T collinear
