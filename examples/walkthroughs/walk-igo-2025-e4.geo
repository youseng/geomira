@version 2
@writeup "## IGO 2025 Elementary P4\n\nGiven that every diagonal of a convex quadrilateral is longer than each of its sides, prove that the length of each diagonal of this quadrilateral is less than $\\sqrt{3}$ times the length of one of its sides.\n"
@title "IGO 2025 Elementary P4 · What would a very long diagonal force?"
@layer upper [visible=false]
@layer lower [visible=false]
@layer remaining [visible=false]
@view read [layers=main,-upper,-lower,-remaining] [ask="Let s be the longest side length. Why is it enough to try to rule out AC ≥ √3 s after naming the vertices suitably?"] [note="Take AC to be any diagonal that could violate the desired bound with this longest side. If no diagonal reaches √3 s, that single side works for both of them. We can label the vertices cyclically so the diagonal under consideration is AC."]
@view long [layers=main,upper,-lower,-remaining] [ask="Suppose AC ≥ √3 s. In triangle ABC, how large can AB²+BC²−2AB·BC cos B be if B is below 120°?"] [note="For B<120° we have −2 cos B<1. Thus AC²<AB²+BC²+AB·BC≤3s² by the cosine rule. That would contradict the assumption. Hence ∠ABC≥120°."]
@view other [layers=main,upper,lower,-remaining] [ask="We found ∠ABC ≥ 120°. Which other angle faces AC? How much of the quadrilateral’s angle sum remains?"] [note="The same argument on the other side of AC gives ∠ADC≥120°. Convexity puts these angles inside the quadrilateral, leaving ∠BAD+∠BCD≤120°."]
@view small [layers=main,-upper,-lower,remaining] [ask="One of ∠BAD and ∠BCD is at most 60°. In its triangle with base BD, could BD be the longest side by itself?"] [note="No. The other two angles sum to at least 120°, so at least one is as large as the angle opposite BD. The corresponding side is at least BD. It is a side of the quadrilateral."]
@view check [layers=main,upper,lower,remaining] [ask="This would give a side at least BD. Which strict hypothesis rules it out, and why is equality also impossible?"] [note="BD is strictly longer than every side. Even the boundary AC=√3 s forced the same contradiction. We conclude that both diagonals are strictly below √3 times the longest side. The diagram shows the given configuration."]
# Comparing sides and diagonals in a convex quadrilateral

A = (-4, -2)
B = (3, -3)
C = (4, 2)
D = (-2.5, 3)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=blue]
bd = segment(B, D) [color=teal]

abc = polygon(A, B, C) [color=blue, layers=upper]
b = mark_angle(A, B, C) [color=blue, layers=upper]

adc = polygon(A, D, C) [color=teal, layers=lower]
d = mark_angle(A, D, C) [color=teal, layers=lower]

a = mark_angle(B, A, D) [color=orange, layers=remaining]
c = mark_angle(B, C, D) [color=orange, layers=remaining]
base = segment(B, D) [color=orange, width=2, layers=remaining]
