@version 2
@writeup "## IGO 2020 Intermediate P1\n\nA trapezoid $ABCD$ is given where $AB$ and $CD$ are parallel. Let $M$ be the midpoint of the segment $AB$. Point $N$ is located on the segment $CD$ such that $\\angle ADN = \\frac{1}{2} \\angle MNC$ and $\\angle BCN = \\frac{1}{2} \\angle MND$. Prove that $N$ is the midpoint of the segment $CD$.\n"
@title "IGO 2020 Intermediate P1 · Complete the trapezoid to a right triangle"
@layer vertex [visible=false]
@layer circle [visible=false]
@layer link [visible=false]
@layer cut [visible=false]
@view start [layers=main,-vertex,-circle,-link,-cut] [ask="The two angles at N add to 180°. What does this say about the sum of the base angles at D and C?"] [note="Call the base angles α at D and β at C. Their doubles add to 180°, so α+β = 90°. Think of the two legs as lines waiting to meet."]
@view vertex [layers=main,vertex,-circle,-link,-cut] [ask="Extend DA and CB to their intersection P. Why is P a right angle, and where is the centre of circle PAB?"] [note="Both base angles are acute. The legs meet above AB at P, with ∠DPC = 90°. In right triangle PAB the midpoint M of the hypotenuse is equidistant from P,A,B."]
@view circle [layers=main,vertex,circle,-link,-cut] [ask="Which angle at M is twice ∠PBA? How can we replace ∠PBA by a given angle?"] [note="The arc PA gives ∠PMA = 2∠PBA. Parallel bases give ∠PBA = ∠PCD = β. Thus ∠PMA = 2β, the given value of ∠MND."]
@view align [layers=main,vertex,-circle,link,-cut] [ask="MA and ND point the same way. Does ∠PMA = ∠MND put P and N on a single line with M?"] [note="The two measuring rays MP and NM both point towards the half-plane above the bases. Equal angles with the parallel leftward rays force them to have the same direction. Hence P,M,N are collinear."]
@view finish [layers=main,vertex,-circle,link,cut] [ask="What maps the smaller base AB to the larger base DC while preserving midpoints?"] [note="The dilation about P taking A to D takes B to C and M to N. Since MA = MB we have ND = NC. The angle conditions served only to locate the centre and its median."]
# Two half-angle conditions in a trapezoid

D = (-5, 0)
C = (5, 0)
A = (-3, 3)
B = intersect(parallel(A, line(D, C)), perp(C, line(A, D)))
quad = polygon(A, B, C, D)
M = midpoint(A, B)
l = parallel(M, reflect(line(D, C), line(D, A))) [hidden]
N = intersect(l, segment(D, C))
mn = segment(M, N) [color=teal]
a = mark_angle(A, D, N) [color=blue]
b = mark_angle(B, C, N, 2) [color=purple]
m = mark_segment(A, M)
n = mark_segment(M, B)

P = intersect(line(D, A), line(C, B)) [color=orange, layers=vertex]
pa = segment(P, A) [color=gray, layers=vertex]
pb = segment(P, B) [color=gray, layers=vertex]

w = circle(M, A) [color=orange, layers=circle]
pm = segment(P, M) [color=orange, layers=circle]

pn = segment(P, N) [color=teal, width=2, layers=link]

nd = mark_segment(N, D, 2) [color=purple, layers=cut]
nc = mark_segment(N, C, 2) [color=purple, layers=cut]

claim PA ⟂ PB
claim collinear(P, M, N)
claim DN = NC
