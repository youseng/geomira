@version 2
@writeup "## Malaysian APMO Camp Selection Test 2023 P3\n\nLet triangle $ABC$ with $AB<AC$ has orthocenter $H$, and let the midpoint of $BC$ be $M$. The internal angle bisector of $\\angle BAC$ meet $CH$ at $X$, and the external angle bisector of $\\angle BAC$ meet $BH$ at $Y$. The circles $(BHX)$ and $(CHY)$ meet again at $Z$.\n\nProve that $\\angle HZM=90^{\\circ}$.\n"
@title "Malaysian APMO Camp Selection Test 2023 P3 · A circle through the second crossing"
@layer goal [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer powerB [visible=false]
@layer powerC [visible=false]
@layer combine [visible=false]
@layer finish [visible=false]
@view start [layers=main,-goal,-first,-second,-powerB,-powerC,-combine,-finish] [ask="Write g,h for powers to the blue and teal circles. What third circle through H,Z would encode the desired angle?"] [note="Call the powers to the diameter circle, blue circle and teal circle f,g,h respectively. All three vanish at H and both g and h vanish at Z. Try to express f as a weighted sum of g and h by checking the powers at B and C. The two bisectors will provide complementary weights."]
@view height [layers=main,-goal,first,-second,-powerB,-powerC,-combine,-finish] [ask="Set ∠A = 2t and take AC horizontal with B above it. If AB = b, what are the heights of B and Y? Find BF/BY."] [note="The height of B is b sin 2t and its horizontal coordinate from A is b cos 2t. Since BY is vertical and the external bisector has slope −cot t, Y has height −b cos 2t cot t. Thus BY = b(sin 2t + cos 2t cot t) = b cot t. So BF/BY = 2 sin²t. This uses signed heights and also covers an obtuse angle at A."]
@view other [layers=main,-goal,-first,second,-powerB,-powerC,-combine,-finish] [ask="BF/BY = 2 sin²t. Now take AB horizontal with C above it. Why does the internal bisector give CE/CX = 2 cos²t?"] [note="The height of C is AC sin 2t and the height of X is AC cos 2t tan t. Subtracting gives CX = AC tan t, so CE/CX = 2 cos²t. Both differences are positive, so BY points toward F and CX toward E even if a foot falls outside its segment."]
@view powerB [layers=main,goal,first,-second,powerB,-powerC,-combine,-finish] [ask="For the diameter circle write f(B) = HB·MB with vectors. How does projecting MB onto BH introduce BF/2?"] [note="The vector MB is half of CB. Its projection along the line BH is half of FB, since C projects to F. Thus f(B) = HB·FB/2, while h(B) = HB·YB by the secant through H,Y. The ratio BF/BY gives f(B) = sin²t h(B). Also g(B) = 0."]
@view powerC [layers=main,goal,-first,second,-powerB,powerC,-combine,-finish] [ask="We have f(B) = sin²t h(B). What does the same projection at C give? Which identity now holds at B,C and H?"] [note="The projection of MC along CH is half of EC. Thus f(C) = HC·EC/2 = cos²t HC·XC = cos²t g(C), with h(C) = 0. All three powers vanish at H, so f = cos²t g + sin²t h holds at the three vertices of BHC."]
@view combine [layers=main,goal,-first,-second,-powerB,-powerC,combine,-finish] [ask="Why is f − cos²t g − sin²t h linear plus a constant? Why does vanishing at B,C,H force it to vanish everywhere?"] [note="Every circle power is the squared norm of the variable point plus a linear expression and a constant. The quadratic terms cancel because the two weights sum to one. An affine function vanishing at three noncollinear points is identically zero. If H were B or C the named circles would be undefined."]
@view finish [layers=main,goal,-first,-second,-powerB,-powerC,-combine,finish] [ask="At Z the powers g,h vanish. What does this give for ∠HZM? Why were two different angle bisectors useful?"] [note="We obtain f(Z) = 0, placing Z on the diameter circle and giving ∠HZM = 90° when Z differs from M. The two bisectors produced tan t and cot t in the projected lengths. This gave complementary weights and removed the quadratic term, the reason three test points were enough."]
@view check [layers=main,goal,first,second,-powerB,-powerC,combine,-finish] [ask="Would the angle still be defined if Z coincided with M? Test A = (0,0), B = (b,0), C = (3,3√3) with b = 1+√13."] [note="Here b < AC = 6. We have H = (3,(b−3)/√3), X = (3,√3) and Y = (−b/2,√3b/2). Hence g(C) = CH·CX = 24−2b. At midpoint M the squared-distance identity gives 4g(M) = 2g(B)+2g(C)−BC² = 12+2b−b² = 0. Since f(M) = 0, our weighted identity also gives h(M) = 0. Thus M is the second intersection Z. The diameter-circle conclusion holds, but the printed angle requires the implicit condition Z ≠ M."]
# Two angle bisectors meeting the altitudes
# Source: https://artofproblemsolving.com/community/c6h3018272p27123990

A = (-3, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C) [label_angle=285, label_dist=10]
M = midpoint(B, C)
X = intersect(bisector(B, A, C), line(C, H))
Y = intersect(ext_bisector(B, A, C), line(B, H))
ch = segment(C, H) [color=gray]
by = segment(B, Y) [color=gray]
ax = segment(A, X) [color=blue]
ay = segment(A, Y) [color=teal]
u = circumcircle(B, H, X) [color=blue]
v = circumcircle(C, H, Y) [color=teal]
Z = intersect(u, v, other(H))
hz = segment(H, Z) [color=purple, layers=finish]
zm = segment(Z, M) [color=purple, layers=finish]

w = diameter_circle(H, M) [color=purple, dash=dashed, layers=goal]

F = foot(B, line(A, C)) [color=orange, layers=first]
bf = segment(B, F) [color=orange, width=2, layers=first]
fb = mark_right(B, F, A) [color=orange, layers=first]
fy = segment(F, Y) [color=teal, width=2, layers=first]

E = foot(C, line(A, B)) [color=orange, label_angle=145, label_dist=10, layers=second]
ce = segment(C, E) [color=orange, width=2, layers=second]
ec = mark_right(C, E, B) [color=orange, layers=second]
ex = segment(E, X) [color=blue, width=2, layers=second]

bm = segment(B, M) [color=purple, width=2, layers=powerB]
bh = segment(B, H) [color=blue, width=3, layers=powerB]
yh = segment(Y, H) [color=teal, width=2, layers=powerB]

mc = segment(M, C) [color=purple, width=2, layers=powerC]
xh = segment(X, H) [color=blue, width=2, layers=powerC]
cy = segment(C, Y) [color=teal, dash=dashed, layers=powerC]

bhc = polygon(B, H, C) [color=orange, layers=combine]
hz2 = line(H, Z) [color=purple, width=2, layers=combine]

r = mark_right(H, Z, M) [color=purple, layers=finish]
