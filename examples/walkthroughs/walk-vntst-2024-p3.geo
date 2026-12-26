@version 2
@writeup "## Vietnam TST 2024 P3\n\nLet $ABC$ be an acute scalene triangle. Incircle of $ABC$ touches $BC,CA,AB$ at $D,E,F$ respectively. Let $X,Y,Z$ be feet the altitudes of from $A,B,C$ to the sides $BC,CA,AB$ respectively. Let $A',B',C'$ be the reflections of $X,Y,Z$ in $EF,FD,DE$ respectively. Prove that triangles $ABC$ and $A'B'C'$ are similar.\n"
@title "Vietnam TST 2024 P3 · Turn three reflections into one complex similarity"
@layer feet [visible=true]
@layer all [visible=false]
@layer first [visible=false]
@layer chord [visible=false]
@layer sides [visible=false]
@view read [layers=main,feet,-all,-first,-chord,-sides] [ask="Use the unit incircle about I. If d,e,f are the contact points, how do the tangents at e,f determine a?"] [note="A tangent at a unit point e has equation z+e²z̄=2e. Subtracting the equations for e and f gives ā=2/(e+f), hence a=2ef/(e+f). The denominators are nonzero because the tangents meet."]
@view foot [layers=main,feet,-all,first,-chord,-sides] [ask="The tangent at d has reflection z↦2d−d²z̄. How does averaging with a give the altitude foot x?"] [note="The foot X is the midpoint of A and its reflection in BC. Thus x=(a+2d−d²ā)/2=d+(ef−d²)/(e+f), and x̄=1/d+(d²−ef)/(d²(e+f))."]
@view image [layers=main,-feet,-all,first,chord,-sides] [ask="The line EF reflects z to e+f−efz̄. With p=d+e+f, q=de+ef+fd, r=def, can you simplify a′?"] [note="The formula fixes e and f and reverses orientation. Substituting x̄ gives d²(e+f)a′=d²e²+d²f²+e²f²−r(e+f−d)=q²−3pr+2rd. Collect the invariant part as k=q²−3pr."]
@view factor [layers=main,-feet,-all,-first,chord,-sides] [ask="Thus a′=a+ka/(2rd). How does 2r/a=d(e+f)=q−r/d help express a′ using only a and symmetric coefficients?"] [note="Multiplying by a/r gives a/d=(q/r)a−2. Therefore a′=(1+kq/(2r²))a−k/r. The same formula sends b to b′ and c to c′ because its coefficients are symmetric."]
@view similar [layers=main,-feet,all,-first,-chord,-sides] [ask="All vertices use z↦λz−k/r with λ=1+kq/(2r²). What transformation is this when λ≠0?"] [note="Multiplication by λ rotates and scales, and the constant term translates. Thus the triangles are directly similar provided λ is nonzero. Compare the corresponding sides in the picture."]
@view check [layers=main,-feet,all,-first,-chord,sides] [ask="Could λ vanish? Rotate the diagram to make p real, using q=r p̄. What would a zero multiplier imply about d,e,f?"] [note="For p=0 we have λ=1. Otherwise λ=0 gives 2−3p²+rp³=0, forcing r real. Then q is real too. The roots d,e,f of z³−pz²+qz−r are closed under conjugation. Their tangents would form a reflection-symmetric triangle ABC, impossible for a scalene triangle."]
# Reflections of three altitude feet
# Source: https://artofproblemsolving.com/community/c6h3285661p30272916

B = (-4, 0)
C = (4, 0)
A = (-1.75, 4.125)
abc = polygon(A, B, C)

I = incenter(A, B, C)
i = incircle(A, B, C) [color=teal]
D = foot(I, line(B, C))
E = foot(I, line(C, A))
F = foot(I, line(A, B))

def = polygon(D, E, F) [color=teal]
X = foot(A, line(B, C)) [label_angle=225]
Y = foot(B, line(C, A)) [label_angle=60, label_dist=17]
Z = foot(C, line(A, B)) [label_angle=120]
ax = segment(A, X) [color=gray, layers=feet]
by = segment(B, Y) [color=gray, layers=feet]
cz = segment(C, Z) [color=gray, layers=feet]
A' = reflect(X, line(E, F))
B' = reflect(Y, line(F, D))
C' = reflect(Z, line(D, E))
xa = segment(X, A') [color=blue, dash=dashed, layers=all]
yb = segment(Y, B') [color=blue, dash=dashed, layers=all]
zc = segment(Z, C') [color=blue, dash=dashed, layers=all]
image = polygon(A', B', C') [color=purple, layers=all]

U = reflect(A, line(B, C)) [color=orange, layers=first]
au = segment(A, U) [color=orange, layers=first]
claim AX = XU

ef = segment(E, F) [color=orange, layers=chord]
xa2 = segment(X, A') [color=blue, layers=chord]
claim angle(A, B, C) = angle(A', B', C')
claim angle(B, C, A) = angle(B', C', A')

ab = segment(A, B) [color=orange, layers=sides]
ab2 = segment(A', B') [color=orange, layers=sides]
