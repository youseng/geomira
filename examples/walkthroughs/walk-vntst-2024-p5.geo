@version 2
@writeup "## Vietnam TST 2024 P5\n\nLet incircle $(I)$ of triangle $ABC$ touch the sides $BC,CA,AB$ at $D,E,F$ respectively. Let $(O)$ be the circumcircle of $ABC$. Ray $EF$ meets $(O)$ at $M$. Tangents at $M$ and $A$ of $(O)$ meet at $S$. Tangents at $B$ and $C$ of $(O)$ meet at $T$. Line $TI$ meets $OA$ at $J$. Prove that $\\angle ASJ=\\angle IST$.\n"
@title "Vietnam TST 2024 P5 · Check a tangent and the direction of two rays"
@layer base [visible=true]
@layer tangent [visible=false]
@layer goal [visible=false]
@layer inc [visible=false]
@layer other [visible=false]
@layer vectors [visible=false]
@layer circle [visible=false]
@layer test [visible=false]
@view read [layers=main,base,-tangent,-goal,-inc,-other,-vectors,-circle,-test] [ask="Check the angle convention as we go. Let MD meet the incircle again at X. How could a Pascal lemma put X on ST?"] [note="For four points U,V,W,Z of a circle, the tangent meets for U,V and W,Z lie on one line with UW∩VZ and UZ∩VW. This follows by Pascal on U,U,W,V,V,Z and on W,W,U,Z,Z,V. We use this lemma on each circle."]
@view tangency [layers=main,base,tangent,-goal,inc,-other,-vectors,-circle,-test] [ask="The lemma puts CM∩AB and BM∩AC on ST. Why do both points also lie on the tangent at X?"] [note="Apply the lemma on D,E,F,X. The tangent meet for D,E is C and the crossing DX∩EF is M. Thus the tangent meet for F,X is on CM and AB, namely CM∩AB. Pairing D,F instead puts the tangent meet for E,X at BM∩AC. Hence ST is tangent at X."]
@view polar [layers=main,base,tangent,-goal,inc,other,-vectors,-circle,-test] [ask="Let Y be the other contact from T and H the projection of I on SA. We want A,H,X,Y cyclic. Why try P=SA∩EF?"] [note="A,H,E,F lie on the circle of diameter AI. Thus PA·PH=PE·PF in signed products. If P lies on XY this also equals PX·PY by the incircle. The line XY is the polar of T. Since EF is the polar of A, it suffices to prove IP⊥AT. P is beyond the displayed arcs."]
@view compute [layers=main,base,-tangent,-goal,-inc,-other,vectors,-circle,-test] [ask="Use A as origin, B=cu, C=bv with unit u,v and u·v=g. Write I=k(u+v). Why are P=t(bu−cv) and t(b−c)=k(1+g)?"] [note="Since O·u=c/2 and O·v=b/2, the tangent through A has direction bu−cv. The incircle radius squared is k²(1−g²). The polar equation P·I=|I|²−k²(1−g²) gives kt(b−c)(1+g)=k²(1+g)²."]
@view cyclic [layers=main,base,-tangent,-goal,inc,other,-vectors,circle,-test] [ask="AT is the A-symmedian, parallel to bu+cv. What does t(b−c)=k(1+g) say about (P−I)·(bu+cv)?"] [note="The dot product is t(b²−c²)−k(b+c)(1+g)=0. Thus (P−I)·(T−I)=(P−I)·(A−I), placing P on the polar XY and proving A,H,X,Y cyclic. The symmedian direction follows from equal tangents TB,TC and the sine rule, or by reflecting the median cu+bv in AI."]
@view mid [layers=main,base,tangent,goal,inc,other,-vectors,circle,-test] [ask="Let L be the centre of (AHXY). Why is 2L−I=J? What does J then have to do with the reflections of I in SA and ST?"] [note="L lies on TI as the perpendicular bisector of XY. Its projection onto SA is the midpoint of AH. Hence 2L−I is on TI and projects to A, making it J. Also J is equidistant from 2H−I and 2X−I. Thus SJ bisects their directions from S, giving ∠ASJ=∠IST modulo 180°."]
@view sign [layers=main,base,tangent,goal,inc,-other,-vectors,-circle,-test] [ask="For ordinary angles ∠ASJ is acute. Since X is the foot from I to ST, which side of tangent SA must T occupy?"] [note="The second angle is acute exactly when X lies on ray ST. X is inside the circumcircle, so T must be on the same side of SA as O. By polarity on (O), this says (T−O)·(A−O)<OA², equivalent to A and O lying on the same side of BC. Thus ordinary equality holds for acute A. Auxiliary coincidences follow by continuity wherever the problem is defined."]
@view counter [layers=main,-base,-tangent,-goal,-inc,-other,-vectors,-circle,test] [viewport=1.6,4.75,28] [frame=380,380] [ask="With obtuse A the ordinary angles are supplementary. In this second example, can you tell which one exceeds 90°?"] [note="For A=(0,3), B=(−4,0), C=(36/5,0), substitution gives S=(−63/80,14/5), T=(8/5,1568/165), I=(1/5,7/5), J=(112/395,744/395). Thus ∠ASJ≈54.8° and ∠IST≈125.2°. The printed statement needs a directed-angle convention or an acute angle at A."]
# Tangents from two points and a contact chord
# Source: https://artofproblemsolving.com/community/c6h3286639p30284280

B = (-4, 0) [layers=base]
C = (4, 0) [layers=base]
A = (-1.875, 10.875) [layers=base]
abc = polygon(A, B, C) [layers=base]

I = incenter(A, B, C) [layers=base]
i = incircle(A, B, C) [color=teal, layers=base]
D = foot(I, line(B, C)) [label_angle=115, label_dist=7, layers=base]
E = foot(I, line(C, A)) [layers=base]
F = foot(I, line(A, B)) [layers=base]

O = circumcenter(A, B, C) [layers=base]
w = circle(O, A) [color=gray, layers=base]
M = intersect(ray(E, F), w, near(F)) [layers=base]
em = segment(E, M) [color=teal, layers=base]
S = intersect(tangent(M, w), tangent(A, w)) [layers=base]
T = intersect(tangent(B, w), tangent(C, w)) [layers=base]
sm = segment(S, M) [color=blue, layers=base]
sa = segment(S, A) [color=blue, layers=base]
tb = segment(T, B) [color=teal, layers=base]
tc = segment(T, C) [color=teal, layers=base]
J = intersect(line(T, I), line(O, A)) [label_angle=205, label_dist=7, layers=base]
tj = segment(T, J) [color=gray, dash=dashed, layers=goal]
oa = segment(O, A) [color=gray, dash=dashed, layers=goal]
sj = segment(S, J) [color=blue, layers=goal]
si = segment(S, I) [color=purple, layers=goal]
st = segment(S, T) [color=purple, layers=tangent]

X = intersect(line(M, D), i, other(D)) [color=orange, layers=inc]
md = segment(M, D) [color=orange, layers=inc]
ix = segment(I, X) [color=teal, layers=inc]
claim on(X, line(S, T))
claim perpendicular(ix, st)

Y = reflect(X, line(T, I)) [color=teal, layers=other]
H = foot(I, S, A) [color=blue, layers=other]
ih = segment(I, H) [color=blue, layers=other]
xy = line(X, Y) [color=orange, layers=other]
claim on(Y, i)

ai = segment(A, I) [color=orange, layers=vectors]
at = segment(A, T) [color=orange, layers=vectors]
ef = line(E, F) [color=teal, layers=vectors]

aux = circumcircle(A, H, X) [color=orange, layers=circle]
L = center(aux) [color=orange, layers=circle]
claim on(Y, aux)
claim collinear(I, L, J)
claim IL = LJ
claim angle(A, S, J) = angle(I, S, T)

A0 = (0, 3) [label="A", label_angle=60, label_dist=14, layers=test]
B0 = (-4, 0) [label="B", layers=test]
C0 = (36/5, 0) [label="C", layers=test]
tri0 = polygon(A0, B0, C0) [layers=test]
I0 = incenter(A0, B0, C0) [label="I", label_angle=230, label_dist=12, layers=test]
S0 = intersect(tangent(A0, circumcircle(A0, B0, C0)), tangent(intersect(ray(foot(I0, C0, A0), foot(I0, A0, B0)), circumcircle(A0, B0, C0), near(B0)), circumcircle(A0, B0, C0))) [label="S", label_angle=155, label_dist=15, layers=test]
T0 = intersect(tangent(B0, circumcircle(A0, B0, C0)), tangent(C0, circumcircle(A0, B0, C0))) [label="T", layers=test]
J0 = intersect(line(T0, I0), line(circumcenter(A0, B0, C0), A0)) [label="J", label_angle=0, label_dist=15, layers=test]
j0 = segment(T0, I0) [color=teal, layers=test]
sa0 = segment(S0, A0) [color=blue, layers=test]
sj0 = segment(S0, J0) [color=blue, layers=test]
si0 = segment(S0, I0) [color=purple, layers=test]
st0 = segment(S0, T0) [color=purple, layers=test]
claim collinear(T0, J0, I0)
