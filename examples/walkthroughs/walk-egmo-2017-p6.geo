@version 2
@writeup "## EGMO 2017 P6\n\nLet $ABC$ be an acute-angled triangle in which no two sides have the same length. The reflections of the centroid $G$ and the circumcentre $O$ of $ABC$ in its sides $BC, CA, AB$ are denoted by $G_{1}, G_{2}, G_{3}$, and $O_{1}, O_{2}, O_{3}$, respectively. Show that the circumcircles of the triangles $G_{1}G_{2}C, G_{1}G_{3}B, G_{2}G_{3}A, O_{1}O_{2}C, O_{1}O_{3}B, O_{2}O_{3}A$ and $ABC$ have a common point.\n\nThe centroid of a triangle is the intersection point of the three medians. A median is a line connecting a vertex of the triangle to the midpoint of the opposite side.\n"
@title "EGMO 2017 P6 · Moving a circle centre along a line"
@layer baseRing [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer allO [visible=false]
@layer pairH [visible=false]
@layer mix [visible=false]
@layer centres [visible=false]
@layer rest [visible=false]
@view step_1 [layers=main,-baseRing,-first,-second,-allO,-pairH,-mix,-centres,-rest] [ask="Start with O and its reflections. Why are CO₁ and CO₂ parallel to OB and OA respectively, and O₁O₂ parallel to BA?"] [note="Use O as vector origin. The midpoint of OO₁ is the midpoint of BC, hence O₁ = B + C. Similarly O₂ = C + A and O₃ = A + B. Subtraction gives the three parallels. These turn angles in the new circles into angles at familiar points."]
@view step_2 [layers=main,baseRing,first,-second,-allO,-pairH,-mix,-centres,-rest] [ask="Call the original circle Γ. Why does the circle CO₁O₂ meet Γ at a second point X distinct from C?"] [note="CO₁ = CO₂ = the circumradius. Thus the centre of the new circle lies on the perpendicular through C to O₁O₂, hence to AB. If it lay on OC then AC = BC, excluded. The circles are therefore distinct and cross at C. The reflected triples are noncollinear since the angle between the reflected rays is twice an acute vertex angle."]
@view step_3 [layers=main,baseRing,first,second,-allO,-pairH,-mix,-centres,-rest] [ask="Modulo 180°, ∠CXO₂ = ∠CO₁O₂. Which angle must we add to get ∠CXA = ∠CBA?"] [note="Add ∠O₂O₃A. Indeed the sum of the turns (OB,BA) and (CB,OB) is (CB,BA), by the parallels. Hence ∠O₂XA = ∠O₂O₃A, placing X on AO₂O₃. If X = A or O₂ this incidence holds directly. Similarly, exchanging A and B gives X on BO₁O₃."]
@view step_4 [layers=main,baseRing,-first,-second,allO,-pairH,-mix,-centres,-rest] [ask="O and G are on the Euler line. Which third point H has reflections on Γ itself, and how does G divide OH?"] [note="The orthocentre H has vector A + B + C from O, since B + C is perpendicular to BC and likewise cyclically. Thus G = (2O + H)/3 in affine notation. Reflecting H across BC puts H₁ on Γ, because ∠BH₁C = ∠BHC = 180° − A on the opposite side from A. The other reflections work the same way."]
@view step_5 [layers=main,baseRing,-first,-second,-allO,pairH,-mix,-centres,-rest] [ask="For T equal to O,H or G, reflect T in BC and CA. Why is CT₁T₂ always the same shape with the same orientation?"] [note="The two reflections preserve the distance from C. Their composition takes ray CT₁ to CT₂ by the same rotation through twice the angle between the sidelines. Thus the triangles are directly similar about C. Let S be the rotation and scaling about C that carries O₁,O₂ to H₁,H₂. It sends the circle CO₁O₂ to Γ."]
@view step_6 [layers=main,baseRing,-first,-second,-allO,pairH,mix,-centres,-rest] [ask="Since G₁ = (2O₁ + H₁)/3 and likewise for G₂, which map takes CO₁O₂ to CG₁G₂?"] [note="Reflection preserves affine averages. The map F(Z) = (2Z + S(Z))/3 fixes C and sends O₁,O₂ to G₁,G₂. It is a direct similarity. In complex coordinates about C, if S multiplies by s then F multiplies by (2 + s)/3, nonzero since G₁ differs from C. Similarities carry centres to centres."]
@view step_7 [layers=main,baseRing,-first,-second,-allO,-pairH,mix,centres,-rest] [ask="Let J,K be the centres of CO₁O₂ and CG₁G₂. Why does K = (2J + O)/3 put X on CG₁G₂?"] [note="S takes J to O. Hence F takes J to K = (2J + O)/3. Both J and O are equidistant from C and X, so the whole line JO, including K, lies on the perpendicular bisector of CX. Thus KC = KX."]
@view step_8 [layers=main,baseRing,-first,-second,allO,-pairH,mix,-centres,rest] [ask="What remains after we have reached CG₁G₂? Which part of the argument transfers unchanged to A and B?"] [note="Apply the same reflection and averaging argument at A and B, starting with the two other circles through X already found for O. Each resulting circle for G contains X. If X is a vertex, the circles for that vertex already contain it. Counting Γ gives seven circles through the same point."]
# Seven circles from two triples of reflections

A = (-0.8, 11.3)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
J = midpoint(B, C) [hidden]
G = centroid(A, B, C) [color=blue, label_angle=335, label_dist=6]
O = circumcenter(A, B, C) [color=teal, label_angle=160, label_dist=8]
ω = circumcircle(A, B, C) [color=purple]
G_1 = reflect(G, line(B, C)) [color=blue, label_angle=25, label_dist=8]
G_2 = reflect(G, line(C, A)) [color=blue, label_angle=245, label_dist=7]
G_3 = reflect(G, line(A, B)) [color=blue, label_angle=200, label_dist=24]
O_1 = reflect(O, line(B, C)) [color=teal]
O_2 = reflect(O, line(C, A)) [color=teal, label_angle=155, label_dist=10]
O_3 = reflect(O, line(A, B)) [color=teal, label_angle=155, label_dist=11]
g_1 = circumcircle(G_1, G_2, C) [color=blue, layers=mix]
g_2 = circumcircle(G_2, G_3, A) [color=blue, layers=rest]
g_3 = circumcircle(G_3, G_1, B) [color=blue, layers=rest]
o_1 = circumcircle(O_1, O_2, C) [color=teal, layers=baseRing]
o_2 = circumcircle(O_2, O_3, A) [color=teal, layers=allO]
o_3 = circumcircle(O_3, O_1, B) [color=teal, layers=allO]
X = intersect(ω, o_1, other(C)) [color=orange, layers=second,allO,pairH,mix]

orig_CO_1 = segment(C, O_1) [color=orange, layers=first]
orig_CO_2 = segment(C, O_2) [color=orange, layers=first]
orig_O_1O_2 = segment(O_1, O_2) [color=orange, layers=first]
orig_OB = segment(O, B) [color=orange, layers=first]
orig_OA = segment(O, A) [color=orange, layers=first]

sec_CX = segment(C, X) [color=purple, layers=second]
sec_XO_2 = segment(X, O_2) [color=purple, layers=second]
sec_XA = segment(X, A) [color=purple, layers=second]
sec_AO_3 = segment(A, O_3) [color=purple, layers=second]
sec_O_2O_3 = segment(O_2, O_3) [color=purple, layers=second]

H = orthocenter(A, B, C) [color=orange, label_angle=160, label_dist=8, layers=pairH]
H_1 = reflect(H, line(B, C)) [color=orange, label_angle=205, label_dist=6, layers=pairH]
H_2 = reflect(H, line(C, A)) [color=orange, label_angle=0, label_dist=8, layers=pairH]
h_OH = segment(O, H) [color=orange, layers=pairH]
h_CH_1 = segment(C, H_1) [color=orange, layers=pairH]
h_CH_2 = segment(C, H_2) [color=orange, layers=pairH]

blend_O_1G_1 = segment(O_1, G_1) [color=blue, layers=mix]
blend_O_2G_2 = segment(O_2, G_2) [color=blue, layers=mix]

J_c = center(o_1) [label="J", color=teal, label_angle=160, label_dist=6, layers=centres]
K = center(g_1) [color=blue, label_angle=300, label_dist=8, layers=centres]
eye_OJ_c = segment(O, J_c) [color=orange, layers=centres]
eye_CX = segment(C, X) [color=orange, layers=centres]
eye_KC = segment(K, C) [color=orange, layers=centres]
eye_KX = segment(K, X) [color=orange, layers=centres]
