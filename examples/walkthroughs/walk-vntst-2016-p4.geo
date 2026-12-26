@version 2
@writeup "## Vietnam TST 2016 P4\n\nGiven an acute triangle $ABC$ satisfying $\\angle ACB<\\angle ABC<\\angle ACB+\\dfrac{\\angle BAC}{2}$. Let $D$ be a point on $BC$ such that $\\angle ADC=\\angle ACB+\\dfrac{\\angle BAC}{2}$. The tangent to the circumcircle of triangle $ABC$ at $A$ meets $BC$ at $E$. The bisector of $\\angle AEB$ intersects $AD$ and $(ADE)$ at $G$ and $F$, respectively. The line $DF$ meets $AE$ at $H$.\n\na) Prove that the circles with diameters $AE$, $DF$, $GH$ have a common point.\n\nb) On the exterior bisector of $\\angle BAC$ and ray $AC$ take points $K$ and $M$, respectively, satisfying $KB=KD=KM$. On the exterior bisector of $\\angle BAC$ and ray $AB$ take points $L$ and $N$, respectively, satisfying $LC=LD=LN$. The circle through $M$, $N$ and the midpoint $I$ of $BC$ meets $BC$ at $P$ ($P\\ne I$). Prove that $BM$, $CN$, $AP$ are concurrent.\n"
@title "Vietnam TST 2016 P4 · Use two radical axes and a harmonic pair"
@layer part_a [visible=true]
@layer part_b [visible=false]
@layer perp [visible=false]
@layer vectors [visible=false]
@layer result [visible=false]
@layer bisector [visible=false]
@layer chord [visible=false]
@layer other [visible=false]
@layer final [visible=false]
@view read [layers=main,part_a,-part_b,-perp,-vectors,-result,-bisector,-chord,-other,-final] [ask="Write δ=∠ABC−∠ACB. What angles do the tangent and the given condition give at E and D?"] [note="The tangent-chord theorem gives ∠AEB=δ, with E beyond B since B>C. Also ∠ADC=90°−δ/2. Cyclicity gives ∠DAF=∠DEF=δ/2, so AF is perpendicular to BC. Let W be their intersection."]
@view axis [layers=main,part_a,-part_b,perp,-vectors,-result,-bisector,-chord,-other,-final] [ask="The diameter circles on AE and DF both pass through W. Why is WH their radical axis?"] [note="At H their powers are the directed products HA·HE and HD·HF, equal by cyclicity in (ADE). Likewise WG is the radical axis for the diameter circles on AD and EF."]
@view coordinates [layers=main,part_a,-part_b,perp,vectors,-result,-bisector,-chord,-other,-final] [ask="With W as origin take A=(0,a), F=(0,f), D=(d,0), E=(e,0). If H=(h,k), G=(x,y), what do the axes imply?"] [note="The diameter equation on AE is |X|²=(A+E)·X. Subtract the equation for DF and use H to obtain (e−d)h+(a−f)k=0. Similarly (d−e)x+(a−f)y=0, so hy+kx=0."]
@view foot [layers=main,part_a,-part_b,perp,-vectors,result,-bisector,-chord,-other,-final] [ask="For X the projection of G onto WH, |X|²=G·X. Why is (A+E−G)·X zero?"] [note="Power at W gives ed=af. Since G is on EF and AD, we have e−x=ey/f and a−y=ax/d=ex/f. Thus A+E−G=(e/f)(y,x), perpendicular to H by hy+kx=0. So X lies on the diameter circle of AE and hence of DF, and GX⊥XH places it on the third."]
@view switch [layers=main,-part_a,part_b,-perp,-vectors,-result,bisector,-chord,-other,-final] [viewport=-0.85,3.2,34] [frame=380,340] [ask="For part b let U be the internal bisector foot on BC. Why is AD=AU? Reflect B in the external bisector to B′. Where is B′?"] [note="Ray UA makes angle 90°+δ/2 with BC while DA makes 90°−δ/2. Thus AW bisects DU perpendicularly. The reflection B′ lies on the extension of CA beyond A, and KB′=KB. In particular B,D,M,B′ are cyclic."]
@view common [layers=main,-part_a,part_b,-perp,-vectors,-result,bisector,chord,-other,-final] [viewport=-0.85,3.2,34] [frame=380,340] [ask="Because AB′=AB, ∠BB′M=A/2. Why does this put M on (ADU)? What does the other reflection give?"] [note="Directed angles UDM and BB′M agree modulo 180°, and the latter equals UAM. Thus A,D,U,M are cyclic. Similarly A,D,U,N are cyclic. Now ∠AND and ∠AMD equal ∠AUD modulo 180°. Reflection across AW changes UA into DA, so these give similarities AND∼ADB and AMD∼ADC with opposite orientations."]
@view power [layers=main,-part_a,part_b,-perp,-vectors,-result,-bisector,chord,other,-final] [viewport=-0.85,3.2,34] [frame=380,340] [ask="Thus AB·AN=AD²=AC·AM. Set R=MN∩BC. How does comparing the two circle powers at R determine P?"] [note="Since AD=AU<AB<AC, M,N lie inside the sides and MN is not parallel to BC. B,C,M,N lie on a circle. Consequently RB·RC=RM·RN=RI·RP in directed products. With I as origin this reads xᴿ²−IB²=xᴿ(xᴿ−xᴾ), so xᴿxᴾ=IB²."]
@view ceva [layers=main,-part_a,part_b,-perp,-vectors,-result,-bisector,-chord,-other,final] [viewport=-0.85,3.2,34] [frame=380,340] [ask="If xᴿxᴾ=IB² with R exterior, which side ratio does P inherit from R? How does Menelaus turn into Ceva?"] [note="P is interior and BP/PC=BR/RC in unsigned lengths, by substituting xᴾ=IB²/xᴿ. Menelaus for N,M,R gives (AN/NB)(BR/RC)(CM/MA)=1. Substitute the ratio for P and apply the converse of Ceva to obtain the concurrence of AP,BM,CN."]
# The internal and external bisectors of two angles
# Source: https://nguyenvanlinh.wordpress.com/wp-content/uploads/2016/03/vn-tst-2016.pdf#page=3

# English translation of the Vietnamese text.

# In Layers, switch between part_a and part_b for the two figures.

B = (-4, 0) [label_angle=220, label_dist=11]
C = (4, 0)
A = (-1.85, 4)
abc = polygon(A, B, C)
α = angle(B, A, C) / 2 + angle(A, C, B) - angle(A, B, C)
D = intersect(rotate(ray(A, B), A, α), segment(B, C)) [label_angle=65, label_dist=11]
ad = segment(A, D) [color=gray, dash=dashed]
w = circumcircle(A, B, C) [color=gray, layers=part_a]
E = intersect(tangent(A, w), line(B, C)) [layers=part_a]
ae = segment(A, E) [layers=part_a]
be = segment(B, E) [layers=part_a]
v = circumcircle(A, D, E) [color=gray, dash=dashed, layers=part_a]
b = bisector(A, E, B) [hidden]
G = intersect(b, ad) [label_angle=165, label_dist=10, layers=part_a]
F = intersect(b, v, other(E)) [label_angle=95, label_dist=10, layers=part_a]
H = intersect(line(D, F), line(A, E)) [layers=part_a]
ah = segment(A, H) [layers=part_a]
dh = segment(D, H) [layers=part_a]
ef = segment(E, F) [layers=part_a]
gh = segment(G, H) [color=gray, layers=part_a]
c_1 = diameter_circle(A, E) [color=blue, layers=part_a]
c_2 = diameter_circle(D, F) [color=teal, layers=part_a]
c_3 = diameter_circle(G, H) [color=purple, layers=part_a]
X = intersect(radical_axis(c_1, c_2), radical_axis(c_1, c_3)) [color=purple, label_angle=315, label_dist=11, layers=result]
a = ext_bisector(B, A, C) [color=gray, layers=part_b]
K = intersect(a, perp_bisector(B, D)) [layers=part_b]
M = intersect(ray(A, C), circle(K, B), near(C)) [layers=part_b]
L = intersect(a, perp_bisector(C, D)) [layers=part_b]
N = intersect(ray(A, B), circle(L, C), near(B)) [label_angle=145, label_dist=11, layers=part_b]
kb = segment(K, B) [color=blue, dash=dashed, layers=part_b]
kd = segment(K, D) [color=blue, dash=dashed, layers=part_b]
km = segment(K, M) [color=blue, dash=dashed, layers=part_b]
lc = segment(L, C) [color=teal, dash=dashed, layers=part_b]
ld = segment(L, D) [color=teal, dash=dashed, layers=part_b]
ln = segment(L, N) [color=teal, dash=dashed, layers=part_b]
I = midpoint(B, C) [layers=part_b]
s = circumcircle(M, N, I) [color=purple, layers=part_b]
P = intersect(line(B, C), s, other(I)) [label_angle=265, label_dist=11, layers=part_b]
bm = line(B, M) [color=blue, layers=part_b]
cn = line(C, N) [color=teal, layers=part_b]
ap = line(A, P) [color=purple, layers=part_b]
Y = intersect(bm, cn) [color=purple, layers=final]

W = intersect(line(A, F), line(B, C)) [color=orange, layers=perp]
aw = segment(A, W) [color=orange, layers=perp]
hw = line(H, W) [color=blue, layers=perp]
claim on(W, c_1)
claim on(W, c_2)

wg = line(W, G) [color=purple, layers=vectors]
ad1 = diameter_circle(A, D) [color=orange, layers=vectors]
ef1 = diameter_circle(E, F) [color=orange, layers=vectors]

gx = segment(G, X) [color=orange, layers=result]
claim on(X, c_1)
claim on(X, c_2)
claim on(X, c_3)
claim perpendicular(gx, hw)

U = intersect(bisector(B, A, C), line(B, C)) [color=orange, layers=bisector]
au = segment(A, U) [color=orange, layers=bisector]
B1 = reflect(B, a) [label="B′", color=teal, label_angle=45, label_dist=11, layers=bisector]
bb = segment(B, B1) [color=teal, layers=bisector]
c4 = circle(K, B) [color=gray, layers=bisector]
claim on(B1, c4)
claim on(B1, line(A, C))
claim AD = AU

aux = circumcircle(A, D, M) [color=orange, layers=chord]
claim on(U, aux)
claim on(N, aux)

R = intersect(line(M, N), line(B, C)) [color=orange, label_angle=125, label_dist=10, layers=other]
mr = segment(M, R) [color=orange, layers=other]
cr = circumcircle(B, C, N) [color=teal, layers=other]
claim on(M, cr)

claim on(Y, ap)
