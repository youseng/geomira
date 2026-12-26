@version 2
@writeup "## ISL 2011 G2\n\nLet $A_1A_2A_3A_4$ be a non-cyclic quadrilateral. Let $O_1$ and $r_1$ be the circumcenter and the circumradius of the triangle $A_2A_3A_4$. Define $O_2$, $O_3$, $O_4$ and $r_2$, $r_3$, $r_4$ in a similar way.\n\nProve that $\\frac{1}{O_1A_1^2-r_1^2}+\\frac{1}{O_2A_2^2-r_2^2}$ $+\\frac{1}{O_3A_3^2-r_3^2}+\\frac{1}{O_4A_4^2-r_4^2}=0$.\n"
@title "ISL 2011 G2 · Normalising four powers of a point"
@layer one [visible=true]
@layer two [visible=true]
@layer three [visible=true]
@layer four [visible=true]
@layer radii [visible=false]
@layer sides [visible=false]
@view power [layers=main,one,two,three,four,-radii,-sides] [ask="Each denominator is a power. For p₁(X) = O₁X² − r₁², which of the four vertices give zero, and which one cannot?"] [note="The circle with centre O₁ contains A₂, A₃, A₄, so the power vanishes there. Its value at A₁ is nonzero because the quadrilateral is non-cyclic. This single exceptional value makes division useful."]
@view normalise [layers=main,one,-two,-three,-four,radii,-sides] [ask="Only p₁(A₁) is nonzero. How could you rescale p₁ so its values on the four vertices are 1, 0, 0, 0 in order?"] [note="Use u₁(X) = p₁(X)/p₁(A₁). Apply the same rule at each vertex. The coefficient multiplying each power is now exactly one of the four reciprocals in the question."]
@view sum [layers=main,-one,two,-three,-four,-radii,sides] [ask="Each uᵢ is 1 on Aᵢ and 0 on the other three vertices. What do you get by adding all four functions at each vertex?"] [note="Exactly one summand survives, so the sum is 1 at every vertex. Subtract 1 to form a function F that vanishes at all four points. We will inspect its quadratic part."]
@view expand [layers=main,one,-two,three,-four,-radii,-sides] [ask="F = u₁ + u₂ + u₃ + u₄ − 1 vanishes at every vertex. If X = (x,y), what is the coefficient of x² + y² in F?"] [note="Each pᵢ = (x − aᵢ)² + (y − bᵢ)² − rᵢ² has leading part x² + y². Thus F = S(x² + y²) + bx + cy + d with S equal to the requested reciprocal sum."]
@view circleTest [layers=main,one,two,three,four,-radii,-sides] [ask="If F = S(x² + y²) + bx + cy + d and S ≠ 0, what would completing both squares say about the four vertices?"] [note="Divide by S and complete squares. F = 0 fixes the squared distance from (−b/(2S), −c/(2S)). Since there are four distinct zeros the radius is positive. This would be a circle through all four vertices, contradicting non-cyclicity. Hence S = 0."]
@view transfer [layers=main,one,two,-three,four,-radii,-sides] [ask="Thus the sum is zero. What stronger identity follows now that F is linear in x and y plus a constant?"] [note="It vanishes at three noncollinear points, so it is identically zero. Thus the four normalised powers sum to 1 at every point of the plane."]
# Four circumradii and opposite vertices

A_1 = (-4, -2)
A_2 = (3, -2)
A_3 = (5, 2)
A_4 = (-1, 4.5)
q = polygon(A_1, A_2, A_3, A_4)
w_1 = circumcircle(A_2, A_3, A_4) [color=teal, layers=one]
O_1 = center(w_1) [layers=one]
s_1 = segment(O_1, A_1) [color=teal, dash=dashed, layers=one]
w_2 = circumcircle(A_3, A_4, A_1) [color=blue, layers=two]
O_2 = center(w_2) [layers=two]
s_2 = segment(O_2, A_2) [color=blue, dash=dashed, layers=two]
w_3 = circumcircle(A_4, A_1, A_2) [color=orange, layers=three]
O_3 = center(w_3) [layers=three]
s_3 = segment(O_3, A_3) [color=orange, dash=dashed, layers=three]
w_4 = circumcircle(A_1, A_2, A_3) [color=purple, layers=four]
O_4 = center(w_4) [layers=four]
s_4 = segment(O_4, A_4) [color=purple, dash=dashed, layers=four]

ra = segment(O_1, A_2) [color=teal, layers=radii]
rb = segment(O_1, A_3) [color=teal, layers=radii]
rc = segment(O_1, A_4) [color=teal, layers=radii]

rx = segment(O_2, A_1) [color=blue, layers=sides]
ry = segment(O_2, A_3) [color=blue, layers=sides]
rz = segment(O_2, A_4) [color=blue, layers=sides]
