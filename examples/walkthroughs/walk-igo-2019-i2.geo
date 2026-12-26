@version 2
@writeup "## IGO 2019 Intermediate P2\n\nFind all quadrilaterals $ABCD$ such that all four triangles $DAB$, $CDA$, $BCD$ and $ABC$ are similar to one-another.\n"
@title "IGO 2019 Intermediate P2 · Follow the largest angle"
@layer start [visible=true]
@layer diag [visible=false]
@layer mark [visible=false]
@layer next [visible=false]
@layer inside [visible=false]
@layer example [visible=false]
@view start [layers=main,start,-diag,-mark,-next,-inside,-example] [ask="This is a trial quadrilateral. Can a concave one work? What does the condition depend on besides the four points?"] [note="The condition uses all four triples, so we can relabel the points freely when one is interior. A crossing order is excluded by the usual convention that a quadrilateral is simple. Each triple must be noncollinear."]
@view inside [layers=main,-start,-diag,-mark,-next,inside,-example] [ask="Let D be inside ABC and let B be the largest angle of ABC. What happens to the angle subtended by AC at D?"] [note="Segments AD and CD cut off triangle ADC. The other three corners of quadrilateral ABCD give the smaller ∠ADC = ∠ABC + ∠BAD + ∠BCD. This exceeds every angle of triangle ABC. Similarity is impossible, so we may assume convexity."]
@view winner [layers=main,start,diag,-mark,-next,-inside,-example] [ask="In a convex quadrilateral rename a largest corner B. Which angle in triangle ABC must be its largest?"] [note="It is B itself. Each of the angles at A and C is only part of its quadrilateral corner, hence strictly smaller. Every other triangle must contain this same largest angle, whatever the vertex correspondence."]
@view propagate [layers=main,start,diag,mark,-next,-inside,-example] [ask="In triangle BCD, can that largest angle occur at B or D? What does this force at C?"] [note="BD splits both the B and D corners. The resulting angles are strictly smaller than the largest corner. Thus the required largest angle can occur only at C, and C equals B."]
@view repeat [layers=main,start,diag,-mark,next,-inside,-example] [ask="Compare triangles CDA and DAB the same way. What is the only possible value of each full corner?"] [note="In CDA only D is unsplit. In DAB only A is unsplit. Thus A,B,C,D are equal and their sum is 360°, so each is 90°. This is necessary."]
@view check [layers=main,-start,-diag,-mark,-next,-inside,example] [ask="Which lengths prove the converse? Does a rectangle have to be a square?"] [note="For any rectangle the four triangles are right triangles with the same two legs, namely the two side lengths. They are congruent, hence similar. There is no requirement that the legs be equal."]
# Four triangles in a quadrilateral

A = (2, 3) [layers=start]
B = (-3, 2) [layers=start]
C = (-4, -2) [layers=start]
D = (3, -2) [layers=start]
quad = polygon(A, B, C, D) [layers=start]
ac = segment(A, C) [color=blue, layers=diag]
bd = segment(B, D) [color=teal, layers=diag]

mc = mark_angle(B, C, D) [color=orange, layers=mark]

ma = mark_angle(D, A, B) [color=orange, layers=next]
md = mark_angle(C, D, A) [color=orange, layers=next]

A_1 = (-4, 2) [label="A", layers=inside]
B_1 = (-2, -2) [label="B", layers=inside]
C_1 = (3, 1) [label="C", layers=inside]
D_1 = (-0.5, 0.5) [label="D", color=orange, layers=inside]
outer = polygon(A_1, B_1, C_1) [color=gray, layers=inside]
inner = polygon(A_1, D_1, C_1) [color=orange, layers=inside]

A_2 = (-3, 2) [label="A", layers=example]
B_2 = (-3, -2) [label="B", layers=example]
C_2 = on(perp(B_2, line(A_2, B_2)), 3/2) [label="C", layers=example]
D_2 = translate(A_2, B_2, C_2) [label="D", layers=example]
box = polygon(A_2, B_2, C_2, D_2) [color=teal, layers=example]
diag1 = segment(A_2, C_2) [color=blue, layers=example]
diag2 = segment(B_2, D_2) [color=orange, layers=example]
