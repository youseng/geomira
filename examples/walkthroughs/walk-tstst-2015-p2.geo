@version 2
@writeup "## USA TSTST 2015 P2\n\nLet $ABC$ be a scalene triangle. Let $K_a, L_a$, and $M_a$ be the respective intersections with $BC$ of the internal angle bisector, external angle bisector, and the median from $A$. The circumcircle of $AK_aL_a$ intersects $AM_a$ a second time at a point $X_a$ different from $A$. Define $X_b$ and $X_c$ analogously. Prove that the circumcenter of $X_aX_bX_c$ lies on the Euler line of $ABC$.\n\n(The Euler line of $ABC$ is the line passing through the circumcenter, centroid, and orthocenter of $ABC$.)\n"
@title "USA TSTST 2015 P2 · Project the orthocentre onto each median"
@layer fromB [visible=false]
@layer fromC [visible=false]
@layer angle [visible=true]
@layer power [visible=false]
@layer others [visible=false]
@layer proof [visible=false]
@layer altitude [visible=false]
@layer drop [visible=false]
@layer h [visible=false]
@layer g [visible=false]
@layer radii [visible=false]
@view read [layers=main,-fromB,-fromC,angle,-power,-others,-proof,-altitude,-drop,-h,-g,-radii] [ask="Use M_a as origin and set B=(−1,0), C=(1,0). How are the signed coordinates k,l of K_a,L_a related?"] [note="Let b=AC and c=AB. The internal and external bisector theorems give k=(c−b)/(c+b) and l=(c+b)/(c−b). Thus kl=1. The denominators are nonzero because the triangle is scalene."]
@view power [layers=main,-fromB,-fromC,angle,power,-others,-proof,-altitude,-drop,-h,-g,-radii] [ask="Since kl=1, what does power at M_a say about the position vector of X_a on the median?"] [note="The product of signed coordinates on line AM_a is also 1. With X_a=tA as vectors this gives t|A|²=1. Thus A·X_a=1. We want one fixed point H whose projection onto this median is X_a."]
@view altitudes [layers=main,-fromB,-fromC,-angle,power,-others,-proof,altitude,-drop,h,-g,-radii] [ask="We have A·X_a=1. If A=(u,v), what value of A·H does the altitude through B force for the orthocentre H?"] [note="We have H=(u,h) since AH⊥BC. The second altitude gives (u+1)(u−1)+hv=0, whence A·H=u²+vh=1. Thus H and X_a have identical projections onto AM_a."]
@view project [layers=main,-fromB,-fromC,-angle,-power,-others,-proof,altitude,drop,h,g,-radii] [ask="So X_a is the foot from H to AM_a. Which fixed point on every median will turn this right angle into a circle?"] [note="The centroid G lies on each median. Thus (H−X_a)·(G−X_a)=0, placing X_a on the circle with diameter HG, including an endpoint if necessary."]
@view circle [layers=main,-fromB,-fromC,-angle,-power,others,proof,-altitude,drop,h,g,-radii] [ask="Repeating at B and C puts X_a,X_b,X_c on the diameter circle. Why is its centre on the Euler line?"] [note="The centre is the midpoint of H and G. These are distinct since ABC is scalene, and both are on the Euler line. The three projections are distinct because two equal projections would have to be G, forcing HG perpendicular to two distinct medians."]
@view check [layers=main,-fromB,-fromC,-angle,-power,others,proof,-altitude,-drop,h,g,radii] [ask="The centre is the midpoint of GH. What would happen to the second intersection at A if the angle there were right?"] [note="Then |A|=1 in our coordinates and X_a=A. The problem explicitly asks for distinct second intersections, ruling out that case. The projection formula still describes the limiting point."]
# Medians and the internal and external bisectors
# Source: https://web.evanchen.cc/exams/TSTST-2015.pdf

A = (-5, 2.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
K_a = intersect(bisector(B, A, C), line(B, C)) [layers=angle]
L_a = intersect(ext_bisector(B, A, C), line(B, C)) [layers=angle]
M_a = midpoint(B, C)
ak = segment(A, K_a) [color=teal, layers=angle]
al = segment(A, L_a) [color=teal, layers=angle]
bl = segment(B, L_a) [color=gray, layers=angle]
am = segment(A, M_a)
w_a = circumcircle(A, K_a, L_a) [color=teal, layers=power]
X_a = intersect(w_a, line(A, M_a), other(A))
K_b = intersect(bisector(C, B, A), line(C, A)) [layers=fromB]
L_b = intersect(ext_bisector(C, B, A), line(C, A)) [layers=fromB]
M_b = midpoint(C, A) [layers=fromB]
w_b = circumcircle(B, K_b, L_b) [color=teal, layers=fromB]
X_b = intersect(w_b, line(B, M_b), other(B)) [layers=others]
K_c = intersect(bisector(A, C, B), line(A, B)) [layers=fromC]
L_c = intersect(ext_bisector(A, C, B), line(A, B)) [layers=fromC]
M_c = midpoint(A, B) [layers=fromC]
w_c = circumcircle(C, K_c, L_c) [color=teal, layers=fromC]
X_c = intersect(w_c, line(C, M_c), other(C)) [label_angle=175, label_dist=21, layers=others]
bx = segment(B, X_b) [color=gray, layers=others]
cx = segment(C, X_c) [color=gray, layers=others]
w = circumcircle(X_a, X_b, X_c) [color=blue, layers=proof]
U = center(w) [label_angle=180, layers=proof]
O = circumcenter(A, B, C) [hidden]
H = orthocenter(A, B, C) [color=orange, layers=h]
e = line(O, H) [color=purple, layers=proof]

G = centroid(A, B, C) [color=purple, layers=g]

ah = segment(A, H) [color=orange, layers=altitude]
bh = segment(B, H) [color=orange, layers=altitude]

hx = segment(H, X_a) [color=orange, layers=drop]
hg = segment(H, G) [color=purple, layers=drop]
claim perpendicular(hx, am)

ua = segment(U, X_a) [color=blue, layers=radii]
ub = segment(U, X_b) [color=blue, layers=radii]
uc = segment(U, X_c) [color=blue, layers=radii]
claim collinear(H, U, G)
claim HU = UG
claim on(U, e)
