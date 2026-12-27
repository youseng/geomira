@version 2
@writeup "## IGO 2015 Elementary P2\n\nLet $ABC$ be a triangle with $\\angle A = 60^\\circ$. The points $M,N,K$ lie on $BC,AC,AB$ respectively such that $BK = KM = MN = NC$. If $AN = 2AK$, find the values of $\\angle B$ and $\\angle C$.\n"
@title "IGO 2015 Elementary P2 · Follow the equal lengths through M"
@layer ends [visible=false]
@layer bridge [visible=false]
@layer square [visible=false]
@view start [layers=main,-ends,-bridge,-square] [ask="Which two isosceles triangles have a base on BC? Try naming their base angles β and γ."] [note="Use the distinct points shown. Take β=∠ABC and γ=∠ACB. BK=KM gives ∠BMK=β, and MN=NC gives ∠NMC=γ. We can use the straight angle at M to find the angle left between them."]
@view middle [layers=main,ends,-bridge,-square] [ask="At M the outside angles total β+γ=120°. What does the remaining angle tell you about KMN?"] [note="∠KMN=60°. Since KM=MN, both remaining angles are also 60°. Joining K to N therefore completes an equilateral triangle."]
@view join [layers=main,-ends,bridge,-square] [ask="Now KMN is equilateral. In triangle AKN, how can a 60° angle and the ratio AN/AK=2 locate K?"] [note="Project N onto AB. The projection lies AK units from A because AN cos 60°=AN/2=AK. Thus the foot is exactly K. Equivalently, AKN is half an equilateral triangle."]
@view split [layers=main,-ends,bridge,square] [ask="KN is perpendicular to AB. Which part of the right angle BKN is already used by MKN?"] [note="∠MKN takes 60°, leaving ∠BKM=30°. Hence 2β=180°−30° and ∠B=75°. Now ∠C=120°−75°=45°."]
@view check [layers=main,ends,bridge,square] [ask="The angles are 75° and 45°. Can you check the answer at N without using the angle sum of ABC again?"] [note="∠ANK=30° and ∠KNM=60° leave ∠MNC=90°. Its equal legs give base angles of 45°. For existence, start with AK=1 and AN=2, build equilateral KMN opposite A, and take BK=NC=√3 on the extensions. The two isosceles triangles then give 75°+60°+45° at M, so B,M,C are collinear. If coincident names were allowed, AK=0 would give K=N=A and AB=AC=AM. That collapses the construction to an equilateral ABC with M=B or C."]
# Four equal segments in a triangle

A = (0, 6)
K = (-0.5, 4)
N = homothety(rotate(K, A, 60), A, 2)
B = intersect(ray(K, reflect(A, K)), circle(K, N), along(+))
C = intersect(ray(N, reflect(A, N)), circle(N, K), along(+))
abc = polygon(A, B, C)
M = intersect(segment(B, C), perp_bisector(K, N))
s_1 = segment(K, M) [color=teal]
s_2 = segment(M, N) [color=teal]
t_1 = mark_segment(B, K) [color=blue]
t_2 = mark_segment(K, M) [color=blue]
t_3 = mark_segment(M, N) [color=blue]
t_4 = mark_segment(N, C) [color=blue]
a = angle(B, A, C) [show, digits=0, label_dist=21]

p = mark_angle(B, M, K) [color=blue, layers=ends]
q = mark_angle(N, M, C) [color=purple, layers=ends]

kn = segment(K, N) [color=orange, layers=bridge]
t_5 = mark_segment(K, N) [color=blue, layers=bridge]

right = mark_right(B, K, N) [color=purple, layers=square]
w = mark_angle(B, K, M) [color=orange, layers=square]
