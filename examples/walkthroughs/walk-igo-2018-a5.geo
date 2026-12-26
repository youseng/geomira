@version 2
@writeup "## IGO 2018 Advanced P5\n\n$ABCD$ is a cyclic quadrilateral. A circle passing through $A,B$ is tangent to segment $CD$ at point $E$. Another circle passing through $C,D$ is tangent to $AB$ at point $F$. Point $G$ is the intersection point of $AE,DF$, and point $H$ is the intersection point of $BE$, $CF$. Prove that the incenters of triangles $AGF$, $BHF$, $CHE$, $DGE$ lie on a circle.\n"
@title "IGO 2018 Advanced P5 · Pair the incentres before joining all four"
@layer base [visible=false]
@layer angles [visible=false]
@layer right [visible=false]
@layer ring [visible=false]
@layer both [visible=false]
@layer answer [visible=false]
@view read [layers=main,-base,-angles,-right,-ring,-both,-answer] [ask="At G, which line contains two incentres because their triangles use vertically opposite angles? What happens at H?"] [note="The internal bisectors of vertically opposite angles share a line. Thus I₁,G,I₄ are collinear and I₂,H,I₃ are collinear. These are the external bisectors at G and H of triangles GEF and HEF. We will try to put each pair on a circle through E,F."]
@view power [layers=main,base,-angles,-right,-ring,-both,-answer] [ask="Let M be the meeting of AB and CD if finite. Which three circle powers show ME=MF?"] [note="Tangency gives ME²=MA·MB and MF²=MC·MD. The cyclic quadrilateral makes the products equal. If AB ∥ CD, its symmetry axis bisects the two chords. The tangent points E,F are on that axis, and the angle bisectors in the next step follow by symmetry."]
@view bisect [layers=main,base,angles,-right,-ring,-both,-answer] [ask="Why does ME=MF make EF the internal angle bisector at E in AEB and at F in CFD?"] [note="For example, take A nearer M. Tangent–secant similarity MEA ∼ MBE gives AE/BE=MA/ME. As MF²=MA·MB, AF/BF=(MF−MA)/(MB−MF)=MA/MF. Hence the ratios agree. Reverse the names if B is nearer, and repeat for C,D."]
@view small [layers=main,base,angles,right,-ring,-both,-answer] [ask="Put φ=∠FBH, θ=∠FEB and ψ=∠BEC. Why is 2θ+ψ=180°−φ? What is ∠FEI₃?"] [note="The tangent at E gives ∠DEA=∠EBA=φ. Thus ∠AEC=180°−φ=2θ+ψ. Since EI₃ bisects BEC, ∠FEI₃=θ+ψ/2=90°−φ/2."]
@view circle [layers=main,base,-angles,right,ring,-both,-answer] [ask="Now ∠FI₂I₃ = ∠FI₂H = 90°+φ/2. What does the supplementary pair prove? Repeat on the other side."] [note="The incenter formula in BHF gives that angle since H is between I₂ and I₃. Thus E,F,I₂,I₃ are cyclic. Reversing left and right gives E,F,I₁,I₄ cyclic as well. We have obtained the two circles through the same chord."]
@view axis [layers=main,base,-angles,-right,ring,both,-answer] [ask="Reflection in EF swaps G,H. Where must the lines I₁I₄ and I₂I₃ meet if they are not parallel?"] [note="The two angle bisectors at E,F interchange the lines to G and H under reflection, hence interchange those vertices. Their external bisectors also reflect to each other. They meet on EF at a point P, the exterior division point of EF."]
@view finish [layers=main,base,-angles,-right,-ring,both,answer] [ask="Use power at P to join the two circles into one conclusion. How can symmetry finish the parallel case?"] [note="With directed lengths PI₁·PI₄=PE·PF=PI₂·PI₃, so all four incentres are cyclic. In the parallel case both exterior bisectors run parallel to EF. Each pair is a chord of a circle through E,F, so both chords have the same perpendicular bisector as EF. The four points form an isosceles trapezoid."]
# Four incenters from two tangent circles

O = (0, 0) [hidden]
ω = circle(O, 4) [color=gray, dash=dashed]
A = on(ω, 123)
B = on(ω, 19)
C = on(ω, 306)
D = on(ω, 220)
q = polygon(A, B, C, D)
# The contact ratios use distances to the opposite sides, even for parallel sides.
a = sqrt(dist(A, foot(A, C, D)))
b = sqrt(dist(B, foot(B, C, D)))
c = sqrt(dist(C, foot(C, A, B)))
d = sqrt(dist(D, foot(D, A, B)))
E = homothety(D, C, c / (c + d))
F = homothety(B, A, a / (a + b))
u = circumcircle(A, B, E) [color=blue]
v = circumcircle(C, D, F) [color=teal]
s_1 = segment(A, E)
s_2 = segment(D, F)
s_3 = segment(B, E)
s_4 = segment(C, F)
G = intersect(s_1, s_2)
H = intersect(s_3, s_4)
I_1 = incenter(A, G, F) [color=purple, label_angle=300, label_dist=14]
I_2 = incenter(B, H, F) [color=purple, label_angle=211, label_dist=15]
I_3 = incenter(C, H, E) [color=purple, label_angle=91, label_dist=14]
I_4 = incenter(D, G, E) [color=purple]

ef = segment(E, F) [color=orange, layers=base]

a1 = mark_angle(A, E, F) [color=orange, layers=angles]
a2 = mark_angle(F, E, B) [color=orange, layers=angles]
b1 = mark_angle(C, F, E) [color=teal, layers=angles]
b2 = mark_angle(E, F, D) [color=teal, layers=angles]

he = segment(H, E) [color=purple, layers=right]
fi = segment(F, I_2) [color=purple, layers=right]
ei = segment(E, I_3) [color=purple, layers=right]
jk = line(I_2, I_3) [color=purple, layers=right]

first = circumcircle(E, F, I_2) [color=purple, layers=ring]
second = circumcircle(E, F, I_1) [color=orange, layers=ring]

il = line(I_1, I_4) [color=orange, layers=both]
jk2 = line(I_2, I_3) [color=purple, layers=both]
ef2 = line(E, F) [color=teal, dash=dashed, layers=both]

result = circumcircle(I_1, I_2, I_3) [color=purple, layers=answer]
claim on(I_3, first)
claim on(I_4, second)
claim collinear(I_1, G, I_4)
claim collinear(I_2, H, I_3)
claim on(I_4, result)
