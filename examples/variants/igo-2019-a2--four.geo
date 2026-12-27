@version 2
@writeup "## IGO 2019 Advanced P2\n\nIs it true that in any convex $n$-gon with $n > 3$, there exists a vertex and a diagonal passing through this vertex such that the angles of this diagonal with both sides adjacent to this vertex are acute?\n"
@title "IGO 2019 Advanced P2"
# Four vertices
# Keep the polygon convex. Show one fan at a time in Layers. Compare left_AC and right_AC in Objects with 90°.

@layer diagonals [visible=true]
@layer fromB [visible=false]
@layer fromC [visible=false]
@layer fromD [visible=false]
A = (-3.77, -2.49)
B = (2.87, -3.11)
C = (3.77, 2.49)
D = (-2.87, 3.11)
p = polygon(A, B, C, D)
assume convex(A, B, C, D)

command splitAngles(P: point, V: point, Q: point, D: point)
  result left = angle(P, V, D)
  result right = angle(Q, V, D)
end

d_1 = segment(A, C) [color=teal, layers=diagonals,fromC]
left_AC, right_AC = splitAngles(D, A, B, C)

d_BD = segment(B, D) [color=teal, layers=fromB,fromD]
left_BD, right_BD = splitAngles(A, B, C, D)

left_CA, right_CA = splitAngles(B, C, D, A)

left_DB, right_DB = splitAngles(C, D, A, B)
