@version 2
@writeup "## Iran TST 2019 P4\n\nConsider triangle $ABC$ with orthocenter $H$. Let points $M$ and $N$ be the midpoints of segments $BC$ and $AH$. Point $D$ lies on line $MH$ so that $AD\\parallel BC$ and point $K$ lies on line $AH$ so that $DNMK$ is cyclic. Points $E$ and $F$ lie on lines $AC$ and $AB$ such that $\\angle EHM=\\angle C$ and $\\angle FHM=\\angle B$. Prove that points $D,E,F$ and $K$ lie on a circle.\n"
@title "Iran TST 2019 P4 · Check the direction of the two angle turns"
@layer alt [visible=false]
@layer diameter [visible=false]
@layer rays [visible=false]
@layer result [visible=false]
@layer other [visible=false]
@view start [layers=main,-alt,-diameter,-rays,-result,-other] [ask="The ordinary angle equations may allow more than one ray. Start by turning HM toward HE by +C and toward HF by −B."] [note="Orient BC to the right and A above it. Set B = (−1,0), C = (1,0), A = (a,h) in units of half the base. The teal arc marks the circle DNMK. Here A is obtuse, so we will be able to test both choices for HE. First solve for the rays just specified."]
@view vertical [layers=main,alt,-diameter,-rays,-result,-other] [ask="Write H = (a,t). How do BH ⟂ AC and AD ∥ BC locate H,D,N?"] [note="The altitude gives ht = 1−a². Thus D = (ah/t,h) and N = (a,(h+t)/2). Here t ≠ 0 and h ≠ t because D and the specified circle must be defined. Also a ≠ 0, or D,N,M would be collinear."]
@view power [layers=main,alt,diameter,-rays,-result,-other] [ask="Use the power of H in (DNMK). What is the signed height k of K?"] [note="The signed product on MD is (D−H)·(M−H) = −(h−t)(a²+t²)/t. On NK it is (h−t)(k−t)/2. Hence k = −t−2a²/t. Now the circle through A,K,D has the especially simple equation (x−a)(x−ah/t)+(y−h)(y−k) = 0."]
@view turns [layers=main,-alt,-diameter,rays,-result,-other] [ask="Rotate HM = (−a,−t) by +C. Using ht = 1−a², where does the resulting line meet AC?"] [note="Up to a positive scale the rotation uses cosine and sine proportional to 1−a and h. The rotated vector becomes (1−a,−ah−(1−a)t). Divide by 1−a and add H to get E = (1+a,−a(1+a)/t). Similarly F = (a−1,a(1−a)/t). These are positive ray parameters when |a| < 1, as in the figure. Both points lie on the perpendicular to HM through M."]
@view circle [layers=main,-alt,diameter,rays,result,-other] [ask="Substitute E into the circle equation. Can F be checked by symmetry instead of a second expansion?"] [note="The value at E is 1+a−ah/t−(1+a)(t²+a²−a)/t² = 0 by ht = 1−a². Reversing the horizontal axis sends a to −a and interchanges E and F, so F also lies on this circle. Thus the indicated turns give the desired conclusion."]
@view choice [layers=main,-alt,-diameter,-rays,result,other] [ask="Take A = (1,2), B = (−3,0), C = (3,0) in the displayed scale. Could the opposite 45° turn also meet line AC?"] [note="Here H = (1,4), M = (0,0), D = (1/2,2), N = (1,3), K = (1,−9/2), E = (4,−1) and F = (−2,1/2). The alternate point E′ = (−1/4,13/4) is on AC. The dot product of HE′ and HM and the absolute determinant are both 17/4, so ∠E′HM = 45° = ∠C. The other angle is unchanged."]
@view exception [layers=main,alt,-diameter,-rays,result,other] [ask="Does E′ lie on the same circle through D,F,K? What condition would single out the successful construction?"] [note="The circle equation at this scale is (x−1)(x−1/2)+(y−2)(y+9/2) = 0. Its value at E′ is 85/8, not zero. The ordinary angles alone therefore do not force the conclusion. For |a| < 1, specifying the turns from HM as +C and −B in the chosen orientation resolves this ambiguity."]
# Two angle conditions at the orthocenter
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 2, problem 4.

# 2019 Team Selection Test, p. 13.

B = (-3, 0)
C = (3, 0)
A = (1, 2) [label_angle=325, label_dist=8]
abc = polygon(A, B, C)

H = orthocenter(A, B, C) [label_angle=45, label_dist=9]
M = midpoint(B, C)
N = midpoint(A, H) [label_angle=0, label_dist=7]
D = intersect(line(M, H), parallel(A, line(B, C))) [label_angle=290, label_dist=8]
ad = segment(A, D)
dm = segment(D, M) [color=gray]
u = circumcircle(D, N, M) [hidden]
K = intersect(line(A, H), u, other(N))
ak = segment(A, K) [color=gray]
T_1 = on(segment(N, K), 1/2) [hidden]
T_2 = intersect(perpendicular(T_1, line(N, K)), u, near(M)) [hidden]
arc1 = trace(T_2, T_1) [color=teal]
U = rotate(M, H, angle(B, C, A)) [hidden]
V = rotate(M, H, -angle(C, B, A)) [hidden]
E = intersect(line(A, C), line(H, U))
F = intersect(line(A, B), line(H, V))
bf = segment(B, F)
he = segment(H, E) [color=blue]
hf = segment(H, F) [color=blue]
v = circumcircle(D, K, F) [color=purple, layers=result]

bh = segment(B, H) [color=orange, layers=alt]
ch = segment(C, H) [color=orange, layers=alt]
hn = segment(H, N) [color=purple, layers=alt]

mk = segment(M, K) [color=teal, layers=diameter]
hd = segment(H, D) [color=teal, layers=diameter]
kn = segment(K, N) [color=teal, layers=diameter]

me = segment(M, E) [color=orange, layers=rays]
mf = segment(M, F) [color=orange, layers=rays]
right = mark_right(H, M, E) [color=orange, layers=rays]

E' = intersect(line(A, C), line(H, rotate(M, H, -angle(B, C, A)))) [color=orange, layers=other]
he1 = segment(H, E') [color=orange, width=2, layers=other]
ae1 = segment(A, E') [color=orange, layers=other]
