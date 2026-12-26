@version 2
@writeup "## Malaysian Squad Selection Test 2024 P8\n\nGiven a triangle $ABC$, let $I$ be the incenter, and $J$ be the $A$-excenter. A line $\\ell$ through $A$ perpendicular to $BC$ intersect the lines $BI$, $CI$, $BJ$, $CJ$ at $P$, $Q$, $R$, $S$ respectively. Suppose the angle bisector of $\\angle BAC$ meet $BC$ at $K$, and $L$ is a point such that $AL$ is a diameter in $(ABC)$.\n\nProve that the line $KL$, $\\ell$, and the line through the centers of circles $(IPQ)$ and $(JRS)$, are concurrent.\n"
@title "Malaysian Squad Selection Test 2024 P8 · Use half-angle slopes on the altitude"
@layer bisects [visible=false]
@layer mainline [visible=false]
@layer discs [visible=false]
@layer connection [visible=false]
@layer diameterpart [visible=false]
@layer target [visible=false]
@view read [layers=main,-bisects,-mainline,-discs,-connection,-diameterpart,-target] [viewport=-4.0,1,6.5] [frame=370,405] [ask="Take BC horizontal with A=(0,2), B=(b,0), C=(c,0), b<c. Set u=tan(B/2), v=tan(C/2). What are b and c?"] [note="Using cot B=−b/2 and cot C=c/2 with the half-angle identity gives b=u−1/u and c=1/v−v. This allows an obtuse angle at B or C. The internal bisectors have slopes u and −v, and the external ones have slopes −1/u and 1/v."]
@view heights [layers=main,bisects,-mainline,-discs,-connection,-diameterpart,-target] [viewport=-4.0,1,6.5] [frame=370,405] [ask="For b=u−1/u and c=1/v−v, use slopes u,−v,−1/u,1/v on BI,CI,BJ,CJ. What are the heights p,q,r,s of P,Q,R,S?"] [note="At x=0 the intercepts are p=−ub=1−u², q=vc=1−v², r=b/u=1−1/u² and s=−c/v=1−1/v². Write d=u−v and t=uv. We have 0<t<1 since the sum of the two half-angles is below 90°."]
@view points [layers=main,bisects,mainline,-discs,-connection,-diameterpart,-target] [viewport=-4.0,1,6.5] [frame=370,405] [ask="Use p=1−u², q=1−v², r=1−1/u², s=1−1/v². With d=u−v and t=uv, what are I and J?"] [note="Equate y=p+ux=q−vx for I, giving I=(d,1−t). For J solve y=r−x/u=s+x/v to obtain J=(d/t,1−1/t). We require d≠0, since in the isosceles case the triples defining the circles collapse."]
@view centres [layers=main,-bisects,-mainline,discs,-connection,-diameterpart,-target] [viewport=-4.0,1,6.5] [frame=370,405] [ask="I=(d,1−t), J=(d/t,1−1/t). A circle through P,Q has equation x²+(y−p)(y−q)=2hx. What are its centre U and the analogous V?"] [note="The centre is (h,(p+q)/2). At I the two factors are ud and −vd, so 2h=d(1−t). For the other circle their analogues are −(d/t)/u and (d/t)/v. Thus V has abscissa d(1−1/t)/(2t)=−h/t² and height (r+s)/2. Here h≠0 since d≠0 and 0<t<1."]
@view combine [layers=main,-bisects,-mainline,discs,connection,-diameterpart,-target] [viewport=-4.0,1,6.5] [frame=370,405] [ask="U and V have abscissas h and −h/t². Which weighted mean gives the height where UV meets ℓ? Use their heights (p+q)/2,(r+s)/2."] [note="The point (U+t²V)/(1+t²) has abscissa zero. Its height is (p+q+t²(r+s))/(2(1+t²))=(1−u²)(1−v²)/(1+t²)=−bct/(1+t²). Now we need the same expression from KL."]
@view diameter [layers=main,-bisects,mainline,-discs,-connection,diameterpart,-target] [viewport=-4.0,1,6.5] [frame=370,405] [ask="The target height is −bct/(1+t²). Use A=(0,2) and I=(d,1−t) to locate K. How does the diameter AL locate L?"] [note="AI meets y=0 at K=(2d/(1+t),0). The midpoint of AL is on the perpendicular bisector of BC, so L has first coordinate b+c=d(1+t)/t. Since BL⊥BA, the dot product (c,Lᵧ)·(−b,2)=0 gives Lᵧ=bc/2."]
@view meet [layers=main,-bisects,-mainline,-discs,-connection,diameterpart,target] [viewport=-4.0,1,6.5] [frame=370,405] [ask="We have Lₓ/Kₓ=(1+t)²/(2t) and Lᵧ=bc/2. What is the height of KL at x=0?"] [note="Interpolating from K, the height is Lᵧ/(1−Lₓ/Kₓ)=(bc/2)/(1−(1+t)²/(2t))=−bct/(1+t²). This equals the height previously obtained from UV. The common point is on ℓ as required."]
@view check [layers=main,-bisects,-mainline,discs,connection,-diameterpart,target] [viewport=-4.0,1,6.5] [frame=370,405] [ask="Both heights equal −bct/(1+t²). Why is the argument still valid if the foot of the altitude is outside BC?"] [note="We used signed coordinates b,c and slope intercepts throughout. Whether b and c have the same sign affects only the sign of the resulting height. The denominator 1+t² stays positive."]
# A diameter and four points on an altitude
# Source: https://artofproblemsolving.com/community/c6h3393478p32406108

# Day 2, August 25, 2024.

A = (-9.5, 16) [label_angle=145, label_dist=10]
B = (-3, -0.5) [label_angle=305, label_dist=11]
C = (3, 0.5) [label_angle=0, label_dist=12]
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=70, label_dist=10]
J = excenter(A, B, C) [label_angle=315, label_dist=11]
l = perpendicular(A, line(B, C)) [label="ℓ", color=purple, label_angle=133, label_dist=65]
P = intersect(l, line(B, I)) [label_angle=325, label_dist=11]
Q = intersect(l, line(C, I)) [label_angle=57, label_dist=5]
R = intersect(l, line(B, J)) [label_angle=155, label_dist=12]
S = intersect(l, line(C, J)) [label_angle=246, label_dist=8]
pi = segment(P, I) [color=blue]
cq = segment(C, Q) [color=blue]
rj = segment(R, J) [color=teal]
cs = segment(C, S) [color=teal]
K = intersect(bisector(B, A, C), segment(B, C)) [label_angle=45, label_dist=10]
ak = segment(A, K) [color=gray]
w = circumcircle(A, B, C) [color=gray]
L = reflect(A, circumcenter(A, B, C)) [label_angle=336, label_dist=6]
al = segment(A, L) [color=gray, dash=dashed]
U = circumcenter(I, P, Q) [color=blue, label_angle=160, label_dist=11, layers=discs]
V = circumcenter(J, R, S) [color=teal, label_angle=200, label_dist=12, layers=discs]
u = circle(U, I) [color=blue, layers=discs]
v = circle(V, J) [color=teal, layers=discs]
kl = line(K, L) [color=purple, layers=target]
uv = line(U, V) [color=purple, dash=dashed, layers=connection]

bi = line(B, I) [color=blue, layers=bisects]
ci = line(C, I) [color=blue, layers=bisects]
bj = line(B, J) [color=teal, layers=bisects]
cj = line(C, J) [color=teal, layers=bisects]
claim perpendicular(BI, BJ)
claim perpendicular(CI, CJ)

ij = line(I, J) [color=orange, layers=mainline]
claim collinear(I, J, K)

ui = segment(U, I) [color=blue, layers=discs]
vj = segment(V, J) [color=teal, layers=discs]

bl = segment(B, L) [color=orange, layers=diameterpart]
claim perpendicular(BL, BA)

T = intersect(kl, l) [color=orange, label_angle=205, label_dist=11, layers=target]
claim on(T, uv)
