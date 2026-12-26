@version 2
@writeup "## China TST 2016 P12\n\nThe diagonals of a cyclic quadrilateral $ABCD$ intersect at $P$, and there exist a circle $\\Gamma$ tangent to the extensions of $AB,BC,AD,DC$ at $X,Y,Z,T$ respectively. Circle $\\Omega$ passes through points $A,B$, and is externally tangent to circle $\\Gamma$ at $S$. Prove that $SP\\perp ST$.\n"
@title "China TST 2016 P12 · Let the four contact points locate the diagonals"
@layer cyclic [visible=true]
@layer goal [visible=true]
@layer contacts [visible=false]
@layer tangents [visible=false]
@layer cross [visible=false]
@layer relation [visible=false]
@layer centres [visible=false]
@layer chord [visible=false]
@view target [layers=main,cyclic,goal,-contacts,-tangents,-cross,-relation,-centres,-chord] [ask="Let U be the antipode of T on Γ. Which incidence would immediately give the right angle?"] [note="It is enough to put S,P,U on one line. Parameterise Γ by the lines through X. Place X at (0,0), AB on the horizontal axis, and the centre of Γ at (0,1). Thus x²+y² = 2y."]
@view param [layers=main,-cyclic,-goal,contacts,-tangents,-cross,-relation,-centres,-chord] [ask="Set x = hy. Find the second point W(h), its tangent, and the chord through two parameters u and v."] [note="W(h) = 2(h,1)/(1+h²). Its tangent is 2hx+(1−h²)y = 2. The chord through W(u) and W(v) is (u+v)x+(1−uv)y = 2, by substitution. Write Z = W(u), Y = W(v), T = W(t)."]
@view vertices [layers=main,-cyclic,-goal,contacts,tangents,-cross,-relation,-centres,-chord] [ask="How do the vertices simplify in these coordinates? First find A and B, then intersect the tangents at Y and T."] [note="A = (1/u,0) and B = (1/v,0). Solving for C gives (v+t,2)/(1+vt). Swap u,v to get D. These denominators are nonzero as the vertices are finite."]
@view diags [layers=main,-cyclic,-goal,-contacts,-tangents,cross,-relation,-centres,-chord] [ask="The equation of AC is 2ux+(1+vt−uv−ut)y = 2. What do you get by subtracting and adding its partner BD?"] [note="Exchange u and v for BD. Subtracting gives x = ty at P, and adding gives (u+v)x+(1−uv)y = 2. Thus P is the intersection of XT and YZ. So far we have used only tangencies."]
@view cyclicity [layers=main,cyclic,-goal,-contacts,-tangents,cross,-relation,-centres,-chord] [ask="When the quadrilateral is cyclic, what angle do the two contact chords make? Use the heading −2 arctan h of the tangent at W(h)."] [note="The turn AB to AD equals the turn CB to CD modulo 180°. Hence arctan t equals arctan u + arctan v modulo 90°. The chords XT and YZ must be parallel or perpendicular. They are distinct lines through P. Thus they are perpendicular."]
@view product [layers=main,-cyclic,-goal,-contacts,-tangents,cross,relation,-centres,-chord] [ask="Put s = u+v. What equation follows from that perpendicularity? Why can you divide by t?"] [note="The direction (t,1) is normal to YZ, so s = t(1−uv). X is outside segment AB, making 1/u and 1/v of the same sign. Hence s ≠ 0 and t ≠ 0."]
@view external [layers=main,-cyclic,-goal,-contacts,-tangents,-cross,-relation,centres,-chord] [ask="Set a = 1/u and b = 1/v. Let Ω have centre (m,n) and radius ρ. Why does external tangency eliminate ρ²?"] [note="Here m = (a+b)/2. Subtract ρ² = (a−b)²/4+n² from (1+ρ)² = m²+(n−1)². It gives ρ+n = ab/2. Since S divides the line of centres, S = (m,ρ+n)/(1+ρ)."]
@view identify [layers=main,-cyclic,-goal,-contacts,-tangents,-cross,-relation,centres,chord] [ask="Read off the parameter of S. What is the parameter of U? How do we test P on SU?"] [note="The ratio x/y at S equals (a+b)/(ab) = s. The antipode U has parameter −1/t. Since s²+1−uv > 0, s ≠ −1/t. Thus SU has equation (s−1/t)x+(1+s/t)y = 2."]
@view cancel [layers=main,-cyclic,goal,-contacts,-tangents,cross,-relation,-centres,chord] [ask="At P substitute x = ty into the left side. Where does the cyclicity calculation enter?"] [note="We get sx+(s/t)y, which equals sx+(1−uv)y = 2 by cyclicity and the equation of YZ. So P lies on SU. As TU is a diameter, SP ⟂ ST."]
# A circle tangent to four extensions of a cyclic quadrilateral
# Source: https://artofproblemsolving.com/community/c6h1215108p6043311
# Test 2, Day 2, Problem 6.

O = (0, 0)
Γ = circle(O, 3) [color=blue, label="Γ"]
X = on(Γ, 181) [color=blue]
Y = on(Γ, 259) [color=blue]
T = on(Γ, 203) [color=blue]
Z = reflect(reflect(Y, line(O, midpoint(X, T))), O) [color=blue]
U = reflect(T, O) [color=orange]
g = tangent(X, Γ) [hidden]
h = tangent(Y, Γ) [hidden]
k = tangent(Z, Γ) [hidden]
l = tangent(T, Γ) [hidden]
A = intersect(g, k)
B = intersect(g, h)
C = intersect(h, l) [label_angle=105, label_dist=17]
D = intersect(k, l) [label_angle=320, label_dist=12]
p = polygon(A, B, C, D)
ω = circumcircle(A, B, C) [color=gray, dash=dashed, layers=cyclic]
bx = segment(B, X) [dash=dashed]
cy = segment(C, Y) [dash=dashed]
dz = segment(D, Z) [dash=dashed]
ct = segment(C, T) [dash=dashed]
ac = segment(A, C)
bd = segment(B, D)
P = intersect(ac, bd) [label_angle=285, label_dist=17]
r = dist(X, A) * dist(X, B) / (2 * dist(X, O) * dist(X, O))
H = translate(midpoint(A, B), X, homothety(O, X, r)) [hidden]
S = intersect(Γ, line(X, H), other(X)) [color=teal, label_angle=36]
Ω = circumcircle(A, B, S) [color=teal, label="Ω", label_angle=310, label_dist=10]
sp = segment(S, P) [color=purple, width=2, layers=goal]
st = segment(S, T) [color=purple, width=2, layers=goal]

xz = segment(X, Z) [color=orange, layers=contacts]
xy = segment(X, Y) [color=orange, layers=contacts]
xt1 = line(X, T) [color=orange, dash=dashed, layers=contacts]

a1 = line(A, B) [color=orange, layers=tangents]
b1 = line(B, C) [color=teal, layers=tangents]
c1 = line(C, D) [color=purple, layers=tangents]
d1 = line(D, A) [color=teal, layers=tangents]

xt = line(X, T) [color=orange, width=2, layers=cross]
yz = line(Y, Z) [color=purple, width=2, layers=cross]

right = mark_right(T, P, Y) [color=orange, layers=relation]

oo = segment(O, center(Ω)) [color=orange, width=2, layers=centres]
xs = segment(X, S) [color=purple, layers=centres]
oa = segment(O, X) [color=teal, layers=centres]

ut = segment(T, U) [color=orange, width=2, layers=chord]
su = line(S, U) [color=purple, layers=chord]

claim SP ⟂ ST
claim collinear(X, P, T)
claim collinear(Y, P, Z)
claim perpendicular(XT, YZ)
claim collinear(S, P, U)
