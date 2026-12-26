@version 1
@title "Miquel point"
@layer second [visible=false]
@layer third [visible=false]
@view intersections [layers=main,-second,-third] [ask="Besides F, where do the two circles meet?"] [note="Drag F a little along AB. The blue circle passes through A, E and F. The orange one passes through B, F and D."]
@view point [layers=main,second,-third] [note="Drag E slightly towards A. Follow M, the other intersection of the two circles. Keep M distinct from F."]
@view predict [layers=main,second,-third] [ask="Which other point will the circle through C, D and E pass through?"] [note="Drag D slightly towards C. Ask for a prediction before showing the third circle."]
@view concurrence [layers=main,second,third] [note="Drag D, E or F a little along its side. The circle through C, D and E still passes through M."]
A = (-2, 6)
B = (-5, 0)
C = (5, 0)
a = segment(B, C)
b = segment(C, A)
c = segment(A, B)
D = on(a, 3/8)
E = on(b, 5/8)
F = on(c, 3/8) [color=blue]
u = circle(A, E, F) [color=blue]
v = circle(B, F, D) [color=orange]
M = intersect(u, v, other(F)) [color=green, layers=second]
w = circle(C, D, E) [color=green, layers=third]
