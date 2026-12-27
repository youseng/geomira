@version 2
@writeup "## IGO 2017 Intermediate P1\n\nLet $ABC$ be an acute-angled triangle with $A=60^{\\circ}$. Let $E,F$ be the feet of altitudes through $B,C$ respectively. Prove that $CE-BF=\\frac{3}{2}(AC-AB)$.\n"
@title "IGO 2017 Intermediate P1 · Subtract the two projected lengths"
@layer one [visible=false]
@layer two [visible=false]
@layer short [visible=false]
@layer long [visible=false]
@view start [layers=main,-one,-two,-short,-long] [ask="How would you express CE and BF using the full sides from A and the two shorter projections?"] [note="The triangle is acute, so E and F are interior points of AC and AB. Hence CE=AC−AE and BF=AB−AF. Grouping terms gives CE−BF=(AC−AB)+(AF−AE)."]
@view first [layers=main,one,-two,-short,-long] [ask="Reflect A in E to get U. Why does the right angle at E turn ABU into an equilateral triangle?"] [note="E is the midpoint of AU and BE is perpendicular to AU, so BA=BU. The base angle BAU is 60°, and the other base angle is the same. Thus the triangle is equilateral and AE=AU/2=AB/2."]
@view second [layers=main,-one,two,-short,-long] [ask="Reflecting A in F gives V. Which original side has half its length equal to AF?"] [note="CF is the perpendicular bisector of AV, so CA=CV. Since ∠CAV=60°, triangle ACV is equilateral. Hence AF=AV/2=AC/2. The two projected lengths have exchanged the roles of the sides."]
@view difference [layers=main,-one,-two,short,-long] [ask="We now have AE=AB/2 and AF=AC/2. How does AF−AE compare with AC−AB?"] [note="Subtracting gives AF−AE=(AC−AB)/2. Thus CE−BF=(AC−AB)+(AC−AB)/2=3(AC−AB)/2. The subtraction is valid even when both differences are negative."]
@view transfer [layers=main,-one,-two,-short,long] [ask="If the angle at A were α in another acute triangle, which factor would replace 3/2?"] [note="Projection in the two right triangles gives AE=AB cos α and AF=AC cos α. Therefore CE−BF=(1+cos α)(AC−AB). At α=60° the factor is 3/2 as required."]
# Two altitudes and a sixty-degree angle
# Use 1/2 < k < 2 to keep both base angles acute.

A = (-1.7, 5)
B = (-4, 0)
k = param(0.5, 2, 1.25)
C = homothety(rotate(B, A, 60), A, k)
abc = polygon(A, B, C)
E = foot(B, A, C)
F = foot(C, A, B)
s_1 = segment(B, E) [color=teal]
s_2 = segment(C, F) [color=purple]
r_1 = mark_right(B, E, C) [color=teal]
r_2 = mark_right(C, F, B) [color=purple]
u = angle(B, A, C) [show, digits=0, label_dist=35]

U = reflect(A, E) [layers=one]
bu = segment(B, U) [color=orange, layers=one]
au = segment(A, U) [color=orange, layers=one]
ae1 = mark_segment(A, E) [color=orange, layers=one]
eu = mark_segment(E, U) [color=orange, layers=one]

V = reflect(A, F) [layers=two]
cv = segment(C, V) [color=orange, layers=two]
av = segment(A, V) [color=orange, layers=two]
af1 = mark_segment(A, F) [color=orange, layers=two]
fv = mark_segment(F, V) [color=orange, layers=two]

ae = segment(A, E) [color=teal, width=3, layers=short]
af = segment(A, F) [color=purple, width=3, layers=short]

ce = segment(C, E) [color=teal, width=3, layers=long]
bf = segment(B, F) [color=purple, width=3, layers=long]

claim AU = AB
claim AV = AC

assume acute(A, B, C)
