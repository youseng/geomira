@version 2
@writeup "## USAMO 2023 P6\n\nLet $ABC$ be a triangle with incenter $I$ and excenters $I_a$, $I_b$, and $I_c$ opposite $A$, $B$, and $C$, respectively. Let $D$ be an arbitrary point on the circumcircle of $\\triangle{ABC}$ that does not lie on any of the lines $II_a$, $I_bI_c$, or $BC$. Suppose the circumcircles of $\\triangle{DII_a}$ and $\\triangle{DI_bI_c}$ intersect at two distinct points $D$ and $F$. If $E$ is the intersection of lines $DF$ and $BC$, prove that $\\angle{BAD} = \\angle{EAC}$.\n"
@title "USAMO 2023 P6 · Reflect a ray through two power equations"
@layer axes [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer chord [visible=false]
@layer reflect [visible=false]
@layer goal [visible=false]
@view start [layers=main,-axes,-first,-second,-chord,-reflect,-goal] [ask="Put A at the origin with AI as x-axis. Write a,b,c for BC,CA,AB and t,s for cosine and sine of half ∠A. Where are B,C?"] [note="Orient the second axis so B = c(t,−s) and C = b(t,s). Put U = (b+c)/(2t), V = (b−c)/(2s), k = bc. Substitution shows that (ABC) has equation X²+Y² = UX+VY, while BC has equation UX−VY = k. The sign change suggests reflecting AD in the first axis."]
@view centers [layers=main,axes,-first,-second,-chord,-reflect,-goal] [ask="Which intercepts do the four centers give on the coordinate axes? Use signed side-length weights."] [note="The incenter is (aA+bB+cC)/(a+b+c), with the corresponding negative weight at the opposite vertex for an excenter. These formulas follow from signed subtriangle areas, since the three signed heights to the sides have the same magnitude. Thus I,I_a have abscissas 2kt/(b+c±a). The ordinates of I_b,I_c are 2ks/(a−b+c), −2ks/(a+b−c). All other coordinates vanish."]
@view equations [layers=main,axes,first,-second,-chord,-reflect,-goal] [ask="Use (b+c)²−a² = 4kt² and a²−(b−c)² = 4ks². Find the sum and product on each axis."] [note="The first pair has sum 2U and product k. The second has sum 2V and product −k. Thus the powers at (X,Y) have the forms X²+Y²−2UX−pY+k and X²+Y²−qX−2VY−k for some p,q. The two identities for the denominators are just the cosine rule."]
@view sum [layers=main,axes,first,second,-chord,-reflect,-goal] [ask="Write D = (x,y). What does adding the two vanishing powers at D give, using D on (ABC)?"] [note="Since x²+y² = Ux+Vy, every term but the mixed coefficients cancels. We obtain qx+py = 0. The coefficients p and q cannot both vanish, because subtracting would then put D on BC."]
@view axis [layers=main,-axes,-first,second,chord,-reflect,-goal] [ask="At E = (X,Y), subtract the two powers and use UX−VY = k. What line through A must contain E?"] [note="The powers at E agree because DF is the radical axis. Subtracting leaves qX−pY = 0. Since qx+py = 0, this is exactly the line spanned by (x,−y). Thus E is a scalar multiple of the reflection of D."]
@view ray [layers=main,axes,-first,-second,chord,reflect,-goal] [ask="A reflected line alone need not give equality of ordinary angles. What is the sign of the scalar?"] [note="Write E = λ(x,−y). The BC equation yields λ(Ux+Vy) = k, so λ = bc/(x²+y²) > 0. Hence ray AE is the reflection of ray AD in AI."]
@view finish [layers=main,-axes,-first,-second,-chord,reflect,goal] [ask="Which other two rays does the same reflection exchange?"] [note="It exchanges AB with AC. The ordinary angle between AB and AD therefore equals the ordinary angle between AC and AE. The step fixing the sign is essential even when E lies beyond the segment BC."]
# Two circumcircles through the incenter and three excenters
# Source: https://artofproblemsolving.com/community/c5h3038303p27349354

A = (-2.25, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
I_a = excenter(A, B, C)
I_b = excenter(B, C, A)
I_c = excenter(C, A, B)
ia = segment(I, I_a) [color=gray, dash=dashed]
ib = segment(I_b, I_c) [color=gray, dash=dashed]
w = circumcircle(A, B, C) [color=gray]
D = on(w, -127)
u = circumcircle(D, I, I_a) [color=blue]
v = circumcircle(D, I_b, I_c) [color=teal]
F = intersect(u, v, other(D))
df = segment(D, F)
E = intersect(line(D, F), line(B, C))
ad = segment(A, D) [color=purple]
ae = segment(A, E) [color=purple]
a = mark_angle(B, A, D) [color=purple, layers=goal]
b = mark_angle(E, A, C) [color=purple, layers=goal]

h = line(A, I) [color=orange, layers=axes]
vert = line(I_b, I_c) [color=orange, dash=dashed, layers=axes]

ab = segment(A, B) [color=blue, layers=first]
ac = segment(A, C) [color=teal, layers=first]

da = segment(D, A) [color=purple, layers=second]
bc = line(B, C) [color=teal, layers=second]

axis = line(D, F) [color=orange, layers=chord]

D' = reflect(D, line(A, I)) [color=orange, label_angle=245, label_dist=7, layers=reflect]
rr = line(A, D') [color=orange, dash=dashed, layers=reflect]
dd = segment(D, D') [color=gray, dash=dashed, layers=reflect]
