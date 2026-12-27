@version 2
@writeup "## USA TST 2024 P2\n\nLet $ABC$ be a triangle with incenter $I$. Let segment $AI$ intersect the incircle of triangle $ABC$ at point $D$. Suppose that line $BD$ is perpendicular to line $AC$. Let $P$ be a point such that $\\angle BPA = \\angle PAI = 90^\\circ$. Point $Q$ lies on segment $BD$ such that the circumcircle of triangle $ABQ$ is tangent to line $BI$. Point $X$ lies on line $PQ$ such that $\\angle IAX = \\angle XAC$. Prove that $\\angle AXP = 45^\\circ$.\n"
@title "USA TST 2024 P2 · An equal chord from a projected radius"
@layer rightPair [visible=false]
@layer feet [visible=false]
@layer chord [visible=false]
@layer halves [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-rightPair,-feet,-chord,-halves,-goal] [ask="Write α = ∠BAI = ∠IAC. Since AP ⟂ AI and BP ⟂ AP, what is BP/AB?"] [note="BP ∥ AI, so ∠ABP = α. The right triangle BPA therefore gives BP/AB = cos α. The same cosine may appear on the tangent circle because D lies on a radius of the incircle. Try to show BQ/AB = cos α as well."]
@view step_2 [layers=main,rightPair,-feet,-chord,-halves,-goal] [ask="In the circle through A,B,Q, compare the two chords BQ and BA using the common tangent line BI."] [note="A chord through B has length twice the circle radius times the sine of its angle with the tangent at B. This follows from the tangent–chord theorem and the extended sine rule. Thus BQ/BA = sin ∠IBQ / sin ∠IBA. We can realise both sines as distances from I divided by BI."]
@view step_3 [layers=main,rightPair,feet,-chord,-halves,-goal] [ask="Let F,H be the feet from I to AB and BD. Then BQ/BA = IH/IF. What are IF and ID?"] [note="IF is the inradius r. D belongs to the incircle too, so ID = r. Since BD ⟂ AC, IH is parallel to AC. Thus the projection length of ID onto the perpendicular to BD is r cos α. In particular IH/IF = cos α."]
@view step_4 [layers=main,-rightPair,feet,chord,-halves,-goal] [ask="We have BQ = BP. How large is the angle between BQ and BP?"] [note="Ray BQ points along BD toward D. The point D lies between A and I, and B and P lie on a parallel to AI on the other side from C. The angle QBP is 90° − α since BD ⟂ AC and BP ∥ AI. Thus the isosceles triangle BPQ has base angles 45° + α/2."]
@view step_5 [layers=main,-rightPair,-feet,chord,halves,-goal] [ask="At P the angle APB is right. What is ∠APQ, and how large is ∠PAX?"] [note="B and D are on the I side of AP, and D is on the A side of BP. Thus PQ lies inside angle APB. Thus ∠APQ = 90° − ∠BPQ = 45° − α/2. The forward bisector of IAC makes angle 90° + α/2 with AP. These two rays from P and A meet because their angles sum to 135°, so the meeting is X."]
@view step_6 [layers=main,-rightPair,-feet,-chord,halves,goal] [ask="The angles at P and A are 45° − α/2 and 90° + α/2. Why is the third angle independent of α?"] [note="Their sum is 135°, so ∠AXP = 45°. The two occurrences of α/2 came from different bisectors, one created by the equal lengths BP and BQ and one given at A."]
# An incircle point and a circle tangent to an angle bisector
# The angle control shows part of the open interval from arcsin((√5 − 1)/2) to 45°. Choose Full angle range to explore near either end.
# Source: https://web.evanchen.cc/exams/IMO-2024-TST.pdf

A = (0, 0)
I = (0, 4)
α = param(38.25, 43, 40.9)
w = circle(I, dist(A, I)*sin(α)) [color=teal]
D = intersect(segment(A, I), w, near(A)) [label_angle=340, label_dist=6]
c = rotate(ray(A, I), A, -α) [hidden]
B = intersect(rotate(ray(A, I), A, α), perp(D, c))
C = intersect(c, reflect(line(A, B), line(B, I)))
abc = polygon(A, B, C)
ai = segment(A, I) [color=teal]
bd = segment(B, D)
P = intersect(perp(A, line(A, I)), diameter_circle(B, A), other(A))
pa = segment(P, A) [color=gray]
pb = segment(P, B) [color=gray]
bi = line(B, I) [color=gray, dash=dashed]
J = intersect(perp(B, bi), perp_bisector(A, B)) [hidden]
u = circle(J, B) [color=blue]
Q = intersect(u, segment(B, D), other(B)) [label_angle=225, label_dist=11]
X = intersect(line(P, Q), bisector(I, A, C)) [label_angle=20, label_dist=6]
px = segment(P, X) [color=purple]
ax = segment(A, X) [color=purple]

first_BP = segment(B, P) [color=orange, layers=rightPair]
first_AB = segment(A, B) [color=orange, layers=rightPair]
first_AI = segment(A, I) [color=orange, layers=rightPair]
r_BPA = mark_right(B, P, A) [color=teal, layers=rightPair]
r_PAI = mark_right(P, A, I) [color=teal, layers=rightPair]

F = foot(I, A, B) [color=teal, label_angle=165, label_dist=7, layers=feet]
H = foot(I, B, D) [color=orange, label_angle=110, label_dist=11, layers=feet]
rad_IF = segment(I, F) [color=orange, layers=feet]
rad_IH = segment(I, H) [color=orange, layers=feet]
rad_ID = segment(I, D) [color=orange, layers=feet]
r_IFB = mark_right(I, F, B) [color=teal, layers=feet]
r_IHB = mark_right(I, H, B) [color=teal, layers=feet]

iso_BP = segment(B, P) [color=purple, layers=chord]
iso_BQ = segment(B, Q) [color=purple, layers=chord]
iso_PQ = segment(P, Q) [color=purple, layers=chord]

sum_APQ = mark_angle(A, P, Q) [color=orange, layers=halves]
sum_PAX = mark_angle(P, A, X) [color=orange, layers=halves]

final_PA = segment(P, A) [color=purple, layers=goal]
final_AX = segment(A, X) [color=purple, layers=goal]
final_XP = segment(X, P) [color=purple, layers=goal]
angle_AXP = mark_angle(A, X, P) [color=teal, layers=goal]
