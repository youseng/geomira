@version 2
@writeup "## Iran TST 2021 P1\n\nConsider an acute scalene triangle $ABC$ with circumcircle $\\Gamma$. The external angle bisector of $\\angle BAC$ meets $BC$ at $X$. Lines $\\ell_b$ and $\\ell_c$ are tangent lines from $B$ and $C$ to $\\Gamma$. A line passes through $X$ and intersects $\\ell_b$ and $\\ell_c$ at points $Y$ and $Z$, such that $X,Y$ and $Z$ lie on this order. Suppose that the circumcircle of triangles $AYB$ and $AZC$ intersect at $N$, for the second time. If $D$ is the intersection point of $\\ell_b$ and $\\ell_c$, show that $ND$ is the angle bisector of $\\angle YNZ$.\n"
@title "Iran TST 2021 P1 · Distinguish the two angle bisectors"
@layer given [visible=true]
@layer feet [visible=false]
@layer radical [visible=false]
@layer first [visible=false]
@layer answer [visible=false]
@layer other [visible=false]
@view start [layers=main,given,-feet,-radical,-first,-answer,-other] [ask="What condition on the distances from D to NY and NZ would place ND on an angle bisector? How would you tell which one?"] [note="The distances must agree. The internal bisector separates Y and Z. The external one leaves them on the same side. First tackle equality, then check the side condition separately."]
@view sines [layers=main,given,feet,-radical,-first,-answer,-other] [ask="Rewrite each distance using DY or DZ. What do the two circles tell you about the sine factors?"] [note="The distances are DY·|sin BYN| and DZ·|sin CZN| since the tangents contain D. The two cyclic quadrilaterals let us replace these absolute sines by |sin BAN| and |sin CAN|. This shifts both angles to A and introduces the common line AN."]
@view axis [layers=main,given,-feet,radical,-first,-answer,-other] [ask="Write f,g for powers in (AYB),(AZC). How does the affine difference f−g convert distances to AN into circle powers?"] [note="It vanishes on AN, so its absolute value is a fixed multiple of distance to AN. At C this gives |f(C)|, at B it gives |g(B)|. Thus |sin CAN|/|sin BAN| = (AB/AC)·|f(C)|/|g(B)|. The powers here are nonzero since the given tangents meet Γ only at their respective contacts."]
@view power [layers=main,given,-feet,-radical,first,-answer,-other] [ask="Now subtract the power in Γ from f. It vanishes on AB and has magnitude BY² at Y. What is |f(C)|?"] [note="Ratios of distances to AB give |f(C)| = BY²·(AC sin A)/(BY sin C), using the tangent-chord angle at B. Likewise |g(B)| = CZ·AB sin A/sin B. Their ratio is (BY/CZ)(AC/AB)² by the sine law."]
@view product [layers=main,given,-feet,-radical,first,answer,-other] [ask="We need DY/DZ = (BY/CZ)(AC/AB). Which transversal and which bisector supply these ratios?"] [note="Apply Menelaus to triangle DBC with transversal YXZ. This gives DY/DZ = (BY/CZ)(XC/XB). The external bisector at A gives XC/XB = AC/AB. Thus D is equidistant from NY and NZ, so ND is one of the two bisector lines."]
@view internal [layers=main,given,feet,-radical,-first,answer,-other] [ask="Here Y and Z lie on opposite sides of ND. Does the order X,Y,Z alone force this?"] [note="No. It is the signs of the cross products with D−N that matter. In this configuration the line is internal, even though the ray from N containing D need not point inside the angle. The next example keeps the required order but reverses the side test."]
@view external [layers=main,-given,-feet,-radical,-first,-answer,other] [ask="Take B = (−1,0), C = (1,0), A = (−61,80)/87 and X = (−3,0). Try Y = (−3/2,30/11), Z = (3,120/11). Which bisector occurs?"] [note="The squared side lengths satisfy AB² < AC² < BC² < AB²+AC², with AB/AC = XB/XC = 1/2. The center (0,11/60) gives tangent intersection D = (0,−60/11), with Y on DB and Z on DC. Also Y = X+(Z−X)/4. Substituting into the two circle equations gives N = (−9150,12000)/3839. The cross products of D−N with Y−N and Z−N are 279990/42229 and 2734020/42229, both positive. Thus ND can be the external bisector. The unqualified conclusion holds for the pair of lines."]
# Three lines meeting a pair of tangents
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 1, problem 1.

# 2021 Team Selection Test, p. 13.

B = (-4, 0) [layers=given]
C = (4, 0) [layers=given]
A = (-3, 6.25) [layers=given]
abc = polygon(A, B, C) [layers=given]

w = circumcircle(A, B, C) [color=gray, label="Γ", layers=given]
X = intersect(ext_bisector(B, A, C), line(B, C)) [layers=given]
xa = segment(X, A) [color=gray, layers=given]
xb = segment(X, B) [layers=given]
l_b = tangent(B, w) [color=blue, label="ℓ_b", label_angle=210, label_dist=23, layers=given]
l_c = tangent(C, w) [color=teal, layers=given]
Y = on(l_b, -7/8) [label_angle=230, label_dist=7, layers=given]
Z = intersect(line(X, Y), l_c) [layers=given]
xz = segment(X, Z) [layers=given]
u = circumcircle(A, Y, B) [color=blue, layers=given]
v = circumcircle(A, Z, C) [color=teal, layers=given]
N = intersect(u, v, other(A)) [layers=given]
D = intersect(l_b, l_c) [layers=given]
dc = segment(D, C) [color=teal, label="ℓ_c", label_angle=0, label_dist=15, layers=given]
yn = segment(Y, N) [color=gray, dash=dashed, layers=given]
zn = segment(Z, N) [color=gray, dash=dashed, layers=given]
nd = line(N, D) [color=purple, layers=answer]
H = reflect(D, N) [hidden]

p1 = segment(D, foot(D, line(Y, N))) [color=orange, layers=feet]
p2 = segment(D, foot(D, line(Z, N))) [color=orange, layers=feet]

an = line(A, N) [color=orange, layers=radical]
b1 = segment(B, foot(B, line(A, N))) [color=blue, layers=radical]
c1 = segment(C, foot(C, line(A, N))) [color=teal, layers=radical]

ay = segment(A, Y) [color=blue, layers=first]
az = segment(A, Z) [color=teal, layers=first]
dbc = polygon(D, B, C) [color=orange, layers=first]

B_2 = (-1, -3) [label="B", label_angle=280, label_dist=7, layers=other]
C_2 = (1, -3) [label="C", layers=other]
A_2 = (-61/87, 80/87-3) [label="A", label_angle=35, label_dist=12, layers=other]
X_2 = intersect(ext_bisector(B_2, A_2, C_2), line(B_2, C_2)) [label="X", layers=other]
w2 = circumcircle(A_2, B_2, C_2) [color=gray, layers=other]
D_2 = intersect(tangent(B_2, w2), tangent(C_2, w2)) [label="D", layers=other]
Y_2 = homothety(B_2, D_2, 3/2) [label="Y", label_angle=5, label_dist=6, layers=other]
Z_2 = intersect(line(X_2, Y_2), line(C_2, D_2)) [label="Z", layers=other]
v2 = circumcircle(A_2, C_2, Z_2) [color=teal, layers=other]
u2 = circumcircle(A_2, B_2, Y_2) [color=blue, layers=other]
N_2 = intersect(v2, u2, other(A_2)) [label="N", layers=other]
abc2 = polygon(A_2, B_2, C_2) [layers=other]
xb2 = segment(X_2, B_2) [layers=other]
xz2 = segment(X_2, Z_2) [layers=other]
dy2 = segment(D_2, Y_2) [color=blue, layers=other]
dz2 = segment(D_2, Z_2) [color=teal, layers=other]
ny2 = segment(N_2, Y_2) [color=orange, layers=other]
nz2 = segment(N_2, Z_2) [color=orange, layers=other]
nd2 = line(N_2, D_2) [color=purple, layers=other]
