@version 2
@writeup "## Iran TST 2016 P5\n\nLet $ABC$ be a triangle with $\\angle{C} = 90^{\\circ}$, and let $H$ be the foot of the altitude from $C$. A point $D$ is chosen inside the triangle $CBH$ so that $CH$ bisects $AD$. Let $P$ be the intersection point of the lines $BD$ and $CH$. Let $\\omega$ be the semicircle with diameter $BD$ that meets the segment $CB$ at an interior point. A line through $P$ is tangent to $\\omega$ at $Q$. Prove that the lines $CQ$ and $AD$ meet on $\\omega$.\n"
@title "Iran TST 2016 P5 · Transport a tangent by a spiral similarity"
@layer mid [visible=false]
@layer tangent [visible=false]
@layer spiral [visible=false]
@layer goal [visible=false]
@view read [layers=main,-mid,-tangent,-spiral,-goal] [ask="Use B=(0,0), A=(1,0), H=(t,0). Why is C=(t,c) with c²=t(1−t)? What does the midpoint condition say about D?"] [note="Choose the upper half-plane for C. The right angle at C gives C·(C−A)=0. Since the midpoint of AD has abscissa t, we have D=(2t−1,d). Being interior to CBH means 1/2<t<1 and 0<d<(2t−1)c/t."]
@view ratio [layers=main,mid,-tangent,-spiral,-goal] [ask="P is on BD with abscissa t. Can you find a point L on BA satisfying BL/BA=BP/BD?"] [note="The ratio is t/(2t−1). The tangent at C to the diameter circle of AB is (2t−1)x+2cy=t, so its meet L with BA has precisely this coordinate."]
@view transport [layers=main,mid,tangent,-spiral,-goal] [ask="Let the spiral similarity centred at B take A to D. Where are L and C sent?"] [note="L goes to P. The original circle goes to the diameter circle of BD, and the tangent at C becomes a tangent through P. The image of C is on the side of BD containing C, since the map preserves orientation and D lies inside CBH. Thus the image is the specified Q."]
@view join [layers=main,mid,tangent,spiral,-goal] [ask="In complex coordinates Q=DC, using complex multiplication with A=1. Which direction does CQ have?"] [note="We have Q−C=(D−1)C. Hence dir CQ=dir AD+dir BC−dir BA modulo 180°. This suggests looking for a point of AD on the original circle."]
@view foot [layers=main,mid,-tangent,spiral,goal] [ask="Take X as the perpendicular foot of B on AD. Why are A,B,C,X cyclic and why is X on CQ?"] [note="BX⊥AX puts X on the diameter circle of AB. Then dir CX−dir CA=dir BX−dir BA because both angles subtend XA. Use CA⊥BC and BX⊥AD to get exactly the direction of CQ. Also BX⊥DX puts X on the circle of diameter BD."]
@view check [layers=main,mid,-tangent,spiral,goal] [ask="The conclusion asks for a semicircle. Why must X be on the same side of BD as C?"] [note="Put u=2t−1. The bound d<uc/t gives d²<u²(1−t)/t<u(1−u). Thus (A−D)·(B−D)=d²−u(1−u)<0, so the perpendicular foot X is beyond D on ray AD. It lies opposite A across BD, hence on the same side as C."]
# A semicircle and a bisected segment
# Source: https://artofproblemsolving.com/community/c6h1268851p6622204

# Test 1, day 2, problem 5.

A = (-4, 0)
B = (4, 0)
C = on(diameter_circle(A, B), 125)
abc = polygon(A, B, C)
H = foot(C, line(A, B)) [label_angle=225]
ch = segment(C, H) [color=gray]
V = reflect(A, H) [hidden]
L = intersect(parallel(V, line(C, H)), line(B, C)) [hidden]
D = on(segment(V, L), 1/2)
M = midpoint(A, D)
P = intersect(line(B, D), line(C, H))
bp = segment(B, P) [color=gray]
ad = line(A, D) [color=teal]
w = diameter_circle(B, D) [hidden]
W = intersect(w, segment(C, B), other(B)) [hidden]
s = arc(B, W, D) [color=blue, label="ω", label_angle=225, label_dist=11]
Q = tangent_point(P, s, same_side(W, line(B, D)))
pq = segment(P, Q) [color=blue]
cq = line(C, Q) [color=purple, layers=spiral]
X = intersect(cq, ad) [color=orange, layers=goal]

gamma = diameter_circle(A, B) [color=gray, layers=mid]
claim on(C, gamma)
claim AM = MD

L1 = intersect(line(B, A), tangent(C, gamma)) [color=orange, label="L", layers=tangent]
cl = segment(C, L1) [color=orange, layers=tangent]
bl = segment(B, L1) [color=gray, layers=tangent]

bq = segment(B, Q) [color=orange, layers=spiral]
bd = segment(B, D) [color=orange, layers=spiral]

bx = segment(B, X) [color=teal, layers=goal]
claim on(X, s)
claim on(X, gamma)
claim perpendicular(bx, ad)
