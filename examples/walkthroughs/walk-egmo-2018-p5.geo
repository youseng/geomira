@version 2
@writeup "## EGMO 2018 P5\n\nLet $\\Gamma$ be the circumcircle of triangle $ABC$. A circle $\\Omega$ is tangent to the line segment $AB$ and is tangent to $\\Gamma$ at a point lying on the same side of the line $AB$ as $C$. The angle bisector of $\\angle BCA$ intersects $\\Omega$ at two different points $P$ and $Q$.\n\nProve that $\\angle ABP=\\angle QBC$.\n"
@title "EGMO 2018 P5 · Two pairs of points on the bisector"
@layer bisectorPair [visible=false]
@layer centres [visible=false]
@layer levels [visible=false]
@layer inner [visible=false]
@layer outer [visible=false]
@view step_1 [layers=main,-bisectorPair,-centres,-levels,-inner,-outer] [ask="Extend the bisector from C to the arc midpoint M, meeting AB at H. Which length product on MH and MC equals MB²?"] [note="Because M is equidistant from A and B, the angles MBA and MAB are equal. By chord MB we also have ∠MAB = ∠MCB. Thus MBH and MCB are similar, giving MH·MC = MB². Try to find the same product for MP and MQ."]
@view step_2 [layers=main,bisectorPair,-centres,-levels,-inner,-outer] [ask="To obtain MP·MQ = MB² we need the power of M to Ω. Write O,K for the centres and R,r for the radii. What is OK?"] [note="The smaller circle touches the chord AB. External contact with Γ would keep it outside the open chord, while containing Γ would force it to cross AB. Hence Ω lies inside Γ, on the C side of AB, and OK = R − r. The centres can now be compared by projecting onto MO."]
@view step_3 [layers=main,bisectorPair,centres,-levels,-inner,-outer] [ask="Take heights from M toward O. Why does AB have constant height h, and why are the heights of O and K equal to R and h+r?"] [note="The perpendicular bisector of AB is the line MO. Its positive direction points toward AB because the chord lies inside Γ. The centre K lies a further distance r beyond AB by tangency. For a point Z at height z, expanding the squared distance gives OZ² = MZ² + R² − 2Rz."]
@view step_4 [layers=main,bisectorPair,centres,levels,-inner,-outer] [ask="Use OB = R and OK = R − r in the height formula. What common value do MB² and MK² − r² have?"] [note="At B the formula reduces to MB² = 2Rh. At K it reads (R − r)² = MK² + R² − 2R(h+r), so MK² − r² = 2Rh. This is exactly the power of M to Ω. Hence MP·MQ = MB² = MH·MC."]
@view step_5 [layers=main,bisectorPair,-centres,-levels,inner,-outer] [ask="From MP·MQ = MB², why do ∠MBP and ∠MBQ add to 180° − ∠BMC?"] [note="All four points H,P,Q,C lie on one ray from M, with P and Q between H and C inclusive by containment and tangency. By SAS, MBP is similar to MQB, so ∠MBP = ∠MQB. Add ∠MBQ and use the angle sum of triangle MBQ."]
@view step_6 [layers=main,bisectorPair,-centres,-levels,inner,outer] [ask="The pair H,C gives the same sum. How does ∠MBP + ∠MBQ = ∠MBH + ∠MBC give the target?"] [note="Subtract ∠MBH and ∠MBQ. Rays BP and BQ lie between BH and BC because P and Q are on segment HC. Thus the differences are ∠HBP = ∠ABP and ∠QBC. The two products ensured the same relation even if the names P and Q are interchanged."]
# A circle between a side and the circumcircle

A = (-4, 0)
B = (4, 0)
C = (-1.9, 6.1)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
O = circumcenter(A, B, C) [color=blue, layers=centres]
base = segment(A, B)
T = on(base, 17/25) [label="", width=2]
U = rotate(B, A, 90) [hidden]
r = dist(A, T) * dist(T, B) / (2 * (radius(Γ) - dist(O, line(A, B))))
K = translate(homothety(U, A, r / dist(A, B)), A, T) [color=teal, layers=centres]
Ω = circle(K, T) [color=teal, label="Ω", label_angle=225, label_dist=7]
X = intersect(Γ, ray(O, K), near(K)) [label="", width=2]
b = bisector(B, C, A) [color=gray]
P = intersect(Ω, b, along(-))
Q = intersect(Ω, b, other(P))
p = segment(B, P) [color=purple]
q = segment(B, Q) [color=purple]

M = intersect(Γ, b, other(C)) [color=orange, layers=bisectorPair]
H = intersect(b, line(A, B)) [color=orange, layers=bisectorPair]
c_MB = segment(M, B) [color=orange, layers=bisectorPair]
c_MC = segment(M, C) [color=orange, layers=bisectorPair]

ctr_OK = segment(O, K) [color=teal, layers=centres]
ctr_KT = segment(K, T) [color=teal, layers=centres]
ctr_OM = segment(O, M) [color=teal, layers=centres]

lvl_MK = segment(M, K) [color=orange, layers=levels]
lvl_MB = segment(M, B) [color=orange, layers=levels]
lvl_OB = segment(O, B) [color=orange, layers=levels]

pow_MP = segment(M, P) [color=purple, layers=inner]
pow_MQ = segment(M, Q) [color=purple, layers=inner]
pow_BP = segment(B, P) [color=purple, layers=inner]
pow_BQ = segment(B, Q) [color=purple, layers=inner]

fin_BH = segment(B, H) [color=orange, layers=outer]
fin_BC = segment(B, C) [color=orange, layers=outer]
fin_MB = segment(M, B) [color=orange, layers=outer]
