@version 2
@writeup "## ISL 2012 G2\n\nLet $ABCD$ be a cyclic quadrilateral whose diagonals $AC$ and $BD$ meet at $E$. The extensions of the sides $AD$ and $BC$ beyond $A$ and $B$ meet at $F$. Let $G$ be the point such that $ECGD$ is a parallelogram, and let $H$ be the image of $E$ under reflection in $AD$.\n\nProve that $D$, $H$, $F$, $G$ are concyclic.\n"
@title "ISL 2012 G2 · Trading a reflection for a similarity"
@layer target [visible=false]
@layer cross [visible=false]
@layer outer [visible=false]
@layer sides [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,-target,-cross,-outer,-sides,-finish] [ask="H reflects E across FD. To put H and G on the same circle through F,D, which angle at E should equal ∠FGD?"] [note="Reflection gives ∠FHD = ∠FED. Since B,E,D are collinear in that order, ∠FEB is supplementary to ∠FED. Moreover E and G are on the same side of FD because DG points along AC. Thus H and G are on opposite sides. Our task becomes ∠FGD = ∠FEB, suggesting a comparison of FDG and FBE."]
@view step_2 [layers=main,target,-cross,-outer,-sides,-finish] [ask="To compare FDG and FBE, first use DG ∥ AC. Why is ∠FDG = ∠FBE?"] [note="The ray DF points along DA and DG points along AC, so ∠FDG = 180° − ∠DAC. Also ∠FBE = 180° − ∠CBD. The angles DAC and CBD agree by cyclicity of ABCD. This gives the included angles, leaving a side ratio to find."]
@view step_3 [layers=main,-target,cross,-outer,-sides,-finish] [ask="We need DG/BE = FD/FB. Since DG = EC, which triangles meeting at E can replace EC/BE by a side ratio?"] [note="The triangles EAB and EDC are similar. The angles at E are vertical, and ∠EAB = ∠EDC since both see chord CB. Therefore EC/EB = DC/AB. We have reached a ratio that does not involve the intersection E."]
@view step_4 [layers=main,-target,-cross,outer,-sides,-finish] [ask="We know DG/BE = DC/AB. How do the two secants from F give FD/FB?"] [note="Power at F gives FA·FD = FB·FC, so FA/FC = FB/FD. With the common included angle at F, triangles FAB and FCD are similar. Thus FD/FB = CD/AB, the same ratio found at E."]
@view step_5 [layers=main,target,-cross,-outer,sides,-finish] [ask="The included angles match and DG/BE = FD/FB. Which angles now carry the conclusion back to H?"] [note="By side–angle–side similarity FDG corresponds to FBE. Therefore ∠FGD = ∠FEB = 180° − ∠FED. Reflection gives ∠FED = ∠FHD, so the opposite angles at G,H sum to 180°."]
@view step_6 [layers=main,target,-cross,-outer,-sides,finish] [ask="Why did we check that G and H lie on opposite sides of FD?"] [note="A chord subtends supplementary ordinary angles on its opposite sides. Since G and H are on opposite sides, the supplementary angles imply cyclic DHFG by the converse inscribed-angle theorem. Each device served a different purpose. Reflection transferred the angle at H, and translation replaced DG by EC."]
# A cyclic quadrilateral and a parallelogram

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 121)
B = on(w, 66)
C = on(w, -30)
D = on(w, -135)
q = polygon(A, B, C, D)
E = intersect(line(A, C), line(B, D))
F = intersect(line(A, D), line(B, C))
s_1 = segment(F, A) [color=gray]
s_2 = segment(F, B) [color=gray]
s_3 = segment(A, C) [color=gray]
s_4 = segment(B, D) [color=gray]
G = translate(C, E, D)
s_5 = segment(C, G) [color=blue]
s_6 = segment(D, G) [color=blue]
H = reflect(E, line(A, D))
s_7 = segment(E, H) [color=teal, dash=dashed]

c_FH = segment(F, H) [color=teal, layers=target]
c_HD = segment(H, D) [color=teal, layers=target]
c_FG = segment(F, G) [color=blue, layers=target]
c_FE = segment(F, E) [color=orange, layers=target]

c_EA = segment(E, A) [color=orange, layers=cross]
c_EB = segment(E, B) [color=orange, layers=cross]
c_AB = segment(A, B) [color=orange, layers=cross]
c_ED = segment(E, D) [color=purple, layers=cross]
c_EC = segment(E, C) [color=purple, layers=cross]
c_DC = segment(D, C) [color=purple, layers=cross]

a_FA = segment(F, A) [color=orange, layers=outer]
a_FB = segment(F, B) [color=orange, layers=outer]
a_AB = segment(A, B) [color=orange, layers=outer]
a_FC = segment(F, C) [color=purple, layers=outer]
a_FD = segment(F, D) [color=purple, layers=outer]
a_CD = segment(C, D) [color=purple, layers=outer]

m_FDG = mark_angle(F, D, G) [color=orange, layers=sides]
m_FBE = mark_angle(F, B, E) [color=orange, layers=sides]

finalCircle = circumcircle(F, H, D) [color=orange, layers=finish]
