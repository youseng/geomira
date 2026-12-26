@version 2
@writeup "## Iran TST 2019 P16\n\nThe Euler circle of the acute-angled triangle $ABC$ is reflected with respect to the altitude from $A$ to $BC$ and intersected the circumcircle of the triangle $ABC$ at distinct points $X$ and $Y$ ($X\\ne Y$). Let $H$ be the orthocenter of triangle $ABC$. Prove that $AH$ is the external angle bisector of $\\angle XHY$.\n"
@title "Iran TST 2019 P16 · Combine a signed inversion with a reflection"
@layer midpoints [visible=false]
@layer center [visible=false]
@layer reflected [visible=false]
@layer chord [visible=false]
@layer axis [visible=false]
@layer result [visible=false]
@view start [layers=main,-midpoints,-center,-reflected,-chord,-axis,-result] [ask="Name the circumcircle Γ and the Euler circle ε. What dilation centered at H takes Γ to ε?"] [note="The dilation with factor 1/2 sends the vertices to the midpoints of AH, BH and CH. Those three points are on the nine-point circle, so this is ε. Call the original circumcenter O and radius R."]
@view power [layers=main,midpoints,-center,-reflected,-chord,-axis,-result] [ask="Let p be the power of H in Γ. What does the signed inversion Z ↦ H + p(Z−H)/HZ² do to a point Z of Γ?"] [note="It exchanges the two ends of every chord through H by the power relation. Since H is inside the acute triangle, p < 0, so it reverses each ray. Composing with the dilation gives a signed inversion with power p/2 that maps Γ to ε."]
@view reflection [layers=main,-midpoints,center,reflected,-chord,-axis,-result] [ask="Write σ for reflection across AH. What does the same signed inversion do to the reflected Euler circle σ(ε)?"] [note="The inversion is its own inverse and commutes with σ because H is fixed. It swaps Γ and ε, so it also swaps σ(Γ) and σ(ε). Their combined map, inversion followed by σ, exchanges Γ and σ(ε). It therefore permutes their intersection pair X,Y."]
@view fixed [layers=main,-midpoints,-center,-reflected,chord,-axis,-result] [ask="If that map fixed X, it would also fix Y. What would this force about the directions and lengths of HX,HY?"] [note="A fixed point must lie on the perpendicular to AH through H because signed inversion reverses its ray. Both distances would equal √(−p/2), so H would bisect chord XY. Then O lies on its perpendicular bisector AH, including the possibility O = H."]
@view exclude [layers=main,midpoints,center,-reflected,-chord,axis,-result] [ask="Why would O on AH make the assumed intersections impossible? Compare the two radii and the distance between centers."] [note="The Euler center N is the midpoint of OH. If O lies on AH then ε is unchanged by σ. But ON = OH/2 < R/2 and the Euler radius is R/2, so ε is strictly inside Γ. This contradicts the two intersections."]
@view external [layers=main,-midpoints,-center,-reflected,-chord,-axis,result] [ask="Thus inversion followed by reflection exchanges X and Y. How does the negative sign choose the external bisector?"] [note="The reflected ray HX points opposite to HY, so AH is the external bisector. More explicitly the unit vectors along HX and HY differ by a vector parallel to AH. They cannot be opposite on AH either, since there a common point would belong to both ε and Γ, contradicting strict containment."]
# Reflecting the Euler circle across an altitude
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 2, problem 4.

# 2019 Team Selection Test, p. 16.

B = (-4, 0)
C = (4, 0)
A = (-1.25, 4.75)
abc = polygon(A, B, C)

w = circumcircle(A, B, C) [color=gray]
H = orthocenter(A, B, C)
a = line(A, H) [color=purple]
D = midpoint(B, C) [hidden]
E = midpoint(A, C) [hidden]
F = midpoint(A, B) [hidden]
N = circumcenter(D, E, F) [color=orange, layers=axis]
u = circle(N, D) [color=teal, dash=dashed]
R = reflect(N, a) [hidden]
v = circle(R, radius(u)) [color=blue]
X = intersect(v, w, orient(+))
Y = intersect(v, w, other(X))
xh = segment(X, H) [color=blue]
yh = segment(Y, H) [color=blue]

U = midpoint(A, H) [color=teal, layers=midpoints]
V = midpoint(B, H) [color=teal, layers=midpoints]
W = midpoint(C, H) [color=teal, layers=midpoints]
bh = segment(B, H) [color=teal, layers=midpoints]
ch = segment(C, H) [color=teal, layers=midpoints]

O = circumcenter(A, B, C) [color=orange, layers=center]

Q = reflect(O, a) [label="O′", color=orange, layers=reflected]
w1 = circle(Q, A) [color=orange, dash=dashed, layers=reflected]

xy = segment(X, Y) [color=orange, layers=chord]
h1 = perpendicular(H, a) [color=orange, dash=dashed, layers=chord]

oh = segment(O, H) [color=orange, layers=axis]

X' = reflect(X, a) [color=orange, layers=result]
xx = segment(X, X') [color=orange, dash=dashed, layers=result]
yx = segment(Y, X') [color=orange, width=2, layers=result]
