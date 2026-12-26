@version 2
@writeup "## Vietnam TST 2020 P6\n\nIn the scalene acute triangle $ABC$, $O$ is the circumcenter. $AD, BE, CF$ are three altitudes. And $H$ is the orthocenter. Let $G$ be the reflection point of $O$ through $BC$. Draw the diameter $EK$ in $\\odot (GHE)$, and the diameter $FL$ in $\\odot (GHF)$.\n\na) If $AK, AL$ and $DE, DF$ intersect at $U, V$ respectively, prove that $UV\\parallel EF$.\n\nb) Suppose $S$ is the intersection of the two tangents of the circumscribed circle of $\\triangle ABC$ at $B$ and $C$. $T$ is the intersection of $DS$ and $HG$. And $M,N$ are the projection of $H$ on $TE,TF$ respectively. Prove that $M,N,E,F$ are concyclic.\n"
@title "Vietnam TST 2020 P6 · Use one normal for both parts"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer units [visible=false]
@layer connect [visible=false]
@layer same [visible=false]
@layer second [visible=false]
@layer result [visible=false]
@view read [layers=main,part_a,-part_b,-units,-connect,-same,-second,-result] [ask="Set B=(−1,0), C=(1,0), A=(a,h), O=(0,o). Why is H=(a,h−2o)? What is special about the vector H−G?"] [note="The radius equation gives 2oh=a²+h²−1. Since BH⊥AC, the height of H is (1−a²)/h=h−2o. With G=(0,−o) we obtain H−G=A+G=(A+H)/2. Denote this last point by J."]
@view normal [layers=main,part_a,-part_b,units,-connect,-same,-second,-result] [ask="E,F lie on the circle of diameter BC and on the circle of diameter AH. What are J·E and J·F?"] [note="Both E and F have norm 1 and distance o from J. Since |J|²=1+o², expanding |E−J|²=o² yields J·E=1 and likewise J·F=1. In particular HG is perpendicular to EF."]
@view antipodes [layers=main,part_a,-part_b,-units,connect,-same,-second,-result] [ask="Since EK is a diameter, HK⊥HE. Write K=H+t(E−A). How does GK⊥GE determine t?"] [note="The first relation uses HE⊥AC. The second gives 0=(J+t(E−A))·(E−G). Here J·(E−G)=1−J·G and (E−A)·(E−G)=1−J·E+A·G=−oh. Hence t=(1−J·G)/(oh)>0."]
@view equal [layers=main,part_a,-part_b,-units,connect,same,-second,-result] [ask="Exactly the same t gives L=H+t(F−A). Why do the lines from A then cut DE and DF at matching fractions?"] [note="We have H=A+(2o/h)(D−A). Thus K−A=(2o/h)(D−A)+t(E−A). Dividing by 2o/h+t puts a point of AK on DE. Hence U=D+t(E−D)/(2o/h+t). The same formula with F yields V."]
@view switch [layers=main,-part_a,part_b,-units,-connect,-same,-second,-result] [ask="Subtracting those formulas gives UV∥EF. For part b, how can equal powers at T prove the required cyclicity?"] [note="On the two lines TE and TF we want the signed equality TE·TM=TF·TN. Since M and N are projections, signed products can be expressed as dot products."]
@view power [layers=main,-part_a,part_b,-units,-connect,-same,second,-result] [ask="The first product is (E−T)·(H−T). What remains on subtracting the second product?"] [note="The difference is (E−F)·(H−T), zero because T lies on HG and HG⊥EF. By the converse of the secant power theorem, M,N,E,F lie on a circle."]
@view check [layers=main,-part_a,part_b,-units,-connect,-same,second,result] [ask="Which part of the construction of T did the proof actually use? Can we generalise the result?"] [note="Only T on HG was needed for the dot products. Any T on this normal gives equal signed products whenever the projection configuration is defined and nondegenerate. The two tangents select one member of this family."]
# Reflected circumcenter and diameters through two feet
# Source: https://artofproblemsolving.com/community/c6h2167674p16110032

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0)
C = (4, 0)
A = (-0.75, 10.875)
abc = polygon(A, B, C)

D = foot(A, line(B, C)) [label_angle=210, label_dist=9]
E = foot(B, line(C, A))
F = foot(C, line(A, B))
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]

O = circumcenter(A, B, C)
H = orthocenter(A, B, C) [label_angle=115, label_dist=7]
G = reflect(O, line(B, C))
og = segment(O, G) [color=gray, dash=dashed]
u = circumcircle(G, H, E) [color=blue, layers=part_a]
v = circumcircle(G, H, F) [color=teal, layers=part_a]
K = reflect(E, circumcenter(G, H, E)) [layers=part_a]
L = reflect(F, circumcenter(G, H, F)) [layers=part_a]
ek = segment(E, K) [color=blue, dash=dashed, layers=part_a]
fl = segment(F, L) [color=teal, dash=dashed, layers=part_a]
U = intersect(line(A, K), line(D, E)) [layers=part_a]
V = intersect(line(A, L), line(D, F)) [layers=part_a]
ak = segment(A, K) [color=blue, layers=part_a]
al = segment(A, L) [color=teal, layers=part_a]
de = segment(D, E) [color=blue, layers=part_a]
df = segment(D, F) [color=teal, layers=part_a]
uv = segment(U, V) [color=purple, layers=same]
ef = segment(E, F) [color=purple, layers=part_a]
w = circle(O, A) [color=gray, layers=part_b]
S = intersect(tangent(B, w), tangent(C, w)) [layers=part_b]
bs = segment(B, S) [layers=part_b]
cs = segment(C, S) [layers=part_b]
ds = segment(D, S) [layers=part_b]
hg = segment(H, G) [layers=part_b]
T = intersect(line(D, S), line(H, G)) [label_angle=235, label_dist=11, layers=part_b]
te = segment(T, E) [color=blue, layers=part_b]
tf = segment(T, F) [color=teal, layers=part_b]
M = foot(H, line(T, E)) [layers=part_b]
N = foot(H, line(T, F)) [layers=part_b]
hm = segment(H, M) [color=blue, dash=dashed, layers=part_b]
hn = segment(H, N) [color=teal, dash=dashed, layers=part_b]
s = circumcircle(M, N, E) [color=purple, layers=result]

I = midpoint(B, C) [color=orange, label_angle=315, label_dist=10, layers=units]
J = midpoint(A, H) [color=orange, label_angle=145, label_dist=13, layers=units]
unit = circle(I, B) [color=orange, layers=units]
aux = circle(J, A) [color=gray, layers=units]
claim on(E, unit)
claim on(F, unit)
claim on(E, aux)
claim on(F, aux)

hk = segment(H, K) [color=blue, layers=connect]
hl = segment(H, L) [color=teal, layers=connect]
gk = segment(G, K) [color=blue, layers=connect]
ge = segment(G, E) [color=blue, layers=connect]
claim parallel(hk, line(A, C))
claim perpendicular(gk, ge)

kl = segment(K, L) [color=orange, layers=same]
claim parallel(kl, ef)
claim parallel(uv, ef)

ef2 = segment(E, F) [color=orange, layers=second]
claim perpendicular(ef2, hg)

claim on(F, s)
