@version 2
@writeup "## IMO 2024 P4\n\nLet $ABC$ be a triangle with $AB < AC < BC$. Let the incentre and incircle of triangle $ABC$ be $I$ and $\\omega$, respectively. Let $X$ be the point on line $BC$ different from $C$ such that the line through $X$ parallel to $AC$ is tangent to $\\omega$. Similarly, let $Y$ be the point on line $BC$ different from $B$ such that the line through $Y$ parallel to $AB$ is tangent to $\\omega$. Let $AI$ intersect the circumcircle of triangle $ABC$ again at $P \\ne A$. Let $K$ and $L$ be the midpoints of $AC$ and $AB$, respectively.\n\nProve that $\\angle KIL + \\angle YPX = 180^\\circ$.\n"
@title "IMO 2024 P4 · Doubling the midpoints"
@layer double [visible=false]
@layer edges [visible=false]
@layer radii [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@view step_1 [layers=main,-double,-edges,-radii,-first,-second] [ask="Two midpoints and an angle at I appear together. Which enlargement sends the midpoints to B and C?"] [note="Dilate by factor 2 about A. It takes L to B and K to C. Call the image of I point Z. Since A, I, Z are collinear and AI = IZ, the same point Z comes from a half-turn about I. This gives a second use for the construction."]
@view step_2 [layers=main,double,-edges,-radii,-first,-second] [ask="Doubling about A gives ∠KIL = ∠BZC. What does the half-turn about I do to the two sides through A?"] [note="It preserves the incircle. A tangent goes to the other parallel tangent, so the images of AC and AB are the lines through X and Y. They intersect at Z. The new goal is to recover the base angles of triangle BZC at P."]
@view step_3 [layers=main,double,edges,-radii,-first,-second] [ask="ZX ∥ AC and ZY ∥ AB. Why does the line AZ cut BC between X and Y?"] [note="Write r for the inradius and s for the semiperimeter. Each altitude is 2rs divided by its base, hence exceeds 2r. So Z lies across BC from A, and each parallel at distance 2r from its corresponding side meets the interior of BC. From Z the ray toward A bisects the angle between ZX and ZY. Thus AZ crosses BC strictly between X and Y."]
@view step_4 [layers=main,double,edges,radii,-first,-second] [ask="P is the midpoint of arc BC opposite A. Can you compare PB, PI and AI to locate Z on AP?"] [note="PB = PC. Also ∠PBI = ∠PBC + ∠CBI = (A + B)/2 = ∠BIP by the exterior angle in AIB. Thus PI = PB. Since A is the largest angle, A > 60°. Hence PB = 2R sin(A/2) > R ≥ AP/2, with R the circumradius. This gives PI > AI = IZ, so the order is A, I, Z, P."]
@view step_5 [layers=main,double,edges,-radii,first,-second] [ask="Z lies between I and P. Since ∠BPZ = ∠ACB, which circle through P also contains X?"] [note="At X the angle BXZ supplements ∠ACB because XZ points in the direction AC. Thus B, P, Z, X are cyclic. The chord XZ now gives ∠XPZ = ∠XBZ = ∠CBZ. This is one of the two missing base angles."]
@view step_6 [layers=main,double,edges,-radii,-first,second] [ask="The first circle gives ∠XPZ = ∠CBZ. Which chord transfers ∠ZPY to C?"] [note="In the same way ∠ZPC = ∠ABC and ∠ZYC supplements ∠ABC. Thus C, P, Z, Y are cyclic. The chord ZY gives ∠ZPY = ∠ZCY = ∠ZCB. The ray PZ separates PX and PY since PZ meets BC between X and Y."]
@view step_7 [layers=main,double,-edges,-radii,first,second] [ask="The two pieces of ∠YPX are the base angles at B and C of △BZC. Which angle completes the sum?"] [note="Add ∠CBZ and ∠ZCB to ∠BZC = ∠KIL. Their sum is 180°. Ask why the side order mattered. The strict lower bound on angle A placed Z before P, making these ordinary angles add without a case split."]
# Midpoints and the incentre

A = (-7/5, 21/5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=teal, label="ω"]
x = reflect(line(A, C), I) [color=gray]
y = reflect(line(A, B), I) [color=gray]
X = intersect(line(B, C), x)
Y = intersect(line(B, C), y)
g = circumcircle(A, B, C) [color=blue]
P = intersect(line(A, I), g, other(A))
ap = segment(A, P) [color=gray, dash=dashed]
K = midpoint(A, C)
L = midpoint(A, B)
ik = segment(I, K) [color=purple, layers=double]
il = segment(I, L) [color=purple, layers=double]
px = segment(P, X) [color=purple, layers=first]
py = segment(P, Y) [color=purple, layers=second]

Z = reflect(A, I) [color=orange, label_angle=200, label_dist=7, layers=double]
c_BZ = segment(B, Z) [color=orange, layers=double]
c_CZ = segment(C, Z) [color=orange, layers=double]

c_XZ = segment(X, Z) [color=teal, layers=edges]
c_YZ = segment(Y, Z) [color=teal, layers=edges]

c_BP = segment(B, P) [color=blue, layers=radii]
c_CP = segment(C, P) [color=blue, layers=radii]
c_BI = segment(B, I) [color=blue, layers=radii]

cx = circumcircle(B, P, X) [color=orange, layers=first]

cy = circumcircle(C, P, Y) [color=purple, layers=second]
