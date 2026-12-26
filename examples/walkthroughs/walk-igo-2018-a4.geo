@version 2
@writeup "## IGO 2018 Advanced P4\n\nQuadrilateral $ABCD$ is circumscribed around a circle. Diagonals $AC,BD$ are not perpendicular to each other. The angle bisectors of angles between these diagonals, intersect the segments $AB,BC,CD$ and $DA$ at points $K,L,M$ and $N$. Given that $KLMN$ is cyclic, prove that so is $ABCD$.\n"
@title "IGO 2018 Advanced P4 · Compare a chord product with four tangent equations"
@layer ring [visible=false]
@layer bisects [visible=false]
@layer spans [visible=false]
@layer tangentlines [visible=false]
@layer feet [visible=false]
@layer answer [visible=false]
@view read [layers=main,-ring,-bisects,-spans,-tangentlines,-feet,-answer] [ask="What product at P expresses each cyclicity? Why might reciprocals of the four diagonal pieces simplify angle bisectors?"] [note="We know PK·PM=PL·PN and want PA·PC=PB·PD. Write p,q,r,s for the reciprocals of PA,PB,PC,PD. Then the goal is pr=qs. Angle bisector lengths have sums of reciprocals in their denominators."]
@view bisect [layers=main,ring,bisects,-spans,-tangentlines,-feet,-answer] [ask="Set ∠APB = 2θ. What expression for PK in terms of p,q,θ comes from splitting the area of APB?"] [note="Equate the area ½PA·PB·sin 2θ to ½PK(PA+PB)sin θ. This gives PK=2 cos θ/(p+q), PM=2 cos θ/(r+s). For PL,PN replace cos θ with sin θ and use q+r,s+p."]
@view product [layers=main,ring,-bisects,spans,-tangentlines,-feet,-answer] [ask="Let J=(p+q)(r+s), Q=(q+r)(s+p). Why does k=cos 2θ equal (J−Q)/(J+Q)?"] [note="The products give cos²θ/J = sin²θ/Q. Rearrangement gives the stated quotient, with J−Q = −(p−r)(q−s). The nonperpendicular assumption makes k and both differences nonzero. We now seek a second expression for k from tangency."]
@view normals [layers=main,-ring,-bisects,-spans,tangentlines,-feet,-answer] [ask="Take unit basis vectors e,f along PA,PB. With P the origin, AB has equation n·X=1. What are n·e and n·f?"] [note="Substituting A=e/p and B=f/q gives (x,y)=(n·e,n·f)=(p,q). All four side normals give the grid x=p or −r and y=q or −s. Since e·f=k, solving for n yields |n|²=(x²+y²−2kxy)/(1−k²)."]
@view distance [layers=main,-ring,-bisects,-spans,tangentlines,feet,-answer] [ask="For incentre O=αe+βf and R=radius²/(1−k²), why does (1−αx−βy)² = R(x²+y²−2kxy) hold at all four pairs?"] [note="The distance to n·X=1 is |1−n·O|/|n|. Subtract the right side from the left. With U=R−α², V=R−β², the quadratic is exactly −U(x−p)(x+r)−V(y−q)(y+s). After subtracting these terms the remainder is bilinear and vanishes on a two-by-two grid, hence is zero."]
@view coefficients [layers=main,-ring,-bisects,spans,-tangentlines,feet,-answer] [ask="Compare coefficients. You get 2α=−U(p−r), 2β=−V(q−s), Upr+Vqs=1 and αβ=−kR. What cancels?"] [note="Multiply the first two and substitute k=−(p−r)(q−s)/(J+Q). Since the differences are nonzero, UV(J+Q)=4R. Put X=U(p+r), Y=V(q+s). We want X=Y because their squares remember the opposite products."]
@view square [layers=main,ring,-bisects,-spans,-tangentlines,feet,-answer] [ask="Show X² = 4R−4UVqs and Y² = 4R−4UVpr. How does expanding J+Q turn their sum into 2XY?"] [note="X²=4α²+4U²pr=4(R−U)+4U(1−Vqs), and likewise for Y. Use 4R=UV(J+Q) and J+Q=2pr+2qs+(p+r)(q+s). Then X²+Y²=2UV(p+r)(q+s)=2XY, so X=Y."]
@view finish [layers=main,ring,-bisects,spans,-tangentlines,-feet,answer] [ask="Equal squares now give pr=qs. Which circle follows, and where would the calculation fail for perpendicular diagonals?"] [note="UV is nonzero since 4R>0. Thus PA·PC=PB·PD, so ABCD is cyclic by the converse chord-product theorem. If k vanished, cancelling (p−r)(q−s) in the coefficient step would be invalid."]
# Bisectors of the angles between two diagonals

A = (-4.75, 2.2)
B = (1.2, 3.25)
O = (0, 0) [layers=feet]
T = foot(O, A, B) [hidden]
u = circle(O, T) [color=blue]
U = tangent_point(B, u, far_from(T)) [hidden]
V = tangent_point(A, u, far_from(T)) [hidden]
W = reflect(reflect(T, O), perp(O, line(U, V))) [hidden]
g = tangent(W, u) [hidden]
C = intersect(line(B, U), g)
D = intersect(line(A, V), g)
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]
P = intersect(s_1, s_2) [label_angle=285, label_dist=9]
m = bisector(A, P, B) [hidden]
n = bisector(B, P, C) [hidden]
K = intersect(m, segment(A, B))
L = intersect(n, segment(B, C)) [label_angle=175, label_dist=15]
M = intersect(m, segment(C, D))
N = intersect(n, segment(D, A))
s_3 = segment(K, M) [color=teal]
s_4 = segment(L, N) [color=teal]

inner = circumcircle(K, L, M) [color=teal, layers=ring]

a1 = mark_angle(A, P, K) [color=orange, layers=bisects]
a2 = mark_angle(K, P, B) [color=orange, layers=bisects]
ak = segment(A, K) [color=orange, layers=bisects]
kb = segment(K, B) [color=orange, layers=bisects]

ap = segment(A, P) [color=purple, layers=spans]
cp = segment(C, P) [color=purple, layers=spans]
bp = segment(B, P) [color=orange, layers=spans]
dp = segment(D, P) [color=orange, layers=spans]

ab = line(A, B) [color=orange, layers=tangentlines]
bc = line(B, C) [color=purple, layers=tangentlines]
cd = line(C, D) [color=orange, layers=tangentlines]
da = line(D, A) [color=purple, layers=tangentlines]

ot = segment(O, T) [color=blue, layers=feet]
ou = segment(O, U) [color=blue, layers=feet]
ov = segment(O, V) [color=blue, layers=feet]
ow = segment(O, W) [color=blue, layers=feet]

outer = circumcircle(A, B, C) [color=purple, layers=answer]
claim on(N, inner)
claim concyclic(A, B, C, D)
