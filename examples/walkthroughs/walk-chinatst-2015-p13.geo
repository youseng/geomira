@version 2
@writeup "## China TST 2015 P13\n\n$\\triangle{ABC}$ is isosceles with $AB = AC >BC$. Let $D$ be a point in its interior such that $DA = DB+DC$. Suppose that the perpendicular bisector of $AB$ meets the external angle bisector of $\\angle{ADB}$ at $P$, and let $Q$ be the intersection of the perpendicular bisector of $AC$ and the external angle bisector of $\\angle{ADC}$. Prove that $B,C,P,Q$ are concyclic.\n"
@title "China TST 2015 P13 · Turn a sum of distances into two equal products"
@layer bisectors [visible=true]
@layer circles [visible=false]
@layer images [visible=false]
@layer lengths [visible=false]
@layer base [visible=false]
@layer products [visible=false]
@layer inverseCue [visible=false]
@layer goal [visible=false]
@view look [layers=main,bisectors,-circles,-images,-lengths,-base,-products,-inverseCue,-goal] [ask="Where have you seen an angle bisector meet the perpendicular bisector of the opposite side? Which arc does the external bisector select?"] [note="On (ADB), the midpoint of the arc AB containing D lies on both specified lines. It differs from D since DA > DB. Thus P lies on (ADB) on the same arc AB as D. Similarly Q lies on (ADC) on the same arc AC as D."]
@view circles [layers=main,-bisectors,circles,-images,-lengths,-base,-products,-inverseCue,-goal] [ask="Both circles pass through A. Which inversion straightens them while keeping the other two vertices fixed?"] [note="Invert about A with radius s = AB = AC. The images P′ and Q′ lie on BD′ and CD′. Each arc from B up to A, excluding A, maps to a ray from B. Thus P′ and Q′ lie on rays BD′ and CD′ respectively."]
@view scale [layers=main,-bisectors,-circles,images,lengths,-base,-products,-inverseCue,-goal] [ask="What happens to PA = PB under this inversion? Use the two-point distance formula, keeping B fixed."] [note="BP′ = s²·BP/(AB·AP) = s. Similarly CQ′ = s. For D we have BD′ = s·BD/AD and CD′ = s·CD/AD. The same calculation turns an equidistance and the given sum into compatible lengths."]
@view sum [layers=main,-bisectors,-circles,images,-lengths,base,-products,-inverseCue,-goal] [ask="Translate AD = BD + CD. Can you now locate D′ on the two rays?"] [note="We obtain BD′+CD′ = s. Hence D′ is strictly between B and P′ and between C and Q′. It follows that D′P′ = CD′ and D′Q′ = BD′."]
@view products [layers=main,-bisectors,-circles,images,-lengths,-base,products,-inverseCue,-goal] [ask="Why are the two products equal? Which converse can be used here?"] [note="BD′·D′P′ = CD′·D′Q′. By the converse of intersecting chords B,C,P′,Q′ are concyclic. The lines are distinct because ray AD exits the triangle through BC before it leaves the circle of inversion. Its image D′ is beyond BC."]
@view exception [layers=main,-bisectors,-circles,images,-lengths,-base,products,inverseCue,-goal] [ask="One check remains. Could this circle pass through A and invert into the line BC?"] [note="If so P would lie on BC. Since PA = PB and AB = AC, projection onto BC gives BP = s²/BC measured toward C. This exceeds s, so P′ would lie strictly between A and P, on the A side of BC. But P′ lies beyond D′ from B, on the other side."]
@view finish [layers=main,bisectors,-circles,-images,-lengths,-base,-products,-inverseCue,goal] [ask="What does the image circle therefore become? Where did each strict inequality enter?"] [note="It becomes a genuine circle through B,C,P,Q. Positivity of BD and CD picked the two correct subsegments. The inequality AB > BC excluded a line on the way back."]
# Two external bisectors in an isosceles triangle
# Source: https://artofproblemsolving.com/community/c6h1069936p4648812
# Test 3, Day 1, Problem 1.

B = (-4, 0)
C = (4, 0)
D = (0.95, 1.1)
A = intersect(perp_bisector(B, C), circle(D, dist(D, B) + dist(D, C)), same_side(D, line(B, C)))
abc = polygon(A, B, C)
da = segment(D, A)
db = segment(D, B)
dc = segment(D, C)
p = perp(D, bisector(A, D, B)) [hidden]
q = perp(D, bisector(A, D, C)) [hidden]
P = intersect(p, perp_bisector(A, B)) [color=blue, label_angle=90]
Q = intersect(q, perp_bisector(A, C)) [color=teal]
dp = segment(D, P) [color=blue, width=2]
dq = segment(D, Q) [color=teal, width=2]
m = segment(P, midpoint(A, B)) [color=blue, dash=dashed, layers=bisectors]
n = segment(Q, midpoint(A, C)) [color=teal, dash=dashed, layers=bisectors]
a = mark_segment(A, B)
b = mark_segment(A, C)

c1 = circumcircle(A, D, B) [color=blue, layers=circles]
c2 = circumcircle(A, D, C) [color=teal, layers=circles]

inv = inversion(circle(A, B)) [layers=images]
D' = apply(inv, D) [color=orange, layers=images]
P' = apply(inv, P) [color=blue, layers=images]
Q' = apply(inv, Q) [color=teal, layers=images]
bp = segment(B, P') [color=blue, layers=images]
cq = segment(C, Q') [color=teal, layers=images]

bp1 = segment(B, P) [color=blue, layers=lengths]
ap = segment(A, P) [color=blue, layers=lengths]
aq = segment(A, Q) [color=teal, layers=lengths]
cq1 = segment(C, Q) [color=teal, layers=lengths]

bd = segment(B, D') [color=orange, width=2, layers=base]
cd = segment(C, D') [color=orange, width=2, layers=base]

img = circumcircle(B, C, P') [color=purple, layers=products]
dpc = segment(D', P') [color=teal, width=2, layers=products]
dqc = segment(D', Q') [color=blue, width=2, layers=products]

ad = line(A, D) [color=orange, dash=dashed, layers=inverseCue]
ap2 = line(A, P) [color=blue, dash=dashed, layers=inverseCue]

end = circumcircle(B, C, P) [color=purple, layers=goal]

claim BCPQ cyclic
claim collinear(B, D', P')
claim collinear(C, D', Q')
claim dist(B, P') = dist(A, C)
claim Q' on img
