@version 2
@writeup "## Vietnam TST 2022 P4\n\nAn acute, non-isosceles triangle $ABC$ is inscribed in a circle with centre $O$. A line go through $O$ and midpoint $I$ of $BC$ intersects $AB, AC$ at $E, F$ respectively. Let $D, G$ be reflections to $A$ over $O$ and circumcentre of $(AEF)$, respectively. Let $K$ be the reflection of $O$ over circumcentre of $(OBC)$.\n\n$a)$ Prove that $D, G, K$ are collinear.\n\n$b)$ Let $M, N$ are points on $KB, KC$ that $IM\\perp AC$, $IN\\perp AB$. The midperpendiculars of $IK$ intersects $MN$ at $H$. Assume that $IH$ intersects $AB, AC$ at $P, Q$ respectively. Prove that the circumcircle of $\\triangle APQ$ intersects $(O)$ the second time at a point on $AI$.\n"
@title "Vietnam TST 2022 P4 · Use the midpoint as origin twice"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer right [visible=false]
@layer line [visible=false]
@layer normal [visible=false]
@layer circle [visible=false]
@layer goal [visible=false]
@view read [layers=main,part_a,-part_b,-right,-line,-normal,-circle,-goal] [ask="Put B=(−1,0), C=(1,0), I=(0,0), A=(a,h), O=(0,o). Why does the diameter OK give a simple coordinate for K?"] [note="Power at I in (OBC) gives o·yₖ=−1, so K=(0,−1/o). Also 2oh=a²+h²−1. Write z=h−2o=(1−a²)/h. Then D=(−a,−z). Acuteness gives h,o,z>0 and a≠0 by the scalene hypothesis."]
@view antipode [layers=main,part_a,-part_b,right,-line,-normal,-circle,-goal] [ask="E,F have heights h/(1+a), h/(1−a). What linear equations determine the antipode G=(x,y) of A?"] [note="Because AG is a diameter, GE⊥AB and GF⊥AC. Therefore (1+a)x+hy=h²/(1+a) and (a−1)x+hy=h²/(1−a). Subtracting gives x=−ah/z. Substituting gives y=(1+a²)/z."]
@view multiple [layers=main,part_a,-part_b,right,line,-normal,-circle,-goal] [ask="The first coordinates suggest G−K=(h/z)(D−K). Does the second coordinate agree?"] [note="Multiply the second-coordinate equation by z. We need 1+a²+z/o=−hz+h/o. This follows from hz=1−a² and h−z=2o. Thus D,G,K lie on the same line."]
@view switch [layers=main,-part_a,part_b,-right,-line,-normal,-circle,-goal] [ask="For part b the lines KB, KC satisfy oy=−1∓x. Use IM⊥AC and IN⊥AB. What are M and N?"] [note="The conditions for M are oy=−1−x and hy=(1−a)x. They give M=(−h,−(1−a))/(h+o(1−a)). Similarly N=(h,−(1+a))/(h+o(1+a))."]
@view normal [layers=main,-part_a,part_b,-right,-line,normal,-circle,-goal] [ask="Both points satisfy ax+(h+o)y=−1. At H we have 2oy=−1. What is the direction of IH?"] [note="Subtract the second equation from the first. We get ax+(h−o)y=0, so IH is perpendicular to AO. It is therefore parallel to the tangent of (O) at A. This is the bridge back to pure angle chasing."]
@view chase [layers=main,-part_a,part_b,-right,-line,normal,circle,-goal] [ask="PQ is parallel to the tangent at A. Why are P,Q,B,C cyclic? What equality follows at I?"] [note="With directed angles, ∠QPB equals the angle from the tangent at A to AB, which is ∠ACB=∠QCB modulo 180°. Hence P,Q,B,C are cyclic. Signed powers give IP·IQ=IB·IC."]
@view check [layers=main,-part_a,part_b,-right,-line,-normal,-circle,goal] [ask="The circles (APQ) and (O) have equal power at I and share A. Why must there be a second meet L on AI?"] [note="The radical axis is AI. The circles are distinct because P is on AB and differs from A,B. The line AI cuts (O) again as I lies inside it. That second intersection L has zero power on both circles, as required."]
# Three point reflections and a chord through a midpoint
# Source: https://artofproblemsolving.com/community/c6h2832981p25073453

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0)
C = (4, 0)
A = (-1.625, 6) [label_angle=150]
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
w = circle(O, A) [color=gray]
I = midpoint(B, C) [label_angle=149, label_dist=9]
oi = line(O, I) [color=gray]
E = intersect(oi, line(A, B)) [layers=part_a]
F = intersect(oi, line(A, C)) [layers=part_a]
ae = segment(A, E) [layers=part_a]
U = circumcenter(A, E, F) [label="", color=blue, layers=part_a]
V = circumcenter(O, B, C) [label="", color=teal, layers=part_a]
u = circle(U, A) [color=blue, layers=part_a]
v = circle(V, O) [color=teal, layers=part_a]
D = reflect(A, O) [layers=part_a]
G = reflect(A, U) [layers=part_a]
K = reflect(O, V)
ad = segment(A, D) [color=gray, layers=part_a]
ag = segment(A, G) [color=blue, layers=part_a]
ok = segment(O, K) [color=teal, layers=part_a]
dg = line(D, G) [color=purple, layers=line]
M = intersect(line(K, B), perp(I, line(A, C))) [layers=part_b]
N = intersect(line(K, C), perp(I, line(A, B))) [layers=part_b]
kb = segment(K, B) [layers=part_b]
kc = segment(K, C) [layers=part_b]
im = segment(I, M) [color=blue, layers=part_b]
in = segment(I, N) [color=blue, layers=part_b]
mn = line(M, N) [color=teal, layers=part_b]
l = perp_bisector(I, K) [color=gray, dash=dashed, layers=part_b]
H = intersect(mn, l) [layers=part_b]
ih = line(I, H) [color=teal, layers=part_b]
P = intersect(ih, line(A, B)) [label_angle=220, label_dist=13, layers=part_b]
Q = intersect(ih, line(A, C)) [layers=part_b]
bp = segment(B, P) [layers=part_b]
s = circumcircle(A, P, Q) [color=purple, layers=goal]
ai = line(A, I) [color=purple, layers=goal]
L = intersect(s, w, other(A)) [color=purple, label_angle=315, label_dist=11, layers=goal]

eg = segment(E, G) [color=orange, layers=right]
fg = segment(F, G) [color=orange, layers=right]
claim perpendicular(eg, line(A, B))
claim perpendicular(fg, line(A, C))

claim on(K, dg)

ao = line(A, O) [color=orange, layers=normal]
ta = tangent(A, w) [color=orange, layers=normal]
claim perpendicular(ih, ao)
claim parallel(ta, ih)

aux = circumcircle(B, C, P) [color=teal, layers=circle]
claim on(Q, aux)

claim on(L, ai)
claim on(L, w)
