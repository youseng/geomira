@version 2
@writeup "## IGO 2021 Advanced P1\n\nAcute-angled triangle $ABC$ with circumcircle $\\omega$ is given. Let $D$ be the midpoint of $AC$, $E$ be the foot of altitude from $A$ to $BC$, and $F$ be the intersection point of $AB$ and $DE$. Point $H$ lies on the arc $BC$ of $\\omega$ (the one that does not contain $A$) such that $\\angle BHE=\\angle ABC$. Prove that $\\angle BHF=90^\\circ$.\n"
@title "IGO 2021 Advanced P1 · A directed angle that survives both orders"
@layer equal [visible=false]
@layer link [visible=false]
@layer cyclic [visible=false]
@layer target [visible=false]
@view start [layers=main,-equal,-link,-cyclic,-target] [ask="Set b = ∠ABC and c = ∠ACB. Orient BC to the right with A above. How steep is DE?"] [note="Triangle AEC is right at E, so the midpoint D of its hypotenuse satisfies DE = DC. Thus ∠DEC = ∠ECD = c. Measure directed line angles modulo 180° to avoid guessing which side of E contains F."]
@view slopes [layers=main,equal,-link,-cyclic,-target] [ask="The direction angles of EF and AB are c and b. Find ∠EFA. What happens if b = c?"] [note="We get ∠EFA = b−c modulo 180°. In the isosceles case these lines would be parallel, so there would be no finite intersection F as required. Keep both signs of b−c."]
@view arc [layers=main,equal,link,-cyclic,-target] [ask="H lies below BC. From H, the turn from HE to HB is +b. What is the turn from HB to HA?"] [note="B and E lie in that order on BC, so the signed turn from HE to HB is positive, equal to b by hypothesis. Cyclicity gives ∠BHA = ∠BCA = −c modulo 180°. Therefore ∠EHA = b−c."]
@view circle [layers=main,-equal,link,cyclic,-target] [ask="Thus ∠EHA = ∠EFA. How does the resulting circle let you replace ∠AHF by an angle at E?"] [note="A,E,H,F are cyclic by the converse inscribed angle theorem. Hence ∠AHF = ∠AEF = c−90° modulo 180° since AE is vertical."]
@view finish [layers=main,-equal,link,cyclic,target] [ask="Combine ∠BHA = −c with ∠AHF = c−90°. Why is there no ambiguity about the final ordinary angle?"] [note="The sum is −90° modulo 180°. The lines HB and HF are perpendicular, so the ordinary angle is 90°. This works whether F is before B or beyond A on AB."]
# An equal angle at a point of the opposite arc

B = (-4, 0)
C = (4, 0)
A = (-1.4, 3.8)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
D = midpoint(A, C)
E = foot(A, line(B, C))
ae = segment(A, E) [color=gray]
r = mark_right(A, E, B)
F = intersect(line(A, B), line(D, E))
bf = segment(B, F) [color=gray]
df = segment(D, F) [color=gray]
U = intersect(perp(B, line(A, B)), perp_bisector(B, E)) [hidden]
H = intersect(ω, circle(U, B), other(B))
bh = segment(B, H) [color=teal]
he = segment(H, E) [color=teal]
hf = segment(H, F) [color=purple, layers=target]
a = mark_angle(B, H, E) [color=teal]
b = mark_angle(A, B, C) [color=teal]

dc = segment(D, C) [color=orange, layers=equal]
de = segment(D, E) [color=orange, layers=equal]
m = mark_segment(D, C, 1) [layers=equal]
n = mark_segment(D, E, 1) [layers=equal]

ha = segment(H, A) [color=orange, layers=link]

w = circumcircle(A, E, H) [color=purple, layers=cyclic]

corner = mark_right(B, H, F) [color=purple, layers=target]
