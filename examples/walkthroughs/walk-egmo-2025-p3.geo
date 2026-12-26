@version 2
@writeup "## EGMO 2025 P3\n\nLet $ABC$ be an acute triangle. Points $B$, $D$, $E$, and $C$ lie on a line in this order and satisfy $BD = DE = EC$. Let $M$ and $N$ be the midpoints of $AD$ and $AE$, respectively. Suppose triangle $ADE$ is acute, and let $H$ be its orthocentre. Points $P$ and $Q$ lie on lines $BM$ and $CN$, respectively, such that $D$, $H$, $M$, and $P$ are concyclic and pairwise different, and $E$, $H$, $N$, and $Q$ are concyclic and pairwise different. Prove that $P$, $Q$, $N$, and $M$ are concyclic.\n\nThe orthocentre of a triangle is the point of intersection of its altitudes.\n"
@title "EGMO 2025 P3 · Canceling two powers on a trisected base"
@layer tip [visible=false]
@layer base [visible=false]
@layer left [visible=true]
@layer right [visible=true]
@layer chord [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-tip,-base,left,right,-chord,-result] [ask="Put T = BM ∩ CN. Since MN is a midline in ADE, where are M and N on the two rays from T?"] [note="Use BD = DE = EC = 1 as unit. Then MN ∥ BC and MN/BC = 1/6. Thus TM/TB = TN/TC = 1/6. Equivalently TB = 6 BM/5 and TM = BM/5, and the corresponding formulas hold on TC. Concyclicity asks for equal products from T."]
@view step_2 [layers=main,tip,-base,-left,-right,-chord,-result] [ask="Write u = BM·BP and v = CN·CQ in directed lengths from B and C. What equality would give TM·TP = TN·TQ?"] [note="Orient the rays from T toward B and C. Then TM·TP = (BM/5)(6 BM/5 − BP) = (6 BM²/5 − u)/5. Similarly TN·TQ = (6 CN²/5 − v)/5. Thus we need u − v = 6(BM² − CN²)/5. Compute the difference before finding P or Q."]
@view step_3 [layers=main,tip,base,-left,-right,-chord,-result] [ask="Use D=(0,0), E=(1,0), A=(a,h). What is BM² − CN²? What is the height k of H?"] [note="The two midpoints have equal heights. Hence BM² − CN² = ((a + 2)² − (3 − a)²)/4 = 5(2a − 1)/4. The target is now u − v = 3(2a − 1)/2. Since H=(a,k) and DH ⟂ AE, we have hk = a(1 − a). Acuteness gives 0 < a < 1 and h > k > 0."]
@view step_4 [layers=main,-tip,base,left,-right,-chord,-result] [ask="Let x² + y² = λx + μy describe the circle through D,H,M. How does λ determine u?"] [note="The circle passes through the origin D, which explains the missing constant. Substituting B=(−1,0) in the power expression gives u = 1 + λ. Equivalently the other cut on the base has abscissa λ. We need only the part of λ that changes when we reflect the coordinates."]
@view step_5 [layers=main,-tip,base,left,-right,chord,-result] [ask="Substitute H and M to get aλ + kμ = a² + k² and aλ + hμ = (a² + h²)/2. How can hk simplify λ?"] [note="Multiply the first equation by 2h and the second by 2k, then subtract. This gives 2a(h − k)λ = 2ha² + 2hk² − ka² − kh². Using hk = a(1 − a), the right side is a((3a − 1)(h − k) + k). Hence λ = (3a − 1)/2 + k/(2(h − k))."]
@view step_6 [layers=main,-tip,base,-left,right,-chord,-result] [ask="So u = (3a + 1)/2 + k/(2(h − k)). Which term survives unchanged when we work from E toward D?"] [note="Reflect the coordinate axis by replacing x with 1 − x. The second calculation uses 1 − a instead of a, with h and k unchanged. Thus v = (3(1 − a) + 1)/2 + k/(2(h − k)). The fraction cancels, giving u − v = 3(2a − 1)/2."]
@view step_7 [layers=main,tip,-base,-left,-right,-chord,result] [ask="We have u − v = 6(BM² − CN²)/5. How does the secant test at T finish the argument?"] [note="Substitution gives TM·TP = TN·TQ, so the converse secant theorem puts the four points on one circle. For a position check, ABC acute gives h² − a(1 − a) > 2. Hence 0 < k/(2(h − k)) < 1/16 and BM² − u = ((1 − a)² + 1 + h²)/4 − k/(2(h − k)) > 0. Thus P is inside BM and similarly Q inside CN, so neither equals T."]
# Thirds of a side and circles through an orthocentre

A = (-0.7, 6.2)
B = (-6, 0)
C = (6, 0)
abc = polygon(A, B, C)
D = homothety(C, B, 1/3)
E = homothety(B, C, 1/3)
M = midpoint(A, D)
N = midpoint(A, E)
H = orthocenter(A, D, E)
a = segment(A, D) [color=gray]
b = segment(A, E) [color=gray]
u = circumcircle(D, H, M) [color=teal, layers=left]
v = circumcircle(E, H, N) [color=blue, layers=right]
s = line(B, M) [color=purple]
t = line(C, N) [color=purple]
P = intersect(s, u, other(M))
Q = intersect(t, v, other(N))

T = intersect(s, t) [color=orange, layers=tip]
c_MN = segment(M, N) [color=orange, layers=tip]
c_BC = segment(B, C) [color=orange, layers=tip]

W = foot(A, D, E) [color=purple, layers=base]
c_AW = segment(A, W) [color=purple, layers=base]
c_DH = segment(D, H) [color=purple, layers=base]

c_HM = segment(H, M) [color=teal, layers=chord]
c_MD = segment(M, D) [color=teal, layers=chord]

common = circumcircle(M, P, N) [color=orange, layers=result]
