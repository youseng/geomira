@version 2
@writeup "## IGO 2018 Elementary P2\n\nConvex hexagon $A_1A_2A_3A_4A_5A_6$ lies in the interior of convex hexagon $B_1B_2B_3B_4B_5B_6$ such that $A_1A_2 \\parallel B_1B_2$, $A_2A_3 \\parallel B_2B_3$,..., $A_6A_1 \\parallel B_6B_1$. Prove that the areas of simple hexagons $A_1B_2A_3B_4A_5B_6$ and $B_1A_2B_3A_4B_5A_6$ are equal. (A simple hexagon is a hexagon which does not intersect itself.)\n"
@title "IGO 2018 Elementary P2 · Compare one pair of parallel sides"
@layer first [visible=false]
@layer second [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer joins [visible=false]
@view start [layers=main,-first,-second,-left,-right,-joins,-offsets] [ask="Follow the two alternating walks in your head. On the strip between A₁A₂ and B₁B₂, which diagonals do they use?"] [note="One uses A₁B₂ and the other B₁A₂. Compare what each diagonal adds to the inner hexagon. There is no need to compute the area of either entire walk."]
@view first_pair [layers=main,first,-second,left,-right,-joins,-offsets] [ask="Over base A₁A₂ the blue walk picks up a triangle with vertex B₂. Which triangle can replace it at no area cost?"] [note="Slide the top vertex along B₁B₂. Its signed height above A₁A₂ stays constant, so the triangle with vertex B₁ has the same area."]
@view second_pair [layers=main,-first,second,-left,right,-joins,-offsets] [ask="Why do these comparisons alternate along successive strips? What happens at the last side?"] [note="After A₁B₂ the blue walk returns to A₃. Thus it uses the other diagonal choice in the next strip. The teal walk always uses the companion. The even number of sides makes the choices fit back together at the start."]
@view sum [layers=main,first,second,-left,-right,joins,-offsets] [ask="In the displayed arrangement, which common piece do we add back? Can we handle a strip that overlaps another one?"] [note="Here the common piece is the inner hexagon. Adding the equal contributions gives equal areas. For arbitrary arrangements use signed areas, which record and cancel any overlaps. The next question makes this precise."]
@view signed [layers=main,-first,-second,left,right,joins,-offsets] [ask="Let [U,V] be the determinant of their position vectors. What does [A₂−A₁,B₂−B₁] = 0 imply?"] [note="Expanding gives [A₁,B₂]−[B₁,A₂] = [A₁,B₁]+[A₂,B₂]. On the next side the two walks swap roles, so the corresponding difference is the negative of [A₂,B₂]+[A₃,B₃]."]
@view finish [layers=main,first,second,-left,-right,-joins,-offsets] [ask="Which terms cancel as the signed area formula goes around the two walks? Why mention simplicity?"] [note="Each [Aᵢ,Bᵢ] occurs with both signs. Thus the sums of successive edge determinants agree. They are twice the signed areas by the shoelace formula. For simple polygons, taking absolute values recovers the ordinary areas. This works for any even number of sides."]
# Alternating vertices of nested hexagons
# Show offsets to move one inner side at a time. Keep both hexagons convex, one inside the other, and both alternating polygons simple.

B_1 = (-4, 2)
B_2 = (0, 4)
B_3 = (4.5, 2.5)
B_4 = (5, -0.7)
B_5 = (1, -3.6)
B_6 = (-4.6, -2)
outer = polygon(B_1, B_2, B_3, B_4, B_5, B_6)

@layer offsets [visible=false]
O = centroid(B_1, B_3, B_5) [hidden]
T_1 = on(line(O, B_1), 31/50) [color=orange, layers=offsets]
l_1 = parallel(T_1, line(B_1, B_2)) [hidden]
T_2 = on(line(O, B_2), 53/100) [color=orange, layers=offsets]
l_2 = parallel(T_2, line(B_2, B_3)) [hidden]
T_3 = on(line(O, B_3), 67/100) [color=orange, layers=offsets]
l_3 = parallel(T_3, line(B_3, B_4)) [hidden]
T_4 = on(line(O, B_4), 29/50) [color=orange, layers=offsets]
l_4 = parallel(T_4, line(B_4, B_5)) [hidden]
T_5 = on(line(O, B_5), 69/100) [color=orange, layers=offsets]
l_5 = parallel(T_5, line(B_5, B_6)) [hidden]
T_6 = on(line(O, B_6), 61/100) [color=orange, layers=offsets]
l_6 = parallel(T_6, line(B_6, B_1)) [hidden]
A_1 = intersect(l_6, l_1)
A_2 = intersect(l_1, l_2)
A_3 = intersect(l_2, l_3)
A_4 = intersect(l_3, l_4)
A_5 = intersect(l_4, l_5)
A_6 = intersect(l_5, l_6)
inner = polygon(A_1, A_2, A_3, A_4, A_5, A_6)

p = polygon(A_1, B_2, A_3, B_4, A_5, B_6) [color=blue, layers=first]
q = polygon(B_1, A_2, B_3, A_4, B_5, A_6) [color=teal, layers=second]

blue_tri = polygon(A_1, A_2, B_2) [color=blue, width=2, layers=left]

teal_tri = polygon(A_1, A_2, B_1) [color=teal, width=2, layers=right]

j_1 = segment(A_1, B_1) [color=gray, dash=dashed, layers=joins]
j_2 = segment(A_2, B_2) [color=gray, dash=dashed, layers=joins]
j_3 = segment(A_3, B_3) [color=gray, dash=dashed, layers=joins]
j_4 = segment(A_4, B_4) [color=gray, dash=dashed, layers=joins]
j_5 = segment(A_5, B_5) [color=gray, dash=dashed, layers=joins]
j_6 = segment(A_6, B_6) [color=gray, dash=dashed, layers=joins]

assume convex(B_1, B_2, B_3, B_4, B_5, B_6)
assume convex(A_1, A_2, A_3, A_4, A_5, A_6)
assume A_1 inside outer
assume A_2 inside outer
assume A_3 inside outer
assume A_4 inside outer
assume A_5 inside outer
assume A_6 inside outer
