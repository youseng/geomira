@version 2
@writeup "## IGO 2016 Advanced P5\n\nDo there exist six points $X_1,X_2,Y_1, Y_2,Z_1,Z_2$ in the plane such that all of the triangles $X_iY_jZ_k$ are similar for $1\\leq i, j, k \\leq 2$?\n"
@title "IGO 2016 Advanced P5"
# Comparison configuration
# Drag Y₂ and Z₂ apart and use Layers to compare the eight triangles. Check their side lengths in sorted order.

Y_2 = (-5, 0)
Z_2 = (5, 0)
# In units of the base, intersect y=x² with x²+y²=x to get q³+q=1.
R = rotate(Z_2, Y_2, 90) [hidden]
F = divide(Y_2, R, 1/4) [hidden]
g = parallel(divide(Y_2, R, -1/4), line(Y_2, Z_2)) [hidden]
par = parabola(F, g) [hidden]
Q = intersect(par, diameter_circle(Y_2, Z_2), near(Z_2)) [hidden]
d = dist(Y_2, Z_2)
q = dist(Y_2, foot(Q, Y_2, Z_2)) / d
s = q * q
t = q * s
X_1 = intersect(circle(Y_2, q*d), circle(Z_2, sqrt(t)*d), orient(+))
X_2 = reflect(X_1, midpoint(Y_2, Z_2))
Z_1 = translate(divide(Y_2, X_1, t), Y_2, divide(Y_2, X_2, s))
Y_1 = translate(Z_1, Y_2, X_2)

@layer tri111 [visible=true]
q_111 = polygon(X_1, Y_1, Z_1) [color=blue, layers=tri111]

@layer tri112 [visible=false]
q_112 = polygon(X_1, Y_1, Z_2) [color=blue, layers=tri112]

@layer tri121 [visible=false]
q_121 = polygon(X_1, Y_2, Z_1) [color=blue, layers=tri121]

@layer tri122 [visible=false]
q_122 = polygon(X_1, Y_2, Z_2) [color=blue, layers=tri122]

@layer tri211 [visible=false]
q_211 = polygon(X_2, Y_1, Z_1) [color=teal, layers=tri211]

@layer tri212 [visible=false]
q_212 = polygon(X_2, Y_1, Z_2) [color=teal, layers=tri212]

@layer tri221 [visible=false]
q_221 = polygon(X_2, Y_2, Z_1) [color=teal, layers=tri221]

@layer tri222 [visible=true]
q_222 = polygon(X_2, Y_2, Z_2) [color=teal, layers=tri222]

claim similar(X_1, Z_2, Y_2, Z_1, X_1, Y_1)
claim similar(X_1, Z_2, Y_2, Z_2, Y_1, X_1)
claim similar(X_1, Z_2, Y_2, Z_1, Y_2, X_1)
claim similar(X_1, Z_2, Y_2, X_2, Z_1, Y_1)
claim similar(X_1, Z_2, Y_2, Y_1, X_2, Z_2)
claim similar(X_1, Z_2, Y_2, Z_1, X_2, Y_2)
claim similar(X_1, Z_2, Y_2, X_2, Y_2, Z_2)
