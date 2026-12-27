@version 2
@writeup "## IGO 2023 Advanced P3\n\nWe have chosen a finite number of points, $A_1, A_2, \\ldots, A_n$ on the segment $S$ with length $L$. For each point $A_i$, let $c_i$ be a closed disk with center $A_i$ and radius less than or equal to $1$. Denote the union of $c_i$’s by $C$. Prove that the perimeter of $C$ is less than $4L+8$.\n"
@title "IGO 2023 Advanced P3"
# Four independent disks
# Drag the segment ends or any centre. Adjust the four radii and compare boundaryLength with bound in Objects.

X = (-3, 0) [label=""]
Y = (3, 0) [label=""]
S = segment(X, Y) [label="S", label_angle=270, label_dist=8]
L = dist(X, Y)
A_1 = on(S, 1/8)
A_2 = on(S, 3/8)
A_3 = on(S, 5/8)
A_4 = on(S, 7/8)
r_1 = param(0, 1, 0.9)
r_2 = param(0, 1, 0.85)
r_3 = param(0, 1, 1)
r_4 = param(0, 1, 0.7)
# At radius zero only the centre remains. The outline then retraces S.
outline_1 = otherwise(circle(A_1, r_1), S)
outline_2 = otherwise(circle(A_2, r_2), S)
outline_3 = otherwise(circle(A_3, r_3), S)
outline_4 = otherwise(circle(A_4, r_4), S)

command larger(x: number, y: number)
  result m = (x + y + sqrt((x - y) * (x - y))) / 2
end

# Measure the half-angle of disk P covered by disk Q, split by direction along S.
# h is the signed distance to their radical axis. With concentric circles,
# h = ±2 picks full or empty coverage, breaking ties by index to count a disk once.
command shade(X: point, Y: point, P: point, r: number, Q: point, s: number, tie: number)
  d = dist(P, Q)
  u = r - s
  h = otherwise((d*d + u*(r+s))/(2*d), 2*otherwise(u/sqrt(u*u), tie))
  v = r*r - h*h
  b = sqrt((v + sqrt(v*v))/2)
  T = translate(divide(X, Y, h), X, rotate(divide(X, Y, b), X, 90))
  a = otherwise(angle(Y, X, T), 0)
  x = dist(X, Q) - dist(X, P)
  east = otherwise(x / sqrt(x*x), tie)
  result left = a * (1-east) / 2
  result right = a * (1+east) / 2
end

# Covered arcs facing the same end of S are nested. Keep the largest on each side.
command exposed(l: number, m: number, n: number, a: number, b: number, c: number)
  west = larger(l, larger(m, n))
  east = larger(a, larger(b, c))
  result half = larger(0, 180 - west - east)
end

left_12, right_12 = shade(X, Y, A_1, r_1, A_2, r_2, 1)
left_13, right_13 = shade(X, Y, A_1, r_1, A_3, r_3, 1)
left_14, right_14 = shade(X, Y, A_1, r_1, A_4, r_4, 1)
half_1 = exposed(left_12, left_13, left_14, right_12, right_13, right_14)

left_21, right_21 = shade(X, Y, A_2, r_2, A_1, r_1, -1)
left_23, right_23 = shade(X, Y, A_2, r_2, A_3, r_3, 1)
left_24, right_24 = shade(X, Y, A_2, r_2, A_4, r_4, 1)
half_2 = exposed(left_21, left_23, left_24, right_21, right_23, right_24)

left_31, right_31 = shade(X, Y, A_3, r_3, A_1, r_1, -1)
left_32, right_32 = shade(X, Y, A_3, r_3, A_2, r_2, -1)
left_34, right_34 = shade(X, Y, A_3, r_3, A_4, r_4, 1)
half_3 = exposed(left_31, left_32, left_34, right_31, right_32, right_34)

left_41, right_41 = shade(X, Y, A_4, r_4, A_1, r_1, -1)
left_42, right_42 = shade(X, Y, A_4, r_4, A_2, r_2, -1)
left_43, right_43 = shade(X, Y, A_4, r_4, A_3, r_3, -1)
half_4 = exposed(left_41, left_42, left_43, right_41, right_42, right_43)

# Each half-angle is in degrees, so multiply by 2π/180 for both halves.
boundaryLength = (r_1*half_1 + r_2*half_2 + r_3*half_3 + r_4*half_4) * 3.141592653589793 / 90
bound = 4*L + 8
