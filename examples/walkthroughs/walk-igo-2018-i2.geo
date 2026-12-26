@version 2
@writeup "## IGO 2018 Intermediate P2\n\nIn convex quadrilateral $ABCD$, the diagonals $AC$ and $BD$ meet at the point $P$. We know that $\\angle DAC = 90^\\circ$ and $2 \\angle ADB = \\angle ACB$. If we have $\\angle DBC + 2 \\angle ADC = 180^\\circ$ prove that $2AP = BP$.\n"
@title "IGO 2018 Intermediate P2 · Bisect one angle to find a midpoint"
@layer cut [visible=false]
@layer right [visible=false]
@layer chord [visible=false]
@layer angles [visible=false]
@layer equal [visible=false]
@view start [layers=main,-cut,-right,-chord,-angles,-equal] [ask="Set θ = ∠ADB. Where else in the diagram can we create an angle θ, and which line should it meet?"] [note="Since 2θ = ∠ACB = ∠PCB, bisect ∠PCB. Meet PB at M. Try to match triangle PMC with a triangle on the other side of the two crossing diagonals."]
@view cut [layers=main,cut,-right,-chord,-angles,-equal] [ask="Which angle in PMC equals ∠APD? Together with θ, what does this say about ∠PMC?"] [note="The vertical angles MPC and APD coincide. Also ∠PCM = ∠PDA = θ. Hence PMC and PAD are similar, with M matching A. Since AD ⟂ AC, the angle at M is 90°."]
@view mid [layers=main,cut,right,-chord,-angles,-equal] [ask="In triangle PCB, CM is both a bisector and an altitude. Which lengths must be equal?"] [note="The two right triangles on CM are congruent by their angles and the shared side. Thus PM = MB and PC = CB. The target 2AP = BP now asks for AP = PM."]
@view scale [layers=main,cut,right,chord,-angles,-equal] [ask="What would make the two similar triangles congruent? Let δ = ∠PDC and γ = ∠PCD."] [note="Their hypotenuses are PD and PC, so seek γ = δ. We have not used the condition involving ∠DBC. Expand the angles of triangle DBC in terms of θ,γ,δ."]
@view sum [layers=main,cut,-right,chord,angles,-equal] [ask="Compare ∠DBC + δ + γ + 2θ = 180° with ∠DBC + 2∠ADC = 180°. Which terms survive?"] [note="Since ∠ADC = θ+δ, cancellation gives γ = δ. Thus PC = PD, so the similarity has scale one."]
@view finish [layers=main,cut,right,-chord,-angles,equal] [ask="Trace the two separate reasons for the factor two. Which one depended on the final angle equation?"] [note="The right triangles now give AP = PM, using the final equation. The bisector and right angle had already given PM = MB. Combining yields BP = PM+MB = 2AP."]
# A right angle and two angle conditions on the diagonals

A = (-4, 0)
D = (-4, 5)
T = rotate(D, A, -90) [hidden]
C = on(ray(T, homothety(T, A, 2)), 1)
θ = 2 * angle(A, D, C) - 90
g = rotate(ray(D, A), D, θ) [hidden]
B = intersect(g, rotate(ray(C, A), C, 2 * θ))
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=teal]
s_2 = segment(B, D) [color=purple]
P = intersect(s_1, s_2)
r = mark_right(D, A, C)

M = intersect(bisector(P, C, B), line(P, B)) [color=orange, layers=cut]
cm = segment(C, M) [color=orange, layers=cut]

mx = mark_right(C, M, B) [color=orange, layers=right]

sPC = segment(P, C) [color=blue, width=2, layers=chord]
sPD = segment(P, D) [color=blue, width=2, layers=chord]

dc = mark_angle(P, D, C) [color=teal, layers=angles]
cd = mark_angle(P, C, D) [color=teal, layers=angles]

pm = mark_segment(P, M) [color=orange, layers=equal]
mb = mark_segment(M, B) [color=orange, layers=equal]
pa = mark_segment(P, A) [color=orange, layers=equal]

claim PM = MB
claim PC = PD
claim BP = 2·AP
