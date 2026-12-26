@version 2
@writeup "## China TST 2026 P11\n\nLet $ABCD$ be a convex quadrilateral. The incircle of $\\triangle ABC$ touches $AB$ and $BC$ at $S$ and $T$, respectively; the incircle of $\\triangle BCD$ touches $BC$ and $CD$ at $U$ and $V$, respectively; the incircle of $\\triangle CDA$ touches $CD$ and $DA$ at $X$ and $Y$, respectively; the incircle of $\\triangle DAB$ touches $DA$ and $AB$ at $Z$ and $W$, respectively; the $A$-excircle of $\\triangle DAB$ touches $DA$ and $AB$ at $E$ and $F$, respectively; and the $C$-excircle of $\\triangle BCD$ touches $BC$ and $CD$ at $G$ and $H$, respectively. Prove that if the quadrilateral formed by lines $SY$, $TX$, $UW$ and $VZ$ is cyclic, then $E$, $F$, $G$ and $H$ are concyclic.\n"
@title "China TST 2026 P11 · The same imbalance at all four corners"
@layer incircles [visible=true]
@layer excircles [visible=false]
@layer chords [visible=true]
@layer conclusion [visible=false]
@layer lengths [visible=false]
@layer angles [visible=false]
@layer outer [visible=false]
@layer sides [visible=false]
@view step_1 [layers=main,incircles,-excircles,chords,-conclusion,-lengths,-angles,-outer,-sides] [ask="Let a,b,c,d be AB,BC,CD,DA in order. How do AS and AY depend on AC and the sides? Subtract them."] [note="A tangent length at a vertex equals the triangle semiperimeter minus the side across from it. Hence 2AS = a+AC−b and 2AY = d+AC−c. The diagonal disappears. Put δ = a+c−b−d, so AS−AY = δ/2."]
@view step_2 [layers=main,incircles,-excircles,-chords,-conclusion,lengths,-angles,-outer,-sides] [ask="AS−AY = δ/2. Compare BW−BU, CX−CT and DV−DZ. Why should these differences matter for cyclicity?"] [note="Twice (BW−BU) is (a+BD−d)−(b+BD−c). Twice (CX−CT) is (c+AC−d)−(b+AC−a). Twice (DV−DZ) is (c+BD−b)−(d+BD−a). All three equal δ. Thus in the four corner triangles the base angles lean in the same direction away from equality."]
@view step_3 [layers=main,-incircles,-excircles,chords,-conclusion,-lengths,angles,-outer,-sides] [ask="Call ∠ASY, ∠BWU, ∠CXT and ∠DVZ the four marked angles. Why is their sum a multiple of 180°?"] [note="Orient ABCD counterclockwise and use directed angles of lines modulo 180°. Turning SY to AB and then to UW adds the first two marked angles. Turning TX to CD then to VZ adds the last two. Cyclicity of the quadrilateral in the order SY, UW, TX, VZ means the turns from SY to UW and from TX to VZ sum to zero modulo 180°, by angles on the same chord."]
@view step_4 [layers=main,-incircles,-excircles,chords,-conclusion,lengths,angles,-outer,-sides] [ask="If δ is positive, how does ∠ASY compare with 90°−A/2? Can the four marked angles have the required sum?"] [note="AS > AY gives ∠ASY < ∠AYS, hence ∠ASY < 90°−A/2. All four bounds are strict and add to 180°, so the sum lies strictly between 0° and 180°. For negative δ the sum exceeds 180° but stays below 360° because each marked angle is less than 180° minus its corner angle. Neither works. Thus a+c = b+d."]
@view step_5 [layers=main,-incircles,-excircles,-chords,-conclusion,-lengths,-angles,outer,-sides] [ask="We already have AE = AF and CG = CH. Use a+c = b+d to compare BF with BG, then DE with DH."] [note="The external contact distances from A and C are the respective semiperimeters. Thus 2BF = d+BD−a = c+BD−b = 2BG. Likewise 2DE = a+BD−d = b+BD−c = 2DH. We get another four isosceles triangles, now around the outside."]
@view step_6 [layers=main,-incircles,-excircles,-chords,-conclusion,-lengths,-angles,outer,sides] [ask="Each of EF, FG, GH, HE is perpendicular to an angle bisector of ABCD. How do the turns between these lines finish the argument?"] [note="The bisectors at B and D also bisect the vertically opposite angles made by the extensions. Thus the turn from EF to FG equals the turn between the internal bisectors at A and B, namely 180°−(A+B)/2 modulo 180°. Likewise GH to HE gives 180°−(C+D)/2. The sum is 180°, which is exactly the cyclic angle criterion for EFGH."]
@view step_7 [layers=main,-incircles,-excircles,-chords,conclusion,-lengths,-angles,-outer,sides] [ask="Can you reverse the first part when a+c = b+d? Which numerical feature of the four triangles is decisive?"] [note="Each marked angle is then exactly half its triangle’s two base angles combined, so the four sum to 180°. Provided that the four lines form a quadrilateral in the stated order, this recovers its cyclicity. The equal signed differences prevent one corner from compensating for another."]
# Eight incircle contacts, four excircle contacts and a cyclic quadrilateral
# Source: https://artofproblemsolving.com/community/c6h3795164p37494678
# Test 1, Day 4, Problem 11.

B = (-4, 0)
D = (4, 0)
M = midpoint(B, D) [hidden]
N = rotate(D, M, 90) [hidden]
u = param(1.21, 1.43, 1.34)
v = param(0.035, 0.17, 0.08)
w = param(1.45, 1.8, 1.5)
A = translate(homothety(D, M, u*v), M, homothety(N, M, sqrt((u*u-1)*(1-v*v))))
C = translate(homothety(D, M, w*v), M, homothety(N, M, -sqrt((w*w-1)*(1-v*v))))
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=gray, dash=dashed, opacity=0.6, layers=incircles]
bd = segment(B, D) [color=gray, dash=dashed, opacity=0.6, layers=incircles]
I_1 = incenter(A, B, C) [hidden]
I_2 = incenter(B, C, D) [hidden]
I_3 = incenter(C, D, A) [hidden]
I_4 = incenter(D, A, B) [hidden]
S = foot(I_1, A, B) [color=teal]
T = foot(I_1, B, C) [color=teal]
U = foot(I_2, B, C) [color=teal]
V = foot(I_2, C, D) [color=teal]
X = foot(I_3, C, D) [color=teal, label_angle=337, label_dist=10]
Y = foot(I_3, D, A) [color=teal]
Z = foot(I_4, D, A) [color=teal]
W = foot(I_4, A, B) [color=teal]
ω_1 = circle(I_1, S) [color=teal, opacity=0.45, layers=incircles]
ω_2 = circle(I_2, U) [color=teal, opacity=0.45, layers=incircles]
ω_3 = circle(I_3, X) [color=teal, opacity=0.45, layers=incircles]
ω_4 = circle(I_4, Z) [color=teal, opacity=0.45, layers=incircles]
J_1 = excenter(A, D, B) [hidden]
J_2 = excenter(C, B, D) [hidden]
E = foot(J_1, D, A) [color=purple]
F = foot(J_1, A, B) [color=purple]
G = foot(J_2, B, C) [color=purple]
H = foot(J_2, C, D) [color=purple]
de = segment(D, E)
bf = segment(B, F)
bg = segment(B, G)
dh = segment(D, H)
γ_1 = circle(J_1, E) [color=purple, opacity=0.6, layers=excircles]
γ_2 = circle(J_2, G) [color=purple, opacity=0.6, layers=excircles]
sy = segment(S, Y) [color=blue, layers=chords]
tx = segment(T, X) [color=blue, layers=chords]
uw = segment(U, W) [color=blue, layers=chords]
vz = segment(V, Z) [color=blue, layers=chords]
P = intersect(line(S, Y), line(V, Z)) [color=blue, label="", layers=chords]
Q = intersect(line(V, Z), line(T, X)) [color=blue, label="", layers=chords]
R = intersect(line(T, X), line(U, W)) [color=blue, label="", layers=chords]
L = intersect(line(U, W), line(S, Y)) [color=blue, label="", layers=chords]
p = polygon(P, Q, R, L) [color=blue, width=2, layers=chords]
ν = circle(P, Q, R) [color=blue, layers=chords]
μ = circle(E, F, G) [color=purple, dash=dashed, layers=conclusion]

len_AS = segment(A, S) [color=orange, layers=lengths]
len_AY = segment(A, Y) [color=orange, layers=lengths]
len_BW = segment(B, W) [color=orange, layers=lengths]
len_BU = segment(B, U) [color=orange, layers=lengths]
len_CX = segment(C, X) [color=orange, layers=lengths]
len_CT = segment(C, T) [color=orange, layers=lengths]
len_DV = segment(D, V) [color=orange, layers=lengths]
len_DZ = segment(D, Z) [color=orange, layers=lengths]

ang_ASY = mark_angle(A, S, Y) [color=orange, layers=angles]
ang_BWU = mark_angle(B, W, U) [color=orange, layers=angles]
ang_CXT = mark_angle(C, X, T) [color=orange, layers=angles]
ang_DVZ = mark_angle(D, V, Z) [color=orange, layers=angles]

ext_BF = segment(B, F) [color=orange, layers=outer]
ext_BG = segment(B, G) [color=orange, layers=outer]
ext_DE = segment(D, E) [color=orange, layers=outer]
ext_DH = segment(D, H) [color=orange, layers=outer]

edge_EF = segment(E, F) [color=purple, layers=sides]
edge_FG = segment(F, G) [color=purple, layers=sides]
edge_GH = segment(G, H) [color=purple, layers=sides]
edge_HE = segment(H, E) [color=purple, layers=sides]
