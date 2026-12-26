@version 2
@writeup "## China TST 2016 P7\n\n$P$ is a point in the interior of acute triangle $ABC$. $D,E,F$ are the reflections of $P$ across $BC,CA,AB$ respectively. Rays $AP,BP,CP$ meet the circumcircle of $\\triangle ABC$ at $L,M,N$ respectively. Prove that the circumcircles of $\\triangle PDL,\\triangle PEM,\\triangle PFN$ meet at a point $T$ different from $P$.\n"
@title "China TST 2016 P7 · Use a negative inversion to find the fourth point"
@layer reflections [visible=true]
@layer rings [visible=false]
@layer focus [visible=false]
@layer inverse [visible=false]
@layer blue [visible=false]
@layer other [visible=false]
@layer meeting [visible=false]
@layer chord [visible=false]
@view domain [layers=main,reflections,-rings,-focus,-inverse,-blue,-other,-meeting,-chord] [ask="First test the wording. What happens when P lies on the altitude from A?"] [note="Then P,D,L are collinear. At the orthocentre, D even equals L. In an equilateral triangle the centre gives all three repetitions. We keep the original wording and work whenever the three named circles exist. This excludes P on any altitude."]
@view guess [layers=main,reflections,rings,focus,-inverse,-blue,-other,-meeting,-chord] [ask="The three circles share P. Which inversion also trades L for A, M for B and N for C?"] [note="Use the circumcircle as the unit circle. Invert at P with signed power |p|²−1, applying a half-turn after ordinary inversion. Power at P swaps the endpoints of every chord through P. In particular the unit circle maps to itself."]
@view straight [layers=main,-reflections,-rings,-focus,inverse,blue,-other,-meeting,-chord] [ask="The first circle becomes AD′. Why would a common point of the three image lines on the unit circle be enough?"] [note="Its inverse would be a finite point of all three original circles, different from P. To see why the lines form a pencil, use complex coordinates. Write a,b,c for the vertices and p for P. We will describe each line by a direction."]
@view normal [layers=main,reflections,-rings,-focus,-inverse,blue,-other,-meeting,-chord] [ask="Reflection in BC sends p to b+c−bc p̄. Can you check this and explain why δ = d−p satisfies δ = bc δ̄?"] [note="The map is an indirect isometry fixing b and c. Substitute and use b b̄ = c c̄ = 1. In particular 1/δ̄ = bc/δ. Since P is interior it cannot be on BC and δ is nonzero."]
@view common [layers=main,-reflections,-rings,-focus,inverse,-blue,-other,-meeting,-chord] [ask="Write d′ = p+(|p|²−1)/δ̄. What happens if you multiply d′−a by δ before expanding?"] [note="We get (p−a)(b+c−p−bc p̄) + (|p|²−1)bc = p(a+b+c)−p²−(ab+bc+ca)+abc p̄. Call this W. It is symmetric, and W ≠ 0 since D′ = A would mean D = L."]
@view directions [layers=main,-reflections,-rings,-focus,inverse,-blue,other,-meeting,-chord] [ask="For a direction v, the quotient v/v̄ forgets its sign. Can you put the three line directions in the form Ua, Ub and Uc?"] [note="The first quotient is (W/δ)/(W̄/δ̄) = W/(W̄bc) = Ua where U = W/(W̄abc) has modulus 1. The other two follow by symmetry. Recall that the chord joining unit numbers a and g has direction quotient −ag."]
@view point [layers=main,-reflections,-rings,-focus,inverse,-blue,other,meeting,-chord] [ask="Predict the common unit point G. How could you verify the incidence without dividing by g−a?"] [note="Take g = −U. Then g−a = Ua(ḡ−ā), the line equation through a with quotient Ua. It holds even if g = a. Exactly the same substitution puts G on the other two lines."]
@view back [layers=main,-reflections,rings,focus,-inverse,-blue,-other,meeting,chord] [ask="Which end of chord PG is T? What extra conclusion did we obtain?"] [note="Undo the signed inversion. The other endpoint is T, simultaneously on all three circles. We obtained that T lies on the original circumcircle as well. Because P is strictly inside it, this second meeting cannot be P."]
# Reflections of an interior point and three circumcircles
# Source: https://artofproblemsolving.com/community/c6h1214687p6037745
# Test 2, Day 1, Problem 1.

A = (2.2, 4.45)
B = (-4, 0)
C = (4, 0)
P = (1.04, 1.05)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray]
D = reflect(P, line(B, C)) [color=blue, label_angle=331]
E = reflect(P, line(C, A)) [color=teal]
F = reflect(P, line(A, B)) [color=purple, label_angle=120, label_dist=14]
pd = segment(P, D) [color=blue, dash=dashed, layers=reflections]
pe = segment(P, E) [color=teal, dash=dashed, layers=reflections]
pf = segment(P, F) [color=purple, dash=dashed, layers=reflections]
L = intersect(ω, line(A, P), other(A)) [color=blue]
M = intersect(ω, line(B, P), other(B)) [color=teal]
N = intersect(ω, line(C, P), other(C)) [color=purple]
al = segment(A, L)
bm = segment(B, M)
cn = segment(C, N)
u = circumcircle(P, D, L) [color=blue, layers=rings]
v = circumcircle(P, E, M) [color=teal, layers=rings]
w = circumcircle(P, F, N) [color=purple, layers=rings]
T = intersect(u, v, other(P)) [layers=focus]

inv = inversion(circle(P, sqrt(dist(P, A)*dist(P, L)))) [layers=inverse]
D' = reflect(apply(inv, D), P) [color=blue, layers=inverse]
ad = line(A, D') [color=blue, width=2, layers=inverse]

u1 = circumcircle(P, D, L) [color=blue, layers=blue]
bc2 = segment(B, C) [color=orange, width=2, layers=blue]

be = line(B, reflect(apply(inv, E), P)) [color=teal, width=2, layers=other]
cf = line(C, reflect(apply(inv, F), P)) [color=purple, width=2, layers=other]

G = intersect(ad, be) [color=orange, layers=meeting]

gt = segment(G, T) [color=orange, width=2, layers=chord]

claim T on w
claim T on ω
claim G on ω
claim G on cf
claim collinear(P, T, G)
