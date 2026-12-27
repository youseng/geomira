@version 2
@writeup "## IGO 2017 Advanced P2\n\nWe have six pairwise non-intersecting circles that the radius of each is at least one (no circle lies in the interior of any other circle). Prove that the radius of any circle intersecting all the six circles, is at least one.\n"
@title "IGO 2017 Advanced P2 · What can six directions fit around a point?"
@layer rays [visible=false]
@layer pair [visible=false]
@layer witness [visible=false]
@layer gap [visible=false]
@view read [layers=main,-rays,-pair,-witness,-gap,-radii] [ask="Look from the centre O of the green circle towards the six blue centres. What is the average gap between consecutive rays?"] [note="Order the rays around O. The six gaps total 360°, so at least one is at most 60°. Coincident rays give a zero gap. If O were itself a blue centre and the two circles met, the two radii would agree, already sufficient."]
@view rays [layers=main,rays,-pair,-witness,-gap,-radii] [ask="Pick a gap at most 60°. Call its bounding centres P,Q and the blue radii a,b. What lower bound follows for PQ?"] [note="Because the two blue discs are externally disjoint and neither contains the other, PQ>a+b. The highlighted pair illustrates the choice. We will compare this lower bound to the other sides of OPQ."]
@view lower [layers=main,-rays,pair,-witness,-gap,-radii] [ask="We have PQ > a+b. If R is the green radius, what upper bounds hold for OP and OQ?"] [note="Use a common point of each blue circle and the green circle. The triangle inequality gives OP≤a+R and OQ≤b+R. The dots on the green circle show two such witnesses."]
@view upper [layers=main,-rays,pair,witness,-gap,-radii] [ask="Suppose R < 1. Why would PQ be strictly longer than both OP and OQ?"] [note="As a,b≥1, a+R<a+b and b+R<a+b. Thus OP and OQ would both be shorter than PQ. The displayed green radius is an example. The strict inequality is a hypothesis for the contradiction."]
@view angle [layers=main,-rays,pair,-witness,gap,-radii] [ask="The side opposite the small gap would be uniquely longest. How large must that gap then be?"] [note="A unique largest angle of a nondegenerate triangle exceeds 60°. For coincident rays, PQ=|OP−OQ| cannot exceed both OP and OQ either. This contradicts our choice, proving R≥1."]
@view finish [layers=main,rays,-pair,-witness,gap,-radii] [ask="The selected angle cannot exceed 60°, forcing R ≥ 1. If the blue circles stay strictly disjoint, could R equal 1?"] [note="Even R=1 gives OP,OQ≤a+b<PQ, so equality is impossible for strictly disjoint circles. Six equal circles touching their neighbours around a central unit circle illustrate why the limiting bound is natural."]
# A seventh circle meeting six disjoint circles

# The six blue circles have independent radii. Drag a center to move its circle.
@layer radii [visible=false]
P_1 = (3.05, 0.1) [color=blue, width=2, label=""]
R_1 = on(ray(translate(P_1, (0, 0), (0, 1)), translate(P_1, (0, 0), (0, 2))), 0.1) [color=orange, layers=radii]
r_1 = dist(P_1, R_1)
c_1 = circle(P_1, r_1) [color=blue]
P_2 = (1.7, 3.5) [color=blue, width=2, label=""]
R_2 = on(ray(translate(P_2, (0, 0), (0, 1)), translate(P_2, (0, 0), (0, 2))), 0.3) [color=orange, layers=radii]
r_2 = dist(P_2, R_2)
c_2 = circle(P_2, r_2) [color=blue]
P_3 = (-2.0, 2.45) [color=blue, width=2, label=""]
R_3 = on(ray(translate(P_3, (0, 0), (0, 1)), translate(P_3, (0, 0), (0, 2))), 0.15) [color=orange, layers=radii]
r_3 = dist(P_3, R_3)
c_3 = circle(P_3, r_3) [color=blue]
P_4 = (-3.9, -0.6) [color=blue, width=2, label="P"]
R_4 = on(ray(translate(P_4, (0, 0), (0, 1)), translate(P_4, (0, 0), (0, 2))), 0.4) [color=orange, layers=radii]
r_4 = dist(P_4, R_4)
c_4 = circle(P_4, r_4) [color=blue]
P_5 = (-1.3, -2.8) [color=blue, width=2, label="Q"]
R_5 = on(ray(translate(P_5, (0, 0), (0, 1)), translate(P_5, (0, 0), (0, 2))), 0) [color=orange, layers=radii]
r_5 = dist(P_5, R_5)
c_5 = circle(P_5, r_5) [color=blue]
P_6 = (2, -3.3) [color=blue, width=2, label=""]
R_6 = on(ray(translate(P_6, (0, 0), (0, 1)), translate(P_6, (0, 0), (0, 2))), 0.2) [color=orange, layers=radii]
r_6 = dist(P_6, R_6)
c_6 = circle(P_6, r_6) [color=blue]

O = (0, 0) [color=teal]
R_7 = on(ray(O, translate(O, (0, 0), (1, 0))), 3.5) [color=orange, layers=radii]
R = dist(O, R_7)
k = circle(O, R) [color=teal, width=2]

ray_1 = segment(O, P_1) [color=gray, layers=rays]
ray_2 = segment(O, P_2) [color=gray, layers=rays]
ray_3 = segment(O, P_3) [color=gray, layers=rays]
ray_4 = segment(O, P_4) [color=gray, layers=rays]
ray_5 = segment(O, P_5) [color=gray, layers=rays]
ray_6 = segment(O, P_6) [color=gray, layers=rays]

op = segment(O, P_4) [color=orange, layers=pair]
oq = segment(O, P_5) [color=orange, layers=pair]
pq = segment(P_4, P_5) [color=purple, layers=pair]

S = intersect(k, c_4, orient(+)) [layers=witness]
T = intersect(k, c_5, orient(+)) [layers=witness]
os = segment(O, S) [color=teal, layers=witness]
ot = segment(O, T) [color=teal, layers=witness]
sp = segment(S, P_4) [color=blue, layers=witness]
tq = segment(T, P_5) [color=blue, layers=witness]

wedge = mark_angle(P_4, O, P_5) [color=purple, layers=gap]
