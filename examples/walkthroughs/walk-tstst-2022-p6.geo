@version 2
@writeup "## USA TSTST 2022 P6\n\nLet $O$ and $H$ be the circumcenter and orthocenter, respectively, of an acute scalene triangle $ABC$. The perpendicular bisector of $\\overline{AH}$ intersects $\\overline{AB}$ and $\\overline{AC}$ at $X_A$ and $Y_A$ respectively. Let $K_A$ denote the intersection of the circumcircles of triangles $OX_AY_A$ and $BOC$ other than $O$. Define $K_B$ and $K_C$ analogously by repeating this construction two more times. Prove that $K_A, K_B, K_C$, and $O$ are concyclic.\n"
@title "USA TSTST 2022 P6 · Find a common centre by a homothety and Ceva"
@layer fromB [visible=false]
@layer fromC [visible=false]
@layer circles [visible=true]
@layer target [visible=false]
@layer axis [visible=false]
@layer centres [visible=false]
@layer radii [visible=false]
@layer join [visible=false]
@layer all [visible=false]
@view read [layers=main,-fromB,-fromC,circles,-target,-axis,-centres,-radii,-join,-all] [ask="Focus on X_A,Y_A. Since AH is perpendicular to BC, which homothety sends B,C to these two points?"] [note="The perpendicular bisector of AH is parallel to BC. Thus the homothety with centre A and ratio t=AX_A/AB=AY_A/AC sends B,C to X_A,Y_A. To map one circle to the other it remains to show that the image of (OBC) passes through O."]
@view midpoint [layers=main,-fromB,-fromC,-circles,-target,axis,-centres,-radii,-join,-all] [ask="Use unit circumradius, O as origin and D=(B+C)/2. Why is H=A+2D, and what equation determines t?"] [note="The vector H−A=B+C is perpendicular to B−C, with cyclic analogues. Hence the midpoint of AH is A+D. Substituting X_A=(1−t)A+tB into (X_A−A−D)·D=0 gives t(|D|²−A·D)=|D|²."]
@view centre [layers=main,-fromB,-fromC,-circles,-target,-axis,centres,-radii,-join,-all] [ask="Let U be the centre of (OBC). Since U=D/(2|D|²), can you use t(|D|²−A·D)=|D|² to find the image radius?"] [note="U lies on OD with 2U·B=1, giving that formula. The image centre is V=(1−t)A+tU and its radius t|U|. Now |V|²−t²|U|²=(1−t)(1−t+2t A·U)=0 by the equation for t. Thus O lies on the image."]
@view axis [layers=main,-fromB,-fromC,circles,-target,-axis,centres,-radii,join,-all] [ask="The homothety sends (OBC) to (OX_AY_A). How can their common chord reduce the whole question to concurrency?"] [note="The two centres lie on AU, so AU perpendicularly bisects OK_A. We seek a common point on AU and its two analogues. Trigonometric Ceva needs the ratio of the distances of U to AB and AC."]
@view ratio [layers=main,-fromB,-fromC,-circles,-target,-axis,centres,radii,join,-all] [ask="Write α,β,γ for the angles at A,B,C. In coordinates B=(cosα,−sinα), C=(cosα,sinα), what is the direction of BU?"] [note="Here U=(1/(2cosα),0), so BU has direction 180°−2α. Since A has central argument α+2β, BA has direction 90°+β. Thus distance from U to AB, positive towards C, is BU sin((90°+β)−(180°−2α))=BU cos(α−γ). Likewise its distance to AC is CU cos(α−β)."]
@view ceva [layers=main,-fromB,-fromC,-circles,-target,-axis,-centres,-radii,join,all] [ask="U is inside angle A with distance ratio cos(α−γ)/cos(α−β). Why do the three corresponding cevians concur?"] [note="The distances are positive by acuteness and BU=CU. Their ratio equals sin∠BAU/sin∠UAC. Multiplying cyclically gives one because cosine is even, so trigonometric Ceva gives a common point T."]
@view circle [layers=main,-fromB,-fromC,-circles,target,-axis,-centres,-radii,-join,all] [ask="T lies on all three perpendicular bisectors. Which four distances agree, and how does that identify the circle?"] [note="TO=TK_A=TK_B=TK_C. Thus the circle centred at T through O contains all three second intersections."]
# Three pairs of circles from the orthocenter and circumcenter
# Source: https://web.evanchen.cc/exams/TSTST-2022.pdf

A = (-2.5, 8.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=135, label_dist=9]
H = orthocenter(A, B, C)
p_A = perp_bisector(A, H) [color=gray, dash=dashed]
X_A = intersect(p_A, segment(A, B))
Y_A = intersect(p_A, segment(A, C))
u_A = circumcircle(O, X_A, Y_A) [color=teal, layers=circles]
v_A = circumcircle(B, O, C) [color=blue, layers=circles]
K_A = intersect(u_A, v_A, other(O)) [label_angle=105, label_dist=9]
p_B = perp_bisector(B, H) [color=gray, dash=dashed, layers=fromB]
X_B = intersect(p_B, segment(B, C)) [layers=fromB]
Y_B = intersect(p_B, segment(B, A)) [layers=fromB]
u_B = circumcircle(O, X_B, Y_B) [color=teal, layers=fromB]
v_B = circumcircle(C, O, A) [color=blue, layers=fromB]
K_B = intersect(u_B, v_B, other(O)) [layers=all]
p_C = perp_bisector(C, H) [color=gray, dash=dashed, layers=fromC]
X_C = intersect(p_C, segment(C, A)) [layers=fromC]
Y_C = intersect(p_C, segment(C, B)) [layers=fromC]
u_C = circumcircle(O, X_C, Y_C) [color=teal, layers=fromC]
v_C = circumcircle(A, O, B) [color=blue, layers=fromC]
K_C = intersect(u_C, v_C, other(O)) [label_angle=315, label_dist=7, layers=all]
w = circumcircle(K_A, K_B, K_C) [color=purple, layers=target]

D = midpoint(B, C) [color=orange, layers=axis]
od = segment(O, D) [color=orange, layers=axis]
ah = segment(A, H) [color=orange, layers=axis]
claim parallel(ah, od)

U = center(v_A) [color=blue, layers=centres]
V = center(u_A) [color=teal, layers=centres]
uv = segment(U, V) [color=orange, layers=centres]
claim collinear(A, V, U)

bu = segment(B, U) [color=blue, layers=radii]
cu = segment(C, U) [color=blue, layers=radii]
claim BU = CU

au = line(A, U) [color=orange, layers=join]
ok = segment(O, K_A) [color=blue, layers=join]
claim perpendicular(au, ok)

l_a = perp_bisector(O, K_A) [color=orange, layers=all]
l_b = perp_bisector(O, K_B) [color=orange, layers=all]
l_c = perp_bisector(O, K_C) [color=orange, layers=all]
T = intersect(l_a, l_b) [color=purple, layers=all]
claim on(T, l_c)
claim concyclic(K_A, K_B, K_C, O)
