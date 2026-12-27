@version 2
@writeup "## BMO 2024 P1\n\nLet $ABC$ be an acute-angled triangle with $AC>AB$ and let $D$ be the foot of the $A$-angle bisector on $BC$. The reflections of lines $AB$ and $AC$ in line $BC$ meet $AC$ and $AB$ at points $E$ and $F$ respectively. A line through $D$ meets $AC$ and $AB$ at $G$ and $H$ respectively such that $G$ lies strictly between $A$ and $C$ while $H$ lies strictly between $B$ and $F$. Prove that the circumcircles of $\\triangle EDG$ and $\\triangle FDH$ are tangent to each other.\n"
@title "BMO 2024 P1 · Why the transversal can move"
@layer rays [visible=false]
@layer mirror [visible=false]
@layer arc [visible=false]
@layer touch [visible=false]
@view start [layers=main,-rays,-mirror,-arc,-touch] [ask="The circles already meet at D. Using their chords DG and DH, which angles would force a common tangent?"] [note="The angle from the tangent at D to line DG equals ∠DEG modulo 180°. For the other circle the corresponding angle is ∠DFH. Since DG and DH are the same line, we want ∠DEG = ∠DFH."]
@view reduce [layers=main,rays,-mirror,-arc,-touch] [ask="Because E,G,A and F,H,A are collinear, it suffices that ∠DEA = ∠DFA. What fixed circle would explain this?"] [note="Both angles subtend DA, so it suffices to put D on the circle through A,E,F. G and H have disappeared. We should use the given reflection to understand that circle."]
@view mirror [layers=main,-rays,mirror,-arc,-touch] [ask="Reflection in BC sends AB to BE. Where does it send AC, and therefore their intersection E = BE ∩ AC?"] [note="It sends AC to CF and BE back to AB. Thus E maps to F. The perpendicular bisector of EF is BC, which contains both midpoints of the arcs EF on (AEF)."]
@view midpoints [layers=main,-rays,mirror,arc,-touch] [ask="How are the two lines joining A to the midpoints of arcs EF related to the angle bisectors of AB and AC?"] [note="Each midpoint cuts its arc into two equal arcs. The corresponding chords from A to those midpoints thus bisect the two angles formed by lines AE and AF. The bisectors are distinct since the arc midpoints are antipodal. A is not itself an arc midpoint since A lies off BC. Thus AD, one of the bisectors, meets BC at an arc midpoint."]
@view return [layers=main,rays,-mirror,arc,-touch] [ask="Now A,D,E,F are cyclic. Recover the angle equality and the common tangent."] [note="Cyclicity gives ∠DEA = ∠DFA. Replacing EA by EG and FA by FH gives ∠DEG = ∠DFH as directed angles. The tangent–chord theorem now gives the same tangent at D for both circles."]
@view check [layers=main,-rays,-mirror,-arc,touch] [ask="Could the two circles actually coincide? Which part of the argument depended on where G and H were placed?"] [note="One circle cannot contain the three distinct collinear points G,D,H. Their placement ensures the two triples give proper circles. The angle argument works for every such transversal because the fixed circle ADEF carries the entire equality."]
# Two reflected lines and a transversal through D

A = (-3.1, 3.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = intersect(bisector(B, A, C), segment(B, C))
d = segment(A, D) [color=gray]
P = reflect(A, line(B, C)) [hidden]
E = intersect(line(B, P), line(A, C))
F = intersect(line(C, P), line(A, B))
a = segment(A, E)
b = segment(B, F)
e = segment(B, E) [color=gray, dash=dashed]
f = segment(C, F) [color=gray, dash=dashed]
G = on(segment(A, C), 53/100) [label_angle=270, label_dist=10]
H = intersect(line(B, F), line(D, G))
l = segment(G, H) [color=purple]
u = circumcircle(E, D, G) [color=blue]
v = circumcircle(F, D, H) [color=teal]

de = segment(D, E) [color=orange, layers=rays]
df = segment(D, F) [color=orange, layers=rays]

ef = segment(E, F) [color=orange, layers=mirror]
base = line(B, C) [color=orange, dash=dashed, layers=mirror]
right = mark_right(E, midpoint(E, F), D) [color=orange, layers=mirror]

arc1 = circumcircle(A, E, F) [color=purple, layers=arc]
second = line(A, D) [color=purple, layers=arc]
first = line(B, C) [color=gray, dash=dashed, layers=arc]

common = tangent(D, u) [color=purple, width=2, layers=touch]
