@version 2
@writeup "## IGO 2017 Elementary P2\n\nFind the angles of triangle $ABC$.\n"
@title "IGO 2017 Elementary P2 · Read the seven equal segments"
@layer letters [visible=false]
@layer four [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer top [visible=false]
@view start [layers=main,-letters,-four,-first,-second,-top] [ask="Which four of the ticked segments make a closed shape? What information can that give beyond the equal lengths?"] [note="Name the two cuts on BC from left to right D and E, the cut on AB by F, and the cut on AC by G. The four equal sides of FDEG make it a rhombus. Its parallel sides will transfer the two base angles."]
@view name [layers=main,letters,four,-first,-second,-top] [ask="With FDEG a rhombus, FG is parallel to BC. Write β=∠B. What are ∠AFG and ∠FAG?"] [note="Parallel lines give ∠AFG=β. Since FG=GA, the base angles of triangle AFG agree, giving ∠FAG=β too. Thus ∠A=∠B."]
@view left [layers=main,letters,-four,first,-second,-top] [ask="BF=FD gives a second isosceles triangle. How can FD ∥ GE move the angle at D to the cut E?"] [note="∠BDF=∠FBD=β. The rays DB and ED point the same way, as do DF and EG. Hence ∠DEG=β."]
@view right [layers=main,letters,-four,-first,second,-top] [ask="Now ∠DEG is an exterior angle of triangle EGC. If ∠C=γ, what does GE=EC tell us about β?"] [note="Triangle EGC has equal base angles at G and C, each γ. The exterior angle ∠DEG is their sum, so β=2γ."]
@view combine [layers=main,letters,-four,-first,second,top] [ask="The three angles of ABC are β, β and γ, with β=2γ. Which values follow, and what is ∠GEC?"] [note="The sum is 5γ=180°, so ∠A=∠B=72° and ∠C=36°. At E, the supplement of 72° is 108°, which also follows from the two 36° base angles in triangle EGC."]
# Seven equal segments in a triangle

B = (-4, 0)
C = (4, 0)
r = (sqrt(5) - 1) / 2
D = homothety(C, B, r / (2 + r)) [layers=letters]
E = midpoint(D, C) [layers=letters]
F = intersect(circle(B, dist(D, E)), circle(D, E), orient(+)) [layers=letters]
G = translate(F, D, E) [layers=letters]
A = intersect(line(B, F), line(C, G))
abc = polygon(A, B, C)
s_1 = segment(F, D)
s_2 = segment(F, G)
s_3 = segment(G, E)
t_1 = mark_segment(B, F)
t_2 = mark_segment(F, D)
t_3 = mark_segment(F, G)
t_4 = mark_segment(A, G)
t_5 = mark_segment(G, E)
t_6 = mark_segment(D, E)
t_7 = mark_segment(E, C)

core = polygon(F, D, E, G) [color=teal, width=2, layers=four]

l1 = segment(B, F) [color=orange, width=3, layers=first]
l2 = segment(F, D) [color=orange, width=3, layers=first]
p1 = mark_angle(B, D, F) [color=blue, layers=first]
p2 = mark_angle(D, E, G) [color=blue, layers=first]

r1 = segment(E, G) [color=purple, width=3, layers=second]
r2 = segment(E, C) [color=purple, width=3, layers=second]
q1 = mark_angle(E, G, C) [color=purple, layers=second]
q2 = mark_angle(G, C, E) [color=purple, layers=second]

h1 = mark_angle(F, A, G) [color=blue, layers=top]
h2 = mark_angle(A, B, C) [color=blue, layers=top]
