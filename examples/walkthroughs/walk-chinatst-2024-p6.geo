@version 2
@writeup "## China TST 2024 P6\n\nLet $m,n>2$ be integers. A closed regular $n$-gon region $\\mathcal T$ in the plane contains a closed regular $m$-gon region with side length $1$. Prove that any closed regular $m$-gon region $\\mathcal S$ in the plane with side length $\\cos\\frac{\\pi}{\\operatorname{lcm}(m,n)}$ can be translated into $\\mathcal T$. In other words, there exists a vector $\\vec\\alpha$ such that every point of $\\mathcal S$, translated by $\\vec\\alpha$, lies in $\\mathcal T$.\n\n(Polygonal regions include both the interior and the boundary.)\n"
@title "China TST 2024 P6 · Interpolating two inscribed orientations"
@layer turns [visible=false]
@layer edge [visible=false]
@layer raymark [visible=false]
@layer near [visible=false]
@layer fit [visible=false]
@view step_1 [layers=main,-turns,-edge,-raymark,-near,-fit] [ask="The picture uses a square and a hexagon. How many orientations of the unit square follow just from rotating the hexagon?"] [note="Turns through 60° leave the container invariant. A square already repeats after 90°. Modulo 90°, the turns through 0°,60°,120° give 0°,60°,30°. Thus three orientations spaced by 30° are available. In general do not assume the inner and outer polygons are concentric."]
@view step_2 [layers=main,turns,-edge,-raymark,-near,-fit] [ask="Put L = lcm(m,n). Why are the available vertex directions spaced by 360°/L in general?"] [note="Rotate a known unit copy through multiples of 360°/n and relabel its vertices through multiples of 360°/m. The resulting directions differ by multiples of 360°/L, and every multiple occurs since L/n and L/m are coprime. Choose the two consecutive directions bracketing one radius of the desired orientation."]
@view step_3 [layers=main,turns,edge,-raymark,-near,-fit] [ask="If two copies lie inside a convex region, where are the points dividing corresponding vertex segments in one common ratio?"] [note="Every such point is inside. For centres U,V of the two copies and corresponding radius vectors u,v, the interpolated point is (1−t)U+tV plus (1−t)u+tv. Subsequent radius vectors are rotations of this one by multiples of 360°/m. Thus these points form a regular polygon, even if the two centres differ."]
@view step_4 [layers=main,-turns,edge,raymark,-near,-fit] [ask="Translate the radius vectors to a common origin. How do we choose t to match the desired direction, and how short could the vector be?"] [note="With both original vectors of length R, the segment joining their tips spans central angle 360°/L < 180°. The desired ray meets that chord, choosing a single t in [0,1]. The shortest vector reaches the chord midpoint and has length R cos(180°/L). This picture uses one actual chord and ray."]
@view step_5 [layers=main,-turns,-edge,raymark,near,-fit] [ask="Our interpolated polygon has side at least cos(π/L). Why can we now finish with a translation of the prescribed polygon?"] [note="Convexity puts the entire interpolated polygon in the container. Shrink it about its own centre to the specified side, keeping it inside. Its orientation and size now match the prescribed polygon exactly, so moving the prescribed centre to this constructed centre is the required translation."]
@view step_6 [layers=main,-turns,-edge,-raymark,-near,fit] [ask="Where was convexity used twice? Why would simply rotating the original inscribed polygon by an arbitrary angle be unsafe?"] [note="Convexity permitted interpolation within the container and shrinking within the intermediate polygon. Only the discrete symmetry rotations are guaranteed to preserve the container. The final green square has the original green square’s direction. No rotation was applied to the prescribed region."]
# Two regular polygonal regions, illustrated with m = 4 and n = 6
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.2.6
# Day 2, Problem 6. Problem by Bin Wang.

O = (-0.9, 0) [color=orange, layers=edge,raymark,fit]
A = rotate((0, 0), O, 12) [label="", color=blue]
B = rotate(A, O, 60) [label="", color=blue]
C = rotate(A, O, 120) [label="", color=blue]
D = rotate(A, O, 180) [label="", color=blue]
E = rotate(A, O, 240) [label="", color=blue]
F = rotate(A, O, 300) [label="", color=blue]
T = polygon(A, B, C, D, E, F) [color=blue, width=2]
name = text(midpoint(B, C), "T") [color=blue, label_angle=102, label_dist=17]
P = rotate(homothety((0, 0), O, 1/(0.9*sqrt(2))), O, 64) [label=""]
Q = rotate(P, O, 90) [label=""]
R = rotate(P, O, 180) [label=""]
U = rotate(P, O, 270) [label=""]
p = polygon(P, Q, R, U)
unit = text(midpoint(R, U), "1") [label_angle=295, label_dist=17]
V = (1, 0) [color=teal, layers=fit]
k = cos(15)
X = rotate(homothety((2, 0), V, k/sqrt(2)), V, 32) [label="", color=teal]
Y = rotate(X, V, 90) [label="", color=teal]
Z = rotate(X, V, 180) [label="", color=teal]
W = rotate(X, V, 270) [label="", color=teal]
S = polygon(X, Y, Z, W) [color=teal, width=2]
name_2 = text(midpoint(X, Y), "S") [color=teal, label_angle=77, label_dist=17]
s = text(midpoint(Z, W), "cos(π/12)") [color=teal, label_angle=257, label_dist=25]

low = rotate(p, O, -60) [color=orange, layers=turns]
high = rotate(p, O, 60) [color=orange, dash=dashed, layers=turns]

I = rotate(P, O, -60) [color=orange, label="", layers=edge]
J = rotate(P, O, -30) [color=orange, label="", layers=edge]
chord = segment(I, J) [color=purple, width=3, layers=edge]
leftRad = segment(O, I) [color=orange, layers=edge]
rightRad = segment(O, J) [color=orange, layers=edge]

K = homothety(translate(X, V, O), O, 0.45) [color=teal, label="", layers=raymark]
aim = ray(O, K) [color=teal, dash=dashed, layers=raymark]

H = intersect(line(I, J), line(O, K)) [color=orange, label="", layers=near]
blend = polygon(H, rotate(H, O, 90), rotate(H, O, 180), rotate(H, O, 270)) [color=orange, width=2, layers=near]

moved = translate(S, V, O) [color=teal, width=2, layers=fit]
