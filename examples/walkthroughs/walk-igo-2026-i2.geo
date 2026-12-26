@version 2
@writeup "## IGO 2026 Intermediate P2\n\nLet $ABC$ be a triangle with circumcircle $\\omega$. Let $P$ be a point on $BC$ such that $PA = PB$, and let $Q$ be the intersection of the tangents to $\\omega$ at $A$ and $C$. If $AP$ meets $\\omega$ again at $R$, and $S$ is the intersection of $PQ$ and $AC$, prove that the intersection of $RS$ and $BQ$ lies on $\\omega$.\n"
@title "IGO 2026 Intermediate P2 · Follow three pairs of opposite sides"
@layer secant [visible=false]
@layer chords [visible=false]
@layer edges [visible=false]
@layer selected [visible=false]
@layer conclusion [visible=false]
@view read [layers=main,-secant,-chords,-edges,-selected,-conclusion] [ask="Instead of intersecting two lines first, take T as the second point of BQ on ω. What collinearity would suffice?"] [note="We want R,S,T collinear. For distinct R,T this is equivalent to RT meeting AC at a point of PQ. If T=R then R itself is the required intersection. Since the two tangents from Q touch at A and C, BQ is a secant."]
@view outline [layers=main,secant,-chords,-edges,-selected,-conclusion] [ask="We want R,S,T collinear. AR and BC meet at P. The tangent at A and TB meet at Q. Which pair should meet at S?"] [note="The pair is RT and CA. We have three intersections of lines joining points on a conic, counting a tangent as a limiting chord. This is exactly the setting of Pascal’s theorem."]
@view hex [layers=main,secant,chords,-edges,-selected,-conclusion] [ask="Pascal says opposite sides of a hexagon on a conic meet in three collinear points. Try A,A,R,T,B,C. What is side AA?"] [note="It is the tangent at A. To see the repeated-vertex version, let the second A approach the first along the circle. Their chord tends to the tangent. The three opposite-side intersections still lie on a line by continuity, allowing points at infinity."]
@view pairs [layers=main,secant,chords,edges,-selected,-conclusion] [ask="List the six sides as AA, AR, RT, TB, BC, CA. Which two opposite pairs already determine Pascal’s line?"] [note="Sides one and four meet at Q. Sides two and five meet at P. Hence the meeting point of sides three and six, RT and CA, lies on PQ. Since PQ and CA have the given finite intersection S, it must be S."]
@view finish [layers=main,secant,-chords,-edges,-selected,conclusion] [ask="So RT passes through S and T lies on BQ and ω. Which hypotheses did we actually need about P and Q?"] [note="The required intersection is T, including the direct case T=R. Pascal only used P on BC and Q on the tangent at A, together with the indicated incidences. The condition PA=PB and the second tangency select a particular instance."]
@view check [layers=main,secant,-chords,-edges,selected,conclusion] [ask="If P is replaced by another point of BC, which two constructed points must you recompute before reusing the proof?"] [note="R changes with the line AP and S changes with PQ. The point T depends only on the original circle, B and Q. The same proof applies whenever all the named intersections are well defined and distinct where needed."]
# The tangents at A and C and two secants

A = (-0.1, 5.1)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C) [hidden]
P = intersect(perp_bisector(A, B), line(B, C))
Q = intersect(perp(A, line(A, O)), perp(C, line(C, O)))
a = segment(A, Q) [color=gray]
c = segment(C, Q) [color=gray]
R = intersect(ω, line(A, P), other(A))
r = segment(A, R)
p = segment(P, Q) [color=teal]
S = intersect(line(P, Q), line(A, C))
s = line(R, S) [color=purple, layers=conclusion]
b = segment(B, Q) [color=purple, layers=conclusion]
X = intersect(s, line(B, Q)) [hidden]

T = intersect(ω, line(B, Q), other(B)) [color=orange, layers=secant]
bt = line(B, Q) [color=orange, layers=secant]
claim on(T, ω)

rt = segment(R, T) [color=purple, layers=chords]
ar = line(A, R) [color=teal, layers=chords]
bc = line(B, C) [color=teal, layers=chords]

aq = line(A, Q) [color=orange, layers=edges]
ca = line(C, A) [color=purple, layers=edges]

pa = mark_segment(P, A) [layers=selected]
pb = mark_segment(P, B) [layers=selected]
claim PA = PB

claim X = T
claim collinear(R, S, T)
