@version 2
@writeup "## APMO 2024 P1\n\nLet $ABC$ be an acute triangle. Let $D$ be a point on side $AB$ and $E$ be a point on side $AC$ such that lines $BC$ and $DE$ are parallel. Let $X$ be an interior point of $BCED$. Suppose rays $DX$ and $EX$ meet side $BC$ at points $P$ and $Q$, respectively such that both $P$ and $Q$ lie between $B$ and $C$. Suppose that the circumcircles of triangles $BQX$ and $CPX$ intersect at a point $Y \\neq X$. Prove that points $A, X$, and $Y$ are collinear.\n"
@title "APMO 2024 P1 · Two centres, two opposite directions"
@layer base [visible=false]
@layer cut [visible=false]
@layer cross [visible=false]
@layer goal [visible=false]
@view radical [layers=main,-base,-cut,-cross,-goal] [ask="Mark U = AX ∩ BC. Why would equal powers of U in the two circles finish the problem?"] [note="The circles already meet at X and Y. Their radical axis is XY, so another point U of equal powers on line AX identifies that line. Write the powers along BC."]
@view products [layers=main,base,-cut,-cross,-goal] [ask="The two products are UB · UQ and UC · UP in absolute value. Which ratio must be preserved?"] [note="We need UB/UC = UP/UQ. The lines from A through B and C meet DE in D and E, suggesting a way to transport one ratio to DE."]
@view first [layers=main,base,cut,-cross,-goal] [ask="Call F = AX ∩ DE. Which relation between triangles ADE and ABC gives UB/UC = FD/FE?"] [note="A dilation centred at A maps D,F,E to B,U,C respectively. As X is inside the trapezoid, F lies between D and E and U lies between B and C. Now use the other centre X."]
@view second [layers=main,base,cut,cross,-goal] [ask="The dilation centred at X that takes DE onto BC has negative ratio. Where do D, F and E go, in that order?"] [note="They go to P,U,Q. Thus U lies between P and Q and FD/FE = UP/UQ. This reversal of order explains why UB pairs with UQ in the power equation."]
@view finish [layers=main,base,-cut,cross,goal] [ask="UB · UQ = UC · UP. Why do the directed powers have the same sign, and what is the resulting line?"] [note="The order is B,Q,U,P,C along BC, since the two rays cross inside the strip. Both powers are positive. Consequently U lies on the common chord line XY. With A,X,U collinear and U distinct from X, A,X,Y are collinear."]
# Two rays across a trapezoid

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(A, B), 2/5)
E = intersect(parallel(D, line(B, C)), segment(A, C))
s_1 = segment(D, E)
X = (1/5, 7/5)
P = intersect(ray(D, X), segment(B, C))
Q = intersect(ray(E, X), segment(B, C))
s_2 = segment(D, P) [color=gray]
s_3 = segment(E, Q) [color=gray]
u = circumcircle(B, Q, X) [color=teal]
v = circumcircle(C, P, X) [color=blue]
Y = intersect(u, v, other(X))
g = line(A, X) [color=purple, layers=goal]

U = intersect(line(A, X), line(B, C)) [color=orange, layers=base]
au = segment(A, U) [color=orange, layers=base]

F = intersect(line(A, X), line(D, E)) [color=teal, layers=cut]
df = segment(D, F) [color=teal, layers=cut]
fe = segment(F, E) [color=blue, layers=cut]

xp = segment(X, P) [color=teal, layers=cross]
xq = segment(X, Q) [color=blue, layers=cross]

claim collinear(A, X, U)
claim collinear(D, X, P)
claim collinear(E, X, Q)
claim collinear(A, X, Y)
