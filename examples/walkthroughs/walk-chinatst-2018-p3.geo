@version 2
@writeup "## China TST 2018 P3\n\nIn $\\triangle ABC$, circle $\\omega$ is tangent to sides $AB,AC$ at $D,E$, respectively, where $D\\ne B$, $E\\ne C$, and $BD+CE<BC$. Points $F,G$ lie on side $BC$ and satisfy $BF=BD$, $CG=CE$. Segments $DG,EF$ intersect at $K$. Point $L$ lies on the minor arc $\\widehat{DE}$ of $\\omega$, and the tangent to $\\omega$ at $L$ is parallel to $BC$. Prove that the incenter of $\\triangle ABC$ lies on line $KL$.\n"
@title "China TST 2018 P3 · The four equal radii hidden in two folds"
@layer fold [visible=false]
@layer base [visible=false]
@layer ring [visible=false]
@layer chords [visible=false]
@layer centre [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-fold,-base,-ring,-chords,-centre,-goal] [ask="The incenter I is on the angle bisectors at B and C. Which points do these two reflections exchange?"] [note="Reflection about BI exchanges D,F since BD = BF. Likewise reflection about CI exchanges E,G. Thus ID = IF and IE = IG. To combine the two pairs we need a relation between F and G."]
@view step_2 [layers=main,fold,-base,-ring,-chords,-centre,-goal] [ask="Let T be the incircle contact on BC. If the tangent length from A is t and AD = AE = t+b, how far are F,G from T?"] [note="Equal tangents give BT = AB−t and CT = AC−t. Therefore BF = BT−b and CG = CT−b. We have b > 0 by BD+CE < BC. Thus F and G straddle T at distance b and IF = IG. All four points D,E,F,G lie on one circle centred at I."]
@view step_3 [layers=main,-fold,base,ring,-chords,-centre,-goal] [ask="Use complex coordinates with I = 0 and BC horizontal below I. Write r = IT, h = AI, u = (I−A)/h. What are F,G,D,E?"] [note="Take C to the right. Then f = −b−ir and g = b−ir. Since DE is perpendicular to AI, write d = (x−ia)u and e = (x+ia)u with x real and a = DE/2. The half-angle at A has sine r/h, hence a = (t+b)r/h."]
@view step_4 [layers=main,-fold,-base,ring,chords,-centre,-goal] [ask="For endpoints y,z of a chord on this circle, its equation is k+yz k*/R² = y+z. What do DG and EF say together?"] [note="Here * denotes conjugation and R = IF. Both endpoints satisfy the equation since yy* = zz* = R². Subtract the two equations at K to obtain (dg−ef)k*/R² = d+g−e−f. The coefficient is nonzero because DG and EF are distinct intersecting chords."]
@view step_5 [layers=main,-fold,base,-ring,chords,-centre,-goal] [ask="The right side is 2(b−iau) and dg−ef = 2u(xb−ar). Which vector must have the direction of IK?"] [note="Divide by u and conjugate. Since u is a unit number, k is a real multiple of bu+ia. The two terms point along AI and the upward normal to BC. Look for L by taking those two steps."]
@view step_6 [layers=main,-fold,-base,-ring,-chords,centre,-goal] [ask="Let O be the centre of ω. What does the homothety at A taking the incircle to ω give for IO and OL?"] [note="Its factor is (t+b)/t. Therefore O = (bh/t)u. The upward radius ends at L on the minor arc since the outward normals to AB and AC straddle the upward direction. Thus L = (bh/t)u+i(t+b)r/t = (h/t)(bu+ia). This is exactly the direction found from the intersecting chords."]
@view step_7 [layers=main,-fold,-base,ring,-chords,-centre,goal] [ask="Why was BD+CE < BC useful? What goes wrong at equality?"] [note="It separated F and G and gave b > 0. At equality D and E are incircle contacts and F = G = T, so K = T. Then L is the upper endpoint of the same vertical diameter through T and I. The result survives, while the four-point calculation loses distinct endpoints."]
# A tangent parallel to the base of a triangle
# Source: https://www.zyymat.com/wp-content/uploads/2018/05/2018-China-IMO-team-selection-test-part-one.pdf#page=4
# Test 1, Day 1, Problem 3. English translation from Chinese.

A = (-2.5, 4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(A, B), 3/5) [color=blue]
E = divide(A, C, dist(A, D)/dist(A, C)) [color=blue]
O = intersect(bisector(B, A, C), perp(D, line(A, B))) [color=teal, label_angle=0, label_dist=8, layers=centre]
ω = circle(O, D) [color=blue, label="ω"]
F = divide(B, C, dist(B, D)/dist(B, C))
G = divide(C, B, dist(C, E)/dist(B, C))
dg = segment(D, G)
ef = segment(E, F)
K = intersect(dg, ef) [color=purple, label_angle=180, label_dist=8]
L = intersect(ω, perp(O, line(B, C)), near(A)) [color=purple]
g = tangent(L, ω) [color=teal, dash=dashed]
I = incenter(A, B, C) [color=purple]
kl = segment(K, L) [color=purple, width=2, layers=goal]

fold_BI = segment(B, I) [color=orange, layers=fold]
fold_CI = segment(C, I) [color=orange, layers=fold]
fold_FD = segment(F, D) [color=orange, layers=fold]
fold_EG = segment(E, G) [color=orange, layers=fold]

T = foot(I, B, C) [color=teal, label_angle=270, label_dist=11, layers=base]
base_FT = segment(F, T) [color=teal, layers=base]
base_TG = segment(T, G) [color=teal, layers=base]
base_IT = segment(I, T) [color=teal, layers=base]
r_ITG = mark_right(I, T, G) [color=teal, layers=base]

v = circle(I, F) [color=orange, dash=dashed, layers=ring]
ring_DE = segment(D, E) [color=orange, layers=ring]
ring_AI = segment(A, I) [color=orange, layers=ring]

ch_DG = segment(D, G) [color=purple, layers=chords]
ch_EF = segment(E, F) [color=purple, layers=chords]

ct_AO = segment(A, O) [color=teal, layers=centre]
ct_OL = segment(O, L) [color=teal, layers=centre]
ct_IL = segment(I, L) [color=teal, layers=centre]
