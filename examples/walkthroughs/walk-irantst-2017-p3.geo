@version 2
@writeup "## Iran TST 2017 P3\n\nIn triangle $ABC$ let $I_a$ be the $A$-excenter. Let $\\omega$ be an arbitrary circle that passes through $A$ and $I_a$ and intersects the extensions of sides $AB$ and $AC$ (extended from $B$ and $C$) at $X$ and $Y$, respectively. Let $S$ and $T$ be points on segments $I_aB$ and $I_aC$, respectively, such that $\\angle AXI_a=\\angle BTI_a$ and $\\angle AYI_a=\\angle CSI_a$. Suppose that lines $BT$ and $CS$ intersect at $K$, and lines $KI_a$ and $TS$ intersect at $Z$. Prove that $X,Y,Z$ are collinear.\n"
@title "Iran TST 2017 P3 · Reflect both extensions to one base point"
@layer center_control [visible=false]
@layer base [visible=false]
@layer cyclic [visible=false]
@layer coordinate [visible=false]
@layer links [visible=false]
@layer pencil [visible=false]
@layer answer [visible=false]
@view start [layers=main,-center_control,-base,-cyclic,-coordinate,-links,-pencil,-answer] [ask="Write J for Iₐ. How can the circle through A,J tell us the sum AX+AY? Use unit vectors i,j along AB,AC."] [note="Take A as origin and write J = λ(i+j). For the center O of ω we have AX = 2O·i and AY = 2O·j by equal radii. Hence their sum is 2O·J/λ = |J|²/λ = 2J·i. The contact on line AB is the projection of J at distance J·i equal to the semiperimeter from A, so the sum is AB+AC+BC."]
@view reflect [layers=main,-center_control,base,-cyclic,-coordinate,-links,-pencil,-answer] [ask="Thus BX+CY = BC. Choose L on BC with BL = BX. Which reflections send X and Y to L?"] [note="The external bisectors BJ and CJ exchange the extension rays with BC and CB respectively. Since CL = CY, reflection in BJ sends X to L and reflection in CJ sends Y to L. This converts the two given angles into ∠BLJ and ∠CLJ."]
@view circles [layers=main,-center_control,base,cyclic,-coordinate,-links,-pencil,-answer] [ask="Now ∠BTJ = ∠BLJ and ∠CSJ = ∠CLJ. Which two circles give products along BJ and CJ?"] [note="T,L lie on the same side of BJ and S,L on the same side of CJ. Thus B,T,J,L are cyclic, as are C,S,J,L. Taking powers at C and B gives CT·CJ = CL·CB and BS·BJ = BL·BC."]
@view ratios [layers=main,-center_control,-base,-cyclic,coordinate,-links,-pencil,-answer] [ask="Use B = (0,0), C = (1,0), J = (u,v), L = (l,0). Put s = BS/BJ and t = CT/CJ. Where are S and T?"] [note="We have S = sJ and T = (1−t)C+tJ. By the power relations l = s BJ² and 1−l = t CJ². Reflection of L in BJ gives X = 2uS−lC, since its projection on BJ is uS. Similarly Y = 2(1−u)T+(2u−l)C."]
@view parallel [layers=main,-center_control,base,-cyclic,-coordinate,links,-pencil,-answer] [ask="Show that X−S and Y−T are opposite multiples of one vector. What weighted average then lies on both XY and ST?"] [note="Let V = (2u−1)J−BJ² C. Substitution gives X−S = sV and Y−T = −tV, using CJ² = BJ²+1−2u. Thus tX+sY = tS+sT, and W = (tS+sT)/(s+t) lies on both lines."]
@view cevian [layers=main,-center_control,-base,-cyclic,-coordinate,links,pencil,-answer] [ask="Why must this W lie on JK? Compare the coefficients of B and C in affine combinations of B,C,J."] [note="On BT the ratio of the C and J coefficients is (1−t)/t. On CS the ratio of the B and J coefficients is (1−s)/s. Hence K has coefficients proportional to ((1−s)/s,(1−t)/t,1). Multiplying by st gives (t(1−s),s(1−t),st)."]
@view finish [layers=main,-center_control,-base,-cyclic,-coordinate,-links,pencil,answer] [ask="Which ratio stays fixed on line JK? Check it for the average W and identify Z."] [note="For W the coefficients are proportional to (t(1−s),s(1−t),2st). The ratio of the first two is unchanged, which puts W on JK. Since W also lies on ST, it equals Z. The same average of X,Y now proves the collinearity."]
# An excenter and two equal-angle constructions
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 1, problem 3.

# 2017 Team Selection Test, p. 13.

B = (-4, 0)
C = (4, 0)
A = (-3.5, 3)
abc = polygon(A, B, C)

I_a = excenter(A, B, C)
# The circle passes through A and the excenter.
O = translate(midpoint(A, I_a), A, divide(A, rotate(I_a, A, 90), 1/7)) [label="", color=gray, layers=center_control]
w = circle(O, A) [color=gray, label="ω"]
X = intersect(ray(A, B), w, other(A))
Y = intersect(ray(A, C), w, other(A))
bx = segment(B, X)
cy = segment(C, Y)
xi = segment(X, I_a) [color=gray, dash=dashed]
yi = segment(Y, I_a) [color=gray, dash=dashed]
bi = segment(B, I_a) [color=gray]
ci = segment(C, I_a) [color=gray]
U = rotate(C, I_a, -angle(A, X, I_a)) [hidden]
V = rotate(B, I_a, angle(A, Y, I_a)) [hidden]
T = intersect(parallel(B, line(I_a, U)), segment(I_a, C))
S = intersect(parallel(C, line(I_a, V)), segment(I_a, B))
bt = segment(B, T) [color=blue]
cs = segment(C, S) [color=teal]
K = intersect(bt, cs)
ki = segment(K, I_a) [color=purple]
ts = segment(T, S) [color=purple]
Z = intersect(ki, ts) [label_angle=245, label_dist=8]
xy = segment(X, Y) [color=blue, dash=dashed, layers=answer]

L = reflect(X, line(B, I_a)) [color=orange, layers=base]
xl = segment(X, L) [color=blue, dash=dashed, layers=base]
yl = segment(Y, L) [color=teal, dash=dashed, layers=base]
lj = segment(L, I_a) [color=orange, layers=base]

w1 = circumcircle(B, I_a, L) [color=blue, layers=cyclic]
w2 = circumcircle(C, I_a, L) [color=teal, layers=cyclic]

bj1 = segment(B, I_a) [color=blue, width=2, layers=coordinate]
cj1 = segment(C, I_a) [color=teal, width=2, layers=coordinate]

xs = segment(X, S) [color=orange, width=2, layers=links]
yt = segment(Y, T) [color=orange, width=2, layers=links]

kst = polygon(K, S, T) [color=orange, layers=pencil]
kj1 = line(K, I_a) [color=purple, dash=dashed, layers=pencil]
