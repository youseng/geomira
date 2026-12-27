@version 2
@writeup "## CMO 2019 P4\n\nThe figure shown is an ellipse whose major and minor axes have different lengths.\n\n(1) Prove that the rhombus of minimum area circumscribed about this ellipse is unique.\n\n(2) Describe the steps for constructing this rhombus with straightedge and compass.\n"
@title "CMO 2019 P4 · What survives when you stretch a square?"
@layer controls [visible=false]
@layer ell [visible=true]
@layer disk [visible=false]
@layer trial [visible=false]
@layer flat [visible=false]
@layer rectangle [visible=false]
@layer rotated [visible=false]
@layer axes [visible=false]
@layer best [visible=false]
@layer chords [visible=false]
@layer round [visible=false]
@layer construction [visible=false]
@view first [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,-axes,-best,-chords,-round,-construction] [ask="If we stretch the page along one axis until the ellipse becomes a circle, what happens to a circumscribed rhombus?"] [note="Show controls in the editor to vary b/a. Put the semiaxes a and b along the coordinate axes. Divide x by a and y by b. Tangency and parallelism survive an invertible linear map. Equal lengths in different directions may change, so for now we have a parallelogram."]
@view lower [layers=main,-ell,disk,trial,-flat,-rectangle,-rotated,-axes,-best,-chords,-round,-construction] [ask="Work on the unit circle. What can you say about the separation of opposite sides? Does a tangential parallelogram have equal sides?"] [note="Four drawing units represent one unit in the circle views. Each pair of opposite tangents is 2 apart. Using each side in turn as base gives area twice its length, so all sides have the same length s. The altitude is 2, hence s ≥ 2. The area is at least 4."]
@view square [layers=main,-ell,disk,-trial,flat,-rectangle,-rotated,-axes,-best,-chords,-round,-construction] [ask="When is the bound attained in the circular picture? Is the inverse image of every such minimiser a rhombus?"] [note="Equality requires a side perpendicular to its neighbour. Every circumscribed square works for the circle. Area is multiplied by ab on the way back. To reach 4ab we must choose a square whose stretched sides still have equal lengths."]
@view test [layers=main,ell,-disk,-trial,-flat,rectangle,-rotated,-axes,-best,-chords,-round,-construction] [ask="Start with a square whose sides run along the axes. Why does this natural first guess fail?"] [note="This gives a 2a by 2b rectangle. It attains the area but misses the equal-side condition. For any square take consecutive unit side directions (u,v) and (−v,u). Compare their squared lengths after stretching."]
@view balance [layers=main,-ell,disk,-trial,-flat,-rectangle,rotated,-axes,-best,-chords,-round,-construction] [ask="Which directions satisfy a²u²+b²v² = a²v²+b²u²? How many squares does that give?"] [note="Since a and b differ, u² = v². Both side directions make 45° with the axes. All sign choices give the same set of four supporting lines. This is the unique square with diagonals on the axes. Its vertices are √2 from the centre."]
@view image [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,axes,best,-chords,-round,-construction] [ask="What are the four vertices after returning to the ellipse? Why does this also settle uniqueness?"] [note="They are (±√2a,0) and (0,±√2b). They make one rhombus, tangent by the map, with area 4ab. Every minimiser must return to a square of the one permitted orientation."]
@view centre [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,-axes,-best,chords,-round,-construction] [ask="The given curve has no labelled axes. How can we recover its centre with chords alone?"] [note="Bisect two different parallel chords. The line through the two midpoints passes through the centre, as seen after mapping to the circle. Repeat in a second direction. The two midpoint lines have different directions because the original chord directions do. Their intersection is O. The coloured points mark the four chord midpoints."]
@view axesStep [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,axes,-best,-chords,round,-construction] [ask="Draw a circle centred at O through a point of the ellipse. How would its other intersections reveal both axes?"] [note="The generic four intersections form a rectangle by symmetry in the axes. The lines through O parallel to its sides are the axes. If there are only two intersections, they already give an axis. The perpendicular through O is the other one."]
@view build [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,axes,-best,-chords,-round,construction] [ask="From a semiaxis endpoint, how do we construct the distance √2 times its length without measuring it?"] [note="Draw a perpendicular to OA at A and mark AT = OA. Copy OT onto both rays of that axis. Repeat with the other semiaxis. Join the four marked points in order."]
@view done [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,-axes,best,-chords,-round,-construction] [ask="Which part of the argument would change if the two semiaxes became equal?"] [note="The lower bound would be unchanged, but the equation for the directions would become automatic. Every orientation of the circumscribed square would work. This explains the strict hypothesis."]
# A circumscribed rhombus of minimum area
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=63
# 34th CMO, held in 2018. English translation from Chinese.

# Show controls and move the ratio handle horizontally.
# Its angle runs from 0 to 180 degrees, excluding both endpoints.
# The resulting ratio q/(1+q) takes every value strictly between 0 and 1.
X = on(line((0, -5), (1, -5)), 5/12) [color=blue, label="b/a", label_angle=90, label_dist=12, layers=controls]
q = tan(angle((-1, -4), (0, -4), X)/2)
b = 5*q/(1+q)
O = midpoint((-5, 0), (5, 0)) [hidden]
B_0 = (0, b) [hidden]
F = intersect(circle(B_0, 5), line(O, (1, 0)), along(+)) [hidden]
k = ellipse(F, reflect(F, O), (5, 0)) [color=blue, width=2, layers=ell]
# Choose P,K,L on the supplied ellipse using three transverse lines.
# Each fourth endpoint is the other cut on the parallel through a known point.
P = intersect(k, line((3, 0), (3, 1)), along(+)) [label="", width=3.5, color=blue, layers=round]
K = intersect(k, line((-4, 0), (-4, 1)), along(+)) [hidden]
L = intersect(k, line((-2, 0), (-2, 1)), along(-)) [hidden]
M = intersect(k, parallel(L, line(P, K)), other(L)) [hidden]
N = intersect(k, parallel(P, line(K, L)), other(P)) [hidden]
p1 = segment(P, K) [color=orange, layers=chords]
p2 = segment(L, M) [color=orange, layers=chords]
p3 = segment(K, L) [color=teal, layers=chords]
p4 = segment(N, P) [color=teal, layers=chords]
J_1 = midpoint(P, K) [color=orange, label="", layers=chords]
J_2 = midpoint(L, M) [color=orange, label="", layers=chords]
J_3 = midpoint(K, L) [color=teal, label="", layers=chords]
J_4 = midpoint(N, P) [color=teal, label="", layers=chords]
dia1 = line(J_1, J_2) [color=orange, dash=dashed, layers=chords]
dia2 = line(J_3, J_4) [color=teal, dash=dashed, layers=chords]
O_1 = intersect(dia1, dia2) [label="O", label_angle=225, layers=chords,axes,round,construction]
search = circle(O_1, P) [color=purple, layers=round]
R = intersect(k, search, near((-5, 5))) [hidden]
S = intersect(k, search, near((5, -5))) [hidden]
box = polygon(P, R, reflect(P, O_1), S) [color=orange, layers=round]
h = parallel(O_1, line(P, R)) [color=teal, dash=dashed, layers=axes]
v = parallel(O_1, line(P, S)) [color=teal, dash=dashed, layers=axes]
A = intersect(k, h, near((5, 0))) [label_angle=340, layers=axes]
B = intersect(k, v, near((0, 5))) [label_angle=150, layers=axes]
C = reflect(A, O_1) [hidden]
D = reflect(B, O_1) [hidden]
unit = circle(O, 4) [color=blue, layers=disk]
ex = line(O, A) [dash=dashed, layers=disk]
ey = line(O, B) [dash=dashed, layers=disk]

sample = polygon((20/3, 0), (0, 5), (-20/3, 0), (0, -5)) [color=teal, layers=trial]
rad = segment(O, (12/5, 16/5)) [color=orange, width=2, layers=trial]

square = polygon((4, 4), (-4, 4), (-4, -4), (4, -4)) [color=purple, layers=flat]

rect = polygon(translate(A, O, B), translate(C, O, B), translate(C, O, D), translate(A, O, D)) [color=purple, layers=rectangle]

diamond = polygon((4*sqrt(2), 0), (0, 4*sqrt(2)), (-4*sqrt(2), 0), (0, -4*sqrt(2))) [color=orange, width=2, layers=rotated]
leg = segment(O, (4*sqrt(2), 0)) [color=orange, layers=rotated]

# Copy both constructed diagonals from the recovered center.
T = rotate(O_1, A, -90) [color=purple, layers=construction]
T_1 = rotate(O_1, B, -90) [color=teal, layers=construction]
U = intersect(circle(O_1, T), line(O_1, A), near(A)) [color=orange, layers=best]
V = intersect(circle(O_1, T_1), line(O_1, B), near(B)) [color=orange, layers=best]
W = reflect(U, O_1) [color=orange, layers=best]
Z = reflect(V, O_1) [color=orange, layers=best]
rh = polygon(U, V, W, Z) [color=orange, width=2, layers=best]

right = polygon(O_1, A, T) [color=purple, layers=construction]
diag = segment(O_1, T) [color=orange, width=2, layers=construction]

right1 = polygon(O_1, B, T_1) [color=teal, layers=construction]
diag1 = segment(O_1, T_1) [color=orange, width=2, layers=construction]
claim O_1 = O
claim on(P, k)
claim on(K, k)
claim parallel(p1, p2)
claim parallel(p3, p4)
claim dist(O, T_1) = dist(O, V)
claim tangent(line(U, V), k)
claim UV = VW
claim VW = WZ
claim OT = OU
claim perpendicular(line(U, W), line(V, Z))
