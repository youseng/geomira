@version 2
@writeup "## ISL 2006 G4\n\nA point $D$ is chosen on the side $AC$ of a triangle $ABC$ with $\\angle C<\\angle A<90^\\circ$ in such a way that $BD=BA$. The incircle of $ABC$ is tangent to $AB$ and $AC$ at points $K$ and $L$, respectively. Let $J$ be the incentre of triangle $BCD$.\n\nProve that the line $KL$ intersects the line segment $AJ$ at its midpoint.\n"
@title "ISL 2006 G4 · Double a tangent length"
@layer small [visible=false]
@layer double [visible=false]
@layer equal [visible=false]
@layer result [visible=false]
@view reduce [layers=main,-small,-double,-equal,-result] [ask="Suppose we could put M on ray AC with JM parallel to KL. How far from A would M have to be?"] [note="The midpoint theorem in triangle AJM asks for AM = 2AL. Use the standard tangent length at A to express 2AL as AB + AC − BC."]
@view rewrite [layers=main,small,-double,-equal,-result] [ask="Replace AB by BD and split AC at D. Which length of the smaller triangle now appears?"] [note="2AL = AD + (BD + DC − BC). The bracket is twice the tangent length from D to the incircle of BCD. Name its contact on DC by T."]
@view reflect [layers=main,small,double,-equal,-result] [ask="Reflect D across T to M. We have AM = 2AL. How can the centre J tell us the direction of JM?"] [note="JT is perpendicular to DM and T is its midpoint. Thus JD = JM. The direction we seek can be read from the angle bisector DJ at D."]
@view rotate [layers=main,-small,double,equal,-result] [ask="Put ∠BAC = 2α. What are the base angles of triangles ABD, DJM and AKL?"] [note="AB = BD gives ∠ADB = 2α. The supplementary angle BDC is bisected, so ∠JDM = ∠DMJ = 90° − α. Since AK = AL, ∠ALK is also 90° − α."]
@view return [layers=main,-small,double,equal,result] [ask="Thus KL and MJ are parallel. Which triangle now makes the final midpoint automatic?"] [note="In triangle AMJ, L bisects AM and KL is parallel to MJ. Therefore P = KL ∩ AJ lies on segment AJ and AP = PJ. The extra point came directly from doubling the tangent length."]
# An equal chord and two incentres

A = (0, 0)
B = (1, 2.9)
C = (4.7, 0)
abc = polygon(A, B, C)
D = intersect(segment(A, C), circle(B, A), other(A))
s_1 = segment(B, D) [color=gray]
w = incircle(A, B, C) [color=blue]
K = foot(center(w), line(A, B))
L = foot(center(w), line(A, C))
J = incenter(B, C, D)
s_2 = segment(A, J) [color=teal]
v = line(K, L) [color=purple]

v_1 = incircle(B, C, D) [color=teal, layers=small]
T = foot(J, D, C) [color=teal, layers=small]
jt = segment(J, T) [color=teal, layers=small]

M = reflect(D, T) [color=orange, layers=double]
mm = segment(M, J) [color=orange, layers=double]

jd = segment(J, D) [color=orange, layers=equal]

P = intersect(v, line(A, J)) [color=purple, layers=result]

claim DT = TM
claim JM = JD
claim parallel(KL, MJ)
claim AP = PJ
