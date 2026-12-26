@version 2
@writeup "## IGO 2017 Advanced P3\n\nLet $O$ be the circumcenter of triangle $ABC$. Line $CO$ intersects the altitude through $A$ at point $K$. Let $P,M$ be the midpoints of $AK$, $AC$ respectively. If $PO$ intersects $BC$ at $Y$, and the circumcircle of triangle $BCM$ meets $AB$ at $X$, prove that $BXOY$ is cyclic.\n"
@title "IGO 2017 Advanced P3 · Put both circle tests on the same axis"
@layer power [visible=false]
@layer axis [visible=false]
@layer joins [visible=false]
@layer compare [visible=false]
@layer answer [visible=false]
@view read [layers=main,-power,-axis,-joins,-compare,-answer] [ask="We know X on AB from one circle and Y on BC from a line. Why make B the origin and BC the unit horizontal segment?"] [note="Write B=(0,0), C=(1,0), A=(u,v), v>0. The unknowns become X=tA and Y=(y,0). A circle through B and Y starts with x²+z²−yx and has only one more coefficient to find."]
@view power [layers=main,power,-axis,-joins,-compare,-answer] [ask="Put s=u²+v². On the circle through B,C,M, how can power at A determine t without finding its centre?"] [note="The product along AB gives (1−t)s, and the midpoint gives AM·AC=AC²/2=(s−2u+1)/2. Hence 2ts=s+2u−1. All intersections are directed, so no order of A,B,X has been assumed."]
@view centre [layers=main,-power,axis,-joins,-compare,-answer] [ask="Write O=(1/2,w). What identity does OA=OB give, and how high is K on CO?"] [note="Equal squared distances give 2vw=s−u. The line CO has equation z=2w(1−x), while the altitude has x=u. Thus K=(u,2w(1−u)) and P=(u,v/2+w(1−u))."]
@view line [layers=main,-power,axis,joins,-compare,-answer] [ask="Use P=(u,v/2+w(1−u)). What does collinearity of Y=(y,0), O and P say after clearing fractions?"] [note="The determinant gives (2y−1)(v/2−wu)=w(1−2u). Rearranging gives y(v−2wu)=v/2+w(1−3u). Keep the equation in this form to compare it with the circle condition."]
@view test [layers=main,-power,-axis,joins,compare,-answer] [ask="The circle through B and Y has equation x²+z²−yx+λz=0. Substitute X=tA. What value of λ works?"] [note="It must satisfy ts−yu+λv=0, so λ=(yu−ts)/v. With this choice, substituting O and multiplying by 2v gives the condition y(v−2wu)=v/2+2vw²−2wts."]
@view cancel [layers=main,-power,axis,-joins,compare,-answer] [ask="The two tests differ only in their right sides. Can you eliminate 2vw and 2ts using the identities from A?"] [note="Use 2vw=s−u and 2ts=s+2u−1. Their difference is 1−3u. Thus v/2+2vw²−2wts = v/2+w(1−3u), exactly the equation supplied by the line through P."]
@view finish [layers=main,-power,-axis,-joins,-compare,answer] [ask="So the circle through B,X,Y contains O. Which midpoint supplied the factor 2 in each of the identities we matched?"] [note="M halved the power product involving AC and P halved the height sum along AK. They control separate parts of the calculation. The identities persist by continuity in limiting positions where the stated intersections and circle are defined."]
# Two midpoints on a triangle and its altitude

A = (1.2, 10)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=181, label_dist=12]
H = foot(A, B, C) [hidden]
K = intersect(line(C, O), line(A, H))
P = midpoint(A, K)
M = midpoint(A, C)
Y = intersect(line(P, O), line(B, C))
u = circumcircle(B, C, M) [color=blue]
X = intersect(u, line(A, B), other(B)) [label_angle=88, label_dist=15]
s_1 = segment(A, H) [color=gray]
s_2 = segment(C, O) [color=teal]
s_3 = segment(P, Y) [color=purple]
r = mark_right(A, H, C)
t_1 = mark_segment(A, P)
t_2 = mark_segment(P, K)
t_3 = mark_segment(A, M, 2)
t_4 = mark_segment(M, C, 2)

am = segment(A, M) [color=orange, layers=power]
ax = segment(A, X) [color=orange, layers=power]
xm = segment(X, M) [color=teal, layers=power]

D = midpoint(B, C) [layers=axis]
od = segment(O, D) [color=purple, layers=axis]
oa = segment(O, A) [color=purple, layers=axis]
ob = segment(O, B) [color=purple, layers=axis]
kc = segment(K, C) [color=teal, layers=axis]

yp = line(Y, P) [color=orange, layers=joins]
ak = segment(A, K) [color=orange, layers=joins]
bc = line(B, C) [color=gray, layers=joins]

circle2 = circumcircle(B, X, Y) [color=purple, layers=compare]
xy = segment(X, Y) [color=teal, layers=compare]

finalcircle = circumcircle(B, X, Y) [color=purple, layers=answer]
ox = segment(O, X) [color=purple, layers=answer]
claim on(O, finalcircle)
claim OB = OA
