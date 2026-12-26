@version 2
@writeup "## IGO 2015 Advanced P5\n\nRectangles $ABA_1B_2$, $BCB_1C_2$, $CAC_1A_2$ lie outside triangle $ABC$. Let $C'$ be a point such that $C'A_1 \\perp A_1C_2$ and $C'B_2 \\perp B_2C_1$. Points $A'$ and $B'$ are defined similarly. Prove that lines $AA'$, $BB'$, $CC'$ concur.\n"
@title "IGO 2015 Advanced P5 · Find a common translation point inside the triangle"
@layer rect [visible=true]
@layer given [visible=true]
@layer rays [visible=false]
@layer feet [visible=false]
@layer copy [visible=false]
@layer offsets [visible=false]
@layer first [visible=false]
@layer answer [visible=false]
@view read [layers=main,rect,given,-rays,-feet,-copy,-offsets,-first,-answer] [ask="Name the outward rectangle heights x, y, z on BC, CA, AB. Which point P would translate to A′ along with B and C?"] [note="Translate triangle A′C₂B₁ back by the vector C₂B. The base becomes BC, with A′ sent to a point satisfying BP ⟂ A₁C₂ and CP ⟂ B₁A₂. Can we make all three such perpendiculars concur at one P?"]
@view choose [layers=main,rect,-given,rays,-feet,-copy,-offsets,-first,-answer] [ask="Choose P inside with distances d₁,d₂,d₃ to BC,CA,AB satisfying xd₁ = yd₂ = zd₃ = k. Why does P exist?"] [note="For any point the signed distances to the three sides, positive inside, are proportional to barycentrics divided by the side lengths, by the area formula. Take positive barycentric weights a/x,b/y,c/z with a=BC,b=CA,c=AB. This fixes P and a positive k."]
@view normal [layers=main,rect,-given,rays,feet,-copy,-offsets,-first,-answer] [ask="Let n₁,n₂,n₃ be outward unit normals in side order BC,CA,AB. Why is AP perpendicular to B₂C₁ = y n₂ − z n₃?"] [note="The vector AP has dot products −d₂ and −d₃ with the corresponding outward normals. Therefore AP·B₂C₁=−yd₂+zd₃=0. The other two perpendiculars follow cyclically."]
@view translate [layers=main,rect,given,rays,-feet,copy,-offsets,-first,-answer] [ask="Now BP ⟂ A₁C₂ and CP ⟂ B₁A₂. What happens if you shift triangle PBC by x n₁?"] [note="B,C land on C₂,B₁. The translated lines through them are precisely the two defining lines of A′. So A′=P+x n₁. Similarly B′=P+y n₂ and C′=P+z n₃."]
@view distances [layers=main,-rect,given,-rays,-feet,-copy,offsets,-first,-answer] [ask="With λ=k/(xyz), set F₁ = cos A + λx, and cycle. What are the signed distances of A′ to CA and AB?"] [note="Since n₁·n₂=−cos C, the distance to CA is d₂+x cos C=k/y+x cos C=xF₃. The distance to AB is xF₂. Only the ratio of these distances matters for the line through A."]
@view line [layers=main,-rect,given,-rays,-feet,-copy,offsets,first,-answer] [ask="The signed distances of A′ to CA and AB are xF₃ and xF₂. Which triple of distances works on all three lines?"] [note="Use trilinears (signed distances up to scale). Points on AA′ satisfy F₂t₂=F₃t₃ since both distances vanish at A and vary linearly. Cyclically we want F₁t₁=F₂t₂=F₃t₃. If a factor vanishes, its vertex works. Otherwise use (1/F₁,1/F₂,1/F₃)."]
@view finite [layers=main,-rect,given,-rays,-feet,-copy,-offsets,-first,answer] [ask="Why can a/F₁+b/F₂+c/F₃ never vanish? If one factor is negative, compare the sum with its value at λ=0."] [note="If all factors are positive this is immediate. Otherwise exactly one angle is obtuse and its factor stays negative from 0 up to λ. Each term decreases there. At 0 the sum is 2R(tan A+tan B+tan C)=2R tan A tan B tan C<0 by the sine rule and angle sum. So the barycentric weights have nonzero sum and the common point is finite."]
@view finish [layers=main,rect,given,-rays,-feet,-copy,-offsets,-first,answer] [ask="AA′, BB′ and CC′ now meet at T. For equal rectangle heights, which familiar triangle centre did we use for P?"] [note="With x=y=z the distances of P to all three sides agree, so P is the incentre. T need not equal P. The proof first finds P for the translations, then uses the reciprocals of the three factors to locate T."]
# Three rectangles outside a triangle

A = (-0.8, 6) [label_angle=65, label_dist=16]
B = (-4, 0)
C = (4, 0) [label_angle=90]
abc = polygon(A, B, C)
A_1 = on(ray(B, rotate(A, B, 90)), 3/5)
B_2 = translate(A_1, B, A)
B_1 = on(ray(C, rotate(B, C, 90)), 9/20)
C_2 = translate(B_1, C, B)
C_1 = on(ray(A, rotate(C, A, 90)), 1/2)
A_2 = translate(C_1, A, C)
q_1 = polygon(A, B, A_1, B_2) [layers=rect]
q_2 = polygon(B, C, B_1, C_2) [layers=rect]
q_3 = polygon(C, A, C_1, A_2) [layers=rect]

g = segment(A_1, C_2) [color=gray, dash=dashed, layers=rect]
h = segment(B_2, C_1) [color=gray, dash=dashed, layers=rect]
k = segment(B_1, A_2) [color=gray, dash=dashed, layers=rect]
C' = intersect(perp(A_1, g), perp(B_2, h)) [layers=given]
A' = intersect(perp(B_1, k), perp(C_2, g)) [layers=given]
B' = intersect(perp(C_1, h), perp(A_2, k)) [label_angle=61, label_dist=17, layers=given]
s_1 = segment(C', A_1) [color=teal, layers=given]
s_2 = segment(C', B_2) [color=teal, layers=given]
s_3 = segment(A', B_1) [color=teal, layers=given]
s_4 = segment(A', C_2) [color=teal, layers=given]
s_5 = segment(B', C_1) [color=teal, layers=given]
s_6 = segment(B', A_2) [color=teal, layers=given]

a = segment(A, A') [color=purple, layers=answer]
b = segment(B, B') [color=purple, layers=answer]
c = segment(C, C') [color=purple, layers=answer]
T = intersect(line(A, A'), line(B, B')) [color=purple, layers=answer]

pa = perp(A, h) [color=orange, layers=rays]
pb = perp(B, g) [color=orange, layers=rays]
pc = perp(C, k) [color=orange, layers=rays]
P = intersect(pa, pb) [color=orange, layers=rays]
claim on(P, pc)

pd = segment(P, foot(P, B, C)) [color=teal, layers=feet]
pe = segment(P, foot(P, C, A)) [color=teal, layers=feet]
pf = segment(P, foot(P, A, B)) [color=teal, layers=feet]

copy0 = polygon(P, B, C) [color=purple, layers=copy]
copyA = polygon(A', C_2, B_1) [color=purple, layers=copy]
claim dist(P, A') = dist(B, C_2)

P0 = intersect(pa, pb) [label="P", color=orange, layers=offsets]
ua = segment(P0, A') [color=orange, layers=offsets]
ub = segment(P0, B') [color=orange, layers=offsets]
uc = segment(P0, C') [color=orange, layers=offsets]
claim perpendicular(ua, line(B, C))
claim perpendicular(ub, line(C, A))
claim perpendicular(uc, line(A, B))

la = line(A, A') [color=purple, layers=first]

claim concurrent(line(A, A'), line(B, B'), line(C, C'))
