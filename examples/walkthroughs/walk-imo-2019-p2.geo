@version 2
@writeup "## IMO 2019 P2\n\nIn triangle $ABC$, point $A_1$ lies on side $BC$ and point $B_1$ lies on side $AC$. Let $P$ and $Q$ be points on segments $AA_1$ and $BB_1$, respectively, such that $PQ$ is parallel to $AB$. Let $P_1$ be a point on line $PB_1$, such that $B_1$ lies strictly between $P$ and $P_1$, and $\\angle PP_1C = \\angle BAC$. Similarly, let $Q_1$ be a point on line $QA_1$, such that $A_1$ lies strictly between $Q$ and $Q_1$, and $\\angle CQ_1Q = \\angle CBA$.\n\nProve that points $P$, $Q$, $P_1$, and $Q_1$ are concyclic.\n"
@title "IMO 2019 P2 · Building a larger cyclic set"
@layer ends [visible=false]
@layer big [visible=false]
@layer shared [visible=false]
@layer right [visible=false]
@layer left [visible=false]
@view extend [layers=main,-ends,-big,-shared,-right,-left] [ask="PQ ∥ AB lets angles at P and Q travel to A and B. Where can we extend both cevians to pass angles between them?"] [note="Extend AA₁ and BB₁ to their second intersections A₂ and B₂ with the circumcircle of ABC. These two points lie on lines through P and Q, so we can compare angles on the new circle with angles involving PQ."]
@view bridge [layers=main,ends,big,-shared,-right,-left] [ask="AA₁ and BB₁ meet the circle again at A₂ and B₂. In ∠BAA₂ = ∠BB₂A₂ modulo 180°, how can we bring in P and Q?"] [note="Using PQ ∥ AB and the two cevians, ∠QPA₂ = ∠BAA₂ = ∠BB₂A₂ = ∠QB₂A₂. These are equal angles on chord QA₂, so P, Q, A₂, B₂ lie on a circle ω."]
@view small [layers=main,ends,big,shared,-right,-left] [ask="Now ω contains P, Q, A₂, B₂. To bring in Q₁, where else can we see its given angle ∠CQ₁Q = ∠CBA?"] [note="On the large circle ∠CBA = ∠CA₂A, so ∠CQ₁A₁ = ∠CA₂A₁. The turns from Q₁C to Q₁A₁ and from BC to BA have the same sign, since Q₁ lies beyond A₁ across BC and A₁ is between B and C. Thus C, A₁, Q₁, A₂ are cyclic. If Q₁ already equals A₂, it is already on ω."]
@view turn [layers=main,ends,big,-shared,right,-left] [ask="C, A₁, Q₁, A₂ lie on a circle. Move ∠QQ₁A₂ to C. How does it compare with ∠QPA₂?"] [note="Since Q, A₁, Q₁ lie on a line, ∠QQ₁A₂ = ∠A₁CA₂ on the small circle. On the large one this is ∠BCA₂ = ∠BAA₂. Finally PQ ∥ AB gives ∠QPA₂, as wanted."]
@view chord [layers=main,ends,-big,shared,right,-left] [ask="∠QQ₁A₂ = ∠QPA₂ puts Q₁ on ω by chord QA₂. What is the matching small circle on the other side?"] [note="Use ∠PP₁C = ∠BAC = ∠BB₂C, where the ray PP₁ exits through B₁. Thus ∠B₁P₁C = ∠B₁B₂C, putting C, B₁, P₁, B₂ on a circle. If P₁ = B₂, it already lies on ω."]
@view repeat [layers=main,ends,big,-shared,-right,left] [ask="C, B₁, P₁, B₂ are cyclic. Which angle on chord PB₂ puts P₁ on the same circle as P, Q and B₂?"] [note="Use both circles again. We obtain ∠PP₁B₂ = ∠B₁CB₂ = ∠ACB₂ = ∠ABB₂ = ∠PQB₂. Hence P₁ lies on ω as well."]
@view check [layers=main,ends,-big,shared,-right,-left] [ask="All six points lie on ω. Why did we gain something by adding A₂ and B₂ before testing P₁ and Q₁?"] [note="The parallel lines gave us one common circle independent of either new angle condition. Each condition can then place its own point on that circle, without assuming where PP₁ and QQ₁ meet."]
# Four points on one circle

A = (-3, 0)
B = (7/2, 0)
C = (-1/2, 4)
abc = polygon(A, B, C)
A_1 = on(segment(B, C), 11/20)
B_1 = on(segment(A, C), 3/5)
a = segment(A, A_1) [color=gray]
b = segment(B, B_1) [color=gray]
P = on(a, 5/8)
Q = intersect(parallel(P, line(A, B)), b)
pq = segment(P, Q) [color=teal]

u = ray(B_1, reflect(P, B_1)) [hidden]
v = ray(A_1, reflect(Q, A_1)) [hidden]
P_1 on ray u such that angle(P, P_1, C) = angle BAC, closest to B_1
Q_1 on ray v such that angle(C, Q_1, Q) = angle CBA, closest to A_1
pp = segment(P, P_1) [color=blue]
qq = segment(Q, Q_1) [color=blue]
cp = segment(C, P_1) [color=gray]
cq = segment(C, Q_1) [color=gray]

A_2 = intersect(line(A, A_1), circumcircle(A, B, C), other(A)) [layers=ends]
B_2 = intersect(line(B, B_1), circumcircle(A, B, C), other(B)) [layers=ends]
aa = segment(A_1, A_2) [color=gray, layers=ends]
bb = segment(B_1, B_2) [color=gray, layers=ends]

Γ = circumcircle(A, B, C) [color=orange, layers=big]

ω = circumcircle(P, Q, A_2) [color=purple, layers=shared]
ab = segment(A_2, B_2) [color=teal, layers=shared]

r = circumcircle(C, A_1, A_2) [color=blue, layers=right]
ca = segment(C, A_2) [color=orange, layers=right]
qa = segment(Q_1, A_2) [color=teal, layers=right]

l = circumcircle(C, B_1, B_2) [color=blue, layers=left]
cb = segment(C, B_2) [color=orange, layers=left]
pb = segment(P_1, B_2) [color=teal, layers=left]
