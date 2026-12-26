@version 2
@writeup "## China TST 2021 P5\n\nAs shown, $AB,AC$ are tangent to circle $\\Omega$ at $B,C$, respectively. $D$ is the midpoint of $AC$ and $O$ is the circumcenter of $\\triangle ABC$. Circle $\\Gamma$ passes through $A,C$, meets the minor arc $BC$ of circle $\\Omega$ again at $P$, and meets side $AB$ at $Q$. It is known that the midpoint $R$ of the minor arc $PQ$ satisfies $CR\\perp AB$. Let $L$ be the intersection of rays $PQ$ and $CA$. Let $M$ be the midpoint of $AL$, $N$ the midpoint of $DR$, and $MX\\perp ON$ at $X$. Prove that the circumcircle of $\\triangle DNX$ passes through the center of $\\Gamma$.\n"
@title "China TST 2021 P5 · Reflecting the chord through the contact point"
@layer power [visible=false]
@layer radii [visible=false]
@layer chord [visible=false]
@layer reflectSide [visible=false]
@layer axis [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-power,-radii,-chord,-reflectSide,-axis,-goal] [ask="Name the centre of Γ H and the centre of Ω G. Why could we test the desired circle by comparing OH·OD with ON·OX?"] [note="O and H lie on the perpendicular bisector of AC, hence on OD. Also N,X lie on ON, so equality of the signed secant products gives cyclicity. Since X is a projection we may replace ON·OX by the vector dot product ON·OM. This removes X from the computation."]
@view step_2 [layers=main,power,-radii,-chord,-reflectSide,-axis,-goal] [ask="Set D=(0,0), A=(−1,0), C=(1,0), O=(0,t), H=(0,h), R=(x,y), M=(m,0). What is the test now?"] [note="N = (x/2,y/2). Therefore ON·OM = mx/2−ty/2+t², and OH·OD = t²−th. We need mx = t(y−2h). Orient B above AC and write u = (c,s) for the unit direction of AB. Since AB = AC = 2, B = A+2u. Equal distances from O give ts = 1−c."]
@view step_3 [layers=main,-power,radii,-chord,-reflectSide,-axis,-goal] [ask="Put Q = A+2q u. Which relation comes from HQ = HA? Why does the midpoint of CR have the form H+k u?"] [note="The chord AQ gives q = c+hs. Also CR ⟂ AB, so the perpendicular from H to CR is parallel to u. Its foot is H+k u, where k = (C−H)·u = c−hs = 2c−q. Thus R = 2H+2k u−C. In particular x = 2kc−1 and y−2h = 2ks."]
@view step_4 [layers=main,-power,radii,chord,-reflectSide,-axis,-goal] [ask="Because HR ⟂ PQ we have (L−Q)·(R−H)=0. Substitute L=(2m+1,0). What does mx become?"] [note="This gives mx = (qc−1)x+qs(y−h). Using x = 2kc−1 and y−h = h+2ks, the right side is 1+q²−2qc+2k(q−c) = 1−k². The target reduces to 1−k² = 2k(1−c). We have yet to use the second circle at P."]
@view step_5 [layers=main,-power,-radii,chord,reflectSide,-axis,-goal] [ask="R bisects the arc PQ. Why does reflecting the direction CQ in CR give the direction CP, and what is perpendicular to it?"] [note="Equal chords RP and RQ give equal angles at C modulo 180°. Thus CP is the reflected line. Use the orthonormal frame u and v = (−s,c) with CR parallel to v. In that frame CQ has components 2(q−c,s), so CP has direction (c−q,s). Since CP is the common chord, GH is perpendicular to that direction."]
@view step_6 [layers=main,-power,-radii,-chord,reflectSide,axis,-goal] [ask="The external tangent pair gives G=(1,2t). What does (G−H)·(c−q,s)=0 in the rotated frame yield?"] [note="The tangent at C gives G=(1,g), and AG bisects the angle at A, of half-angle tangent s/(1+c) = t, so g = 2t. In the rotated frame G−H has components c+(2t−h)s = 2−q and −s+(2t−h)c. Thus 0 = (2−q)(c−q)−s²+(2t−h)cs = q²−2q−2cq+4c−1 = k²+2k(1−c)−1."]
@view step_7 [layers=main,power,-radii,-chord,-reflectSide,-axis,goal] [ask="Now 1−k² = 2k(1−c). How do the two midpoint constructions turn this identity back into a circle?"] [note="The midpoint M and the perpendicular HR gave mx = 1−k². Since ts = 1−c this equals t(y−2h). The midpoint N halves R, so the first dot product test now gives equal powers at O. Hence D,N,X,H lie on a circle as required."]
# A minor arc with its midpoint on a perpendicular
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=77
# Test 1, Day 2, Problem 5. English translation from Chinese.

A = (0, 6) [label_angle=290, label_dist=8]
B = (-4.4, -0.7)
t = param(0.55, 0.723, 0.667)
U = homothety(rotate(A, B, -90), B, t) [color=blue, label="G", layers=axis]
Ω = circle(U, B) [color=blue]
C = reflect(B, line(A, U)) [label_angle=90]
ab = segment(A, B)
ac = segment(A, C)
D = midpoint(A, C) [label_angle=200, label_dist=7]
O = circumcenter(A, B, C)
q = (2-sqrt(1+2*t*t+5*t*t*t*t))/(1+t*t)
Q = divide(A, B, q) [label_angle=156]
Γ = circle(A, C, Q) [color=teal, label="Γ", label_angle=44, label_dist=15]
P = intersect(Γ, Ω, other(C)) [color=teal, label_angle=227]
name = text(reflect(P, U), "Ω") [color=blue, label_angle=322, label_dist=16]
R = intersect(Γ, perp(C, ab), other(C)) [color=teal, label_angle=220, label_dist=6]
cr = segment(C, R)
L = intersect(ray(P, Q), ray(C, A)) [label_angle=90]
pl = segment(P, L)
al = segment(A, L)
M = midpoint(A, L)
N = midpoint(D, R)
dr = segment(D, R)
X = foot(M, line(O, N))
ox = segment(O, X)
mx = segment(M, X)
H = center(Γ) [color=purple]
ω = circle(D, N, X) [color=purple, dash=dashed, layers=goal]

sec_OD = segment(O, D) [color=orange, layers=power]
sec_OH = segment(O, H) [color=orange, layers=power]
sec_OM = segment(O, M) [color=orange, layers=power]
sec_ON = segment(O, N) [color=orange, layers=power]
r_MXO = mark_right(M, X, O) [color=teal, layers=power]

T = midpoint(C, R) [color=orange, label_angle=250, label_dist=8, layers=radii]
rad_HT = segment(H, T) [color=orange, layers=radii]
rad_HR = segment(H, R) [color=orange, layers=radii]
rad_HQ = segment(H, Q) [color=orange, layers=radii]
rad_HA = segment(H, A) [color=orange, layers=radii]
r_HTC = mark_right(H, T, C) [color=teal, layers=radii]

chord_PQ = segment(P, Q) [color=teal, layers=chord]
chord_HR = segment(H, R) [color=teal, layers=chord]
chord_LQ = segment(L, Q) [color=teal, layers=chord]

ref_CP = segment(C, P) [color=orange, layers=reflectSide]
ref_CQ = segment(C, Q) [color=orange, layers=reflectSide]
ref_CR = segment(C, R) [color=orange, layers=reflectSide]
m_PCR = mark_angle(P, C, R) [color=orange, layers=reflectSide]
m_RCQ = mark_angle(R, C, Q) [color=orange, layers=reflectSide]

axis_UH = segment(U, H) [color=teal, layers=axis]
axis_UA = segment(U, A) [color=teal, layers=axis]
axis_UC = segment(U, C) [color=teal, layers=axis]
