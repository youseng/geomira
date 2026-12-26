@version 2
@writeup "## CMO 2019 P4\n\nThe figure shown is an ellipse whose major and minor axes have different lengths.\n\n(1) Prove that the rhombus of minimum area circumscribed about this ellipse is unique.\n\n(2) Describe the steps for constructing this rhombus with straightedge and compass.\n"
@title "CMO 2019 P4 · What survives when you stretch a square?"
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
@view first [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,-axes,-best,-chords,-round,-construction] [ask="If we stretch the page along one axis until the ellipse becomes a circle, what happens to a circumscribed rhombus?"] [note="Put the semiaxes a and b along the coordinate axes. Divide x by a and y by b. Tangency and parallelism survive an invertible linear map. Equal lengths in different directions may change, so for now we have a parallelogram."]
@view lower [layers=main,-ell,disk,trial,-flat,-rectangle,-rotated,-axes,-best,-chords,-round,-construction] [ask="Work on the unit circle. What can you say about the separation of opposite sides? Does a tangential parallelogram have equal sides?"] [note="Each pair of opposite tangents is 2 apart. Using each side in turn as base gives area twice its length, so all sides have the same length s. The altitude is 2, hence s ≥ 2. The area is at least 4."]
@view square [layers=main,-ell,disk,-trial,flat,-rectangle,-rotated,-axes,-best,-chords,-round,-construction] [ask="When is the bound attained in the circular picture? Is the inverse image of every such minimiser a rhombus?"] [note="Equality requires a side perpendicular to its neighbour. Every circumscribed square works for the circle. Area is multiplied by ab on the way back. To reach 4ab we must choose a square whose stretched sides still have equal lengths."]
@view test [layers=main,ell,-disk,-trial,-flat,rectangle,-rotated,-axes,-best,-chords,-round,-construction] [ask="Start with a square whose sides run along the axes. Why does this natural first guess fail?"] [note="This gives a 2a by 2b rectangle. It attains the area but misses the equal-side condition. For any square take consecutive unit side directions (u,v) and (−v,u). Compare their squared lengths after stretching."]
@view balance [layers=main,-ell,disk,-trial,-flat,-rectangle,rotated,-axes,-best,-chords,-round,-construction] [ask="Which directions satisfy a²u²+b²v² = a²v²+b²u²? How many squares does that give?"] [note="Since a and b differ, u² = v². Both side directions make 45° with the axes. All sign choices give the same set of four supporting lines. This is the unique square with diagonals on the axes. Its vertices are √2 from the centre."]
@view image [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,axes,best,-chords,-round,-construction] [ask="What are the four vertices after returning to the ellipse? Why does this also settle uniqueness?"] [note="They are (±√2a,0) and (0,±√2b). They make one rhombus, tangent by the map, with area 4ab. Every minimiser must return to a square of the one permitted orientation."]
@view centre [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,-axes,-best,chords,-round,-construction] [ask="The given curve has no labelled axes. How can we recover its centre with chords alone?"] [note="Bisect two different parallel chords. The line through the two midpoints passes through the centre, as seen after mapping to the circle. Repeat in a second direction. The two midpoint lines have different directions because the original chord directions do. Their intersection is O."]
@view axesStep [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,axes,-best,-chords,round,-construction] [ask="Draw a circle centred at O through a point of the ellipse. How would its other intersections reveal both axes?"] [note="The generic four intersections form a rectangle by symmetry in the axes. The lines through O parallel to its sides are the axes. If there are only two intersections, they already give an axis. The perpendicular through O is the other one."]
@view build [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,axes,-best,-chords,-round,construction] [ask="From a semiaxis endpoint, how do we construct the distance √2 times its length without measuring it?"] [note="Draw a perpendicular to OA at A and mark AT = OA. Copy OT onto both rays of that axis. Repeat with the other semiaxis. Join the four marked points in order."]
@view done [layers=main,ell,-disk,-trial,-flat,-rectangle,-rotated,-axes,best,-chords,-round,-construction] [ask="Which part of the argument would change if the two semiaxes became equal?"] [note="The lower bound would be unchanged, but the equation for the directions would become automatic. Every orientation of the circumscribed square would work. This explains the strict hypothesis."]
# A circumscribed rhombus of minimum area
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=63
# 34th CMO, held in 2018. English translation from Chinese.

# Drag the point on the ellipse to change its shape.
O = (0, 0) [label_angle=235]
P = on(segment((3, 1.5), (3, 3.5)), 9/20) [label="", width=3.5, color=blue, layers=ell]
A = homothety(foot(P, O, (1, 0)), O, 5/3) [label_angle=340, layers=axes]
B = homothety(foot(P, O, (0, 1)), O, 5/4) [label_angle=150, layers=axes]
C = reflect(A, O) [hidden]
D = reflect(B, O) [hidden]
k = conic(A, B, C, D, P) [color=blue, width=2, layers=ell]

unit = circle(O, 4) [color=blue, layers=disk]
ex = line(O, A) [dash=dashed, layers=disk]
ey = line(O, B) [dash=dashed, layers=disk]

sample = polygon((20/3, 0), (0, 5), (-20/3, 0), (0, -5)) [color=teal, layers=trial]
rad = segment(O, (12/5, 16/5)) [color=orange, width=2, layers=trial]

square = polygon((4, 4), (-4, 4), (-4, -4), (4, -4)) [color=purple, layers=flat]

rect = polygon(translate(A, O, B), translate(C, O, B), translate(C, O, D), translate(A, O, D)) [color=purple, layers=rectangle]

diamond = polygon((4*sqrt(2), 0), (0, 4*sqrt(2)), (-4*sqrt(2), 0), (0, -4*sqrt(2))) [color=orange, width=2, layers=rotated]
leg = segment(O, (4*sqrt(2), 0)) [color=orange, layers=rotated]

h = line(O, A) [color=teal, dash=dashed, layers=axes]
v = line(O, B) [color=teal, dash=dashed, layers=axes]

U = homothety(A, O, sqrt(2)) [color=orange, layers=best]
V = homothety(B, O, sqrt(2)) [color=orange, layers=best]
W = reflect(U, O) [color=orange, layers=best]
Z = reflect(V, O) [color=orange, layers=best]
rh = polygon(U, V, W, Z) [color=orange, width=2, layers=best]

p1 = segment(P, reflect(P, line(O, B))) [color=orange, layers=chords]
p2 = segment(reflect(P, O), reflect(P, line(O, A))) [color=orange, layers=chords]
p3 = segment(P, reflect(P, line(O, A))) [color=teal, layers=chords]
p4 = segment(reflect(P, O), reflect(P, line(O, B))) [color=teal, layers=chords]
dia1 = segment(A, C) [color=teal, dash=dashed, layers=chords]
dia2 = segment(B, D) [color=orange, dash=dashed, layers=chords]

search = circle(O, P) [color=purple, layers=round]
box = polygon(P, reflect(P, line(O, B)), reflect(P, O), reflect(P, line(O, A))) [color=orange, layers=round]

T = rotate(O, A, -90) [color=purple, layers=construction]
right = polygon(O, A, T) [color=purple, layers=construction]
diag = segment(O, T) [color=orange, width=2, layers=construction]

claim UV = VW
claim VW = WZ
claim OT = OU
claim perpendicular(line(U, W), line(V, Z))
