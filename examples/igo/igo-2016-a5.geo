@version 2
@writeup "## IGO 2016 Advanced P5\n\nDo there exist six points $X_1,X_2,Y_1, Y_2,Z_1,Z_2$ in the plane such that all of the triangles $X_iY_jZ_k$ are similar for $1\\leq i, j, k \\leq 2$?\n"
@title "IGO 2016 Advanced P5"
# Triangles formed by three pairs of points

# The six free points are a trial. Drag them. Use Layers to compare the eight choices of i, j and k.
X_1 = (-3, 3)
X_2 = (1, 5)
Y_1 = (5, 1)
Y_2 = (4, -3)
Z_1 = (-2, -4)
Z_2 = (-5, 0)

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
