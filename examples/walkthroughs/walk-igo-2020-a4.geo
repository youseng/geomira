@version 2
@writeup "## IGO 2020 Advanced P4\n\nConvex circumscribed quadrilateral $ABCD$ with incenter $I$ is given such that its incircle is tangent to $\\overline{AD},\\overline{DC},\\overline{CB},$ and $\\overline{BA}$ at $K$, $L$, $M$, and $N$. Lines $\\overline{AD}$ and $\\overline{BC}$ meet at $E$ and lines $\\overline{AB}$ and $\\overline{CD}$ meet at $F$. Let $\\overline{KM}$ intersects $\\overline{AB}$ and $\\overline{CD}$ at $X$ and $Y$, respectively. Let $\\overline{LN}$ intersects $\\overline{AD}$ and $\\overline{BC}$ at $Z$ and $T$, respectively. Prove that the circumcircle of triangle $\\triangle XFY$ and the circle with diameter $EI$ are tangent if and only if the circumcircle of triangle $\\triangle TEZ$ and the circle with diameter $FI$ are tangent.\n"
@title "IGO 2020 Advanced P4 · Make the tangency condition symmetric"
@layer axes [visible=false]
@layer polar [visible=false]
@layer rays [visible=false]
@layer first [visible=false]
@layer centre [visible=false]
@layer second [visible=false]
@view read [layers=main,-axes,-polar,-rays,-first,-centre,-second] [ask="One tangency should imply the other after swapping E and F. Which quantities of triangle IEF survive that swap?"] [note="Normalize the incircle radius to 1. Put I at the origin, F = (f,0) and E = (u,v). Write b = f², a = u²+v² and t = fu. Swapping E,F interchanges a,b and preserves the dot product t. Our aim is a symmetric equation."]
@view polar [layers=main,axes,polar,-rays,-first,-centre,-second] [ask="With I the origin and radius 1, why does KM have equation ux+vy = 1? What does that make LN?"] [note="At a contact W from E, perpendicularity gives W·(E−W)=0, or E·W=1. Hence both K and M satisfy the equation. Similarly LN has equation fx=1. The two contact chords cross inside the circle, so v ≠ 0 and F does not lie on KM."]
@view rays [layers=main,axes,polar,rays,-first,-centre,-second] [ask="Set q = √(b−1). The two tangents from F are x−f = ±qy. Can you solve for the heights of X and Y?"] [note="Each line has distance 1 from I. Substitute x=f±qy into ux+vy=1. The signed heights are y± = −(t−1)/(v±uq), in either order. Their denominators are nonzero because both intersections are finite. Their product of denominators is a−t²."]
@view circle [layers=main,axes,-polar,rays,first,-centre,-second] [ask="For the circle through F try (x−f)²+y² + A(x−f)+By = 0. What two equations result from X,Y?"] [note="Divide by y± to obtain ±qA+B = b(t−1)/(v±uq). Adding and subtracting gives A=−cu, B=cv, where c=b(t−1)/(a−t²). Thus twice the centre is (2f+cu,−cv) and twice the radius is |c|√a."]
@view touch [layers=main,axes,-polar,-rays,first,centre,-second] [ask="The diameter circle has doubled centre E and doubled radius √a. What two squared distances between doubled centres mean contact?"] [note="Test against a(c+1)² and a(c−1)², covering both signs of c and both kinds of tangency. The circles cannot coincide. Equality of centres gives c=−1 from v ≠ 0 and u=f. The formula for c then gives a=b, impossible with v ≠ 0."]
@view factor [layers=main,axes,-polar,-rays,first,centre,-second] [ask="Subtract a(c±1)² from (2f+(c−1)u)²+(c+1)²v². What factors appear after multiplying by (a−t²)/4?"] [note="For the plus sign, the difference divided by 4 is b−t+c(t−u²) = (b−t)(1+ct/b). Clearing the denominator gives (b−t)(a−t). For the minus sign add ca before clearing. This yields (b−t)(a−t)+ab(t−1) = t(ab−a−b+t)."]
@view exchange [layers=main,axes,-polar,-rays,-first,-centre,second] [ask="Contact means (b−t)(a−t) = 0 or t(ab−a−b+t) = 0. What happens to each test on exchanging E and F?"] [note="Both are symmetric. Exchange the roles of KM and LN, and AB,CD with AD,BC. The new circle through the two intersections and the pole is (TEZ), paired with the diameter FI. The same test is necessary and sufficient, giving both implications."]
@view check [layers=main,axes,-polar,-rays,first,centre,second] [ask="What familiar angle condition forces t = 0? Why did testing both signs matter even then?"] [note="Perpendicular IE,IF give t=0. Squaring just a sum of radii would miss internal contact, and c can change sign as the figure changes. The two simultaneous alternatives protected the argument from any assumed point order."]
# Opposite contact chords in a circumscribed quadrilateral

I = (0, 0) [label_angle=20, label_dist=10]
w = circle(I, 3) [color=gray]
K = on(w, 180)
L = on(w, 230)
M = on(w, 315) [label_angle=15, label_dist=17]
N = on(w, 85) [label_angle=39, label_dist=14]
ad = tangent(K, w) [color=gray]
cd = tangent(L, w) [color=gray]
bc = tangent(M, w) [color=gray]
ab = tangent(N, w) [color=gray]
A = intersect(ad, ab)
B = intersect(ab, bc)
C = intersect(bc, cd)
D = intersect(cd, ad) [label_angle=210]
quad = polygon(A, B, C, D)
E = intersect(ad, bc) [label_angle=305, label_dist=11]
F = intersect(ab, cd) [label_angle=110, label_dist=12]
km = line(K, M) [color=gray, dash=dashed]
ln = line(L, N) [color=gray, dash=dashed]
X = intersect(km, ab)
Y = intersect(km, cd)
Z = intersect(ln, ad)
T = intersect(ln, bc)
u = circumcircle(X, F, Y) [color=teal, layers=first]
g = diameter_circle(E, I) [color=teal, dash=dashed, layers=centre]
v = circumcircle(T, E, Z) [color=purple, layers=second]
h = diameter_circle(F, I) [color=purple, dash=dashed, layers=second]
# Slide any contact point to vary the quadrilateral.

ef = segment(E, F) [color=orange, dash=dashed, layers=axes]
ie = segment(I, E) [color=teal, layers=axes]
fi = segment(F, I) [color=purple, layers=axes]

ik = segment(I, K) [color=teal, layers=polar]
im = segment(I, M) [color=teal, layers=polar]
rk = mark_right(I, K, E) [color=teal, layers=polar]
rm = mark_right(I, M, E) [color=teal, layers=polar]

fn = segment(F, N) [color=orange, layers=rays]
fl = segment(F, L) [color=orange, layers=rays]
xy = segment(X, Y) [color=teal, layers=rays]

O = center(u) [color=teal, layers=centre]
R = midpoint(E, I) [color=orange, label_angle=270, label_dist=7, layers=centre]
orr = segment(O, R) [color=orange, layers=centre]
of = segment(O, F) [color=teal, layers=centre]
ri = segment(R, I) [color=orange, layers=centre]

tz = segment(T, Z) [color=purple, layers=second]
claim perpendicular(IK, KE)
claim perpendicular(IM, ME)
claim OF = OX
claim RI = RE
