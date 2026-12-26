@version 2
@writeup "## Vietnam TST 2020 P2\n\nIn acute $\\triangle ABC$, $O$ is the circumcenter, $I$ is the incenter. The incircle touches $BC,CA,AB$ at $D,E,F$. And the points $K,M,N$ are the midpoints of $BC,CA,AB$ respectively.\n\na) Prove that the lines passing through $D,E,F$ in parallel with $IK,IM,IN$ respectively are concurrent.\n\nb) Points $T,P,Q$ are the middle points of the major arc $BC,CA,AB$ on $\\odot ABC$. Prove that the lines passing through $D,E,F$ in parallel with $IT,IP,IQ$ respectively are concurrent.\n"
@title "Vietnam TST 2020 P2 · Find the common points with vectors from I"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer radii [visible=false]
@layer point [visible=false]
@layer normals [visible=false]
@layer point2 [visible=false]
@view read [layers=main,part_a,-part_b,-radii,-point,-normals,-point2] [ask="Set I at the origin. Let a=BC,b=CA,c=AB and s be the semiperimeter. How do equal tangent lengths express D?"] [note="BD=s−b and DC=s−c by subtracting the tangent lengths at the three vertices. Hence aD=(s−c)B+(s−b)C. Keep B and C separate so we can compare their coefficients."]
@view weights [layers=main,part_a,-part_b,radii,-point,-normals,-point2] [ask="Why is aA+bB+cC=0? What happens if we subtract D from the symmetric vector X=−A−B−C?"] [note="The three triangles at I have the same height to the corresponding sides, so their areas are proportional to a,b,c. These are the barycentric weights of I. Eliminating A gives a(X−D)=(b−a−s+c)B+(c−a−s+b)C."]
@view common [layers=main,part_a,-part_b,-radii,point,-normals,-point2] [ask="Thus a(X−D)=(s−2a)(B+C). Why does this prove concurrence even when s=2a?"] [note="B+C=2K since I is the origin. Thus X belongs to the line through D parallel to IK. If the coefficient vanishes, X=D already belongs to that line. Cycling the same argument puts X on both remaining lines."]
@view switch [layers=main,-part_a,part_b,-radii,-point,-normals,-point2] [ask="Now write r and R for the inradius and circumradius. How does OT compare with ID? Why does it matter that T is on the major arc?"] [note="Both are perpendicular to BC. The major arc midpoint is on the same side of BC as A, and lies in the direction opposite to ID from O. Hence OT as a vector is −(R/r)D. The same scale applies at P and Q."]
@view scale [layers=main,-part_a,part_b,-radii,-point,normals,-point2] [ask="Since T=O−(R/r)D, can you rearrange to get the same fixed endpoint for all three parallels?"] [note="Multiply the equation by r/R. We get (r/R)T=(r/R)O−D. Thus Y=(r/R)O lies on the line through D parallel to IT and, cyclically, on the other two lines."]
@view transfer [layers=main,-part_a,part_b,-radii,-point,-normals,point2] [ask="Y lies on IO with IY=(r/R)IO. Where would the common point move if we used all three opposite arc midpoints?"] [note="All three signed radial terms change sign, giving −(r/R)O in these coordinates. The new point is the reflection of Y in I. When I=O both constructions give I."]
# Incircle contacts and parallels through them
# Source: https://artofproblemsolving.com/community/c6h2164996p16075372

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0)
C = (4, 0)
A = (-0.875, 4.5)
abc = polygon(A, B, C)

O = circumcenter(A, B, C) [label_angle=330, label_dist=9]
I = incenter(A, B, C) [label_angle=170, label_dist=11]
u = circle(I, foot(I, line(B, C))) [color=gray]
D = foot(I, line(B, C)) [label_angle=225]
E = foot(I, line(C, A))
F = foot(I, line(A, B))
K = midpoint(B, C) [layers=part_a]
M = midpoint(C, A) [layers=part_a]
N = midpoint(A, B) [layers=part_a]
ik = segment(I, K) [color=blue, dash=dashed, layers=part_a]
im = segment(I, M) [color=teal, dash=dashed, layers=part_a]
in = segment(I, N) [color=purple, dash=dashed, layers=part_a]
d = parallel(D, line(I, K)) [color=blue, layers=part_a]
e = parallel(E, line(I, M)) [color=teal, layers=part_a]
f = parallel(F, line(I, N)) [color=purple, layers=part_a]
X = intersect(d, e) [color=purple, layers=point]
w = circle(O, A) [color=gray, layers=part_b]
T = intersect(perp_bisector(B, C), w, same_side(A, line(B, C))) [layers=part_b]
P = intersect(perp_bisector(C, A), w, same_side(B, line(C, A))) [layers=part_b]
Q = intersect(perp_bisector(A, B), w, same_side(C, line(A, B))) [layers=part_b]
it = segment(I, T) [color=blue, dash=dashed, layers=part_b]
ip = segment(I, P) [color=teal, dash=dashed, layers=part_b]
iq = segment(I, Q) [color=purple, dash=dashed, layers=part_b]
d' = parallel(D, line(I, T)) [color=blue, layers=part_b]
e' = parallel(E, line(I, P)) [color=teal, layers=part_b]
f' = parallel(F, line(I, Q)) [color=purple, layers=part_b]
Y = intersect(d', e') [color=purple, label_angle=10, label_dist=10, layers=point2]

id = segment(I, D) [color=blue, layers=radii]
ie = segment(I, E) [color=teal, layers=radii]
iff = segment(I, F) [color=purple, layers=radii]
claim ID = IE
claim IE = IF

g = centroid(A, B, C) [color=orange, label="G", label_angle=0, label_dist=10, layers=point]
gx = line(g, I) [color=orange, layers=point]
claim on(X, f)
claim on(X, gx)

ot = segment(O, T) [color=orange, layers=normals]
id2 = segment(I, D) [color=orange, layers=normals]
claim parallel(ot, id2)

io = segment(I, O) [color=orange, layers=point2]
claim on(Y, f')
claim on(Y, io)
