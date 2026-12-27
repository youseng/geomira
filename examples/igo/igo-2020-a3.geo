@version 2
@writeup "## IGO 2020 Advanced P3\n\nAssume three circles mutually outside each other with the property that every line separating two of them have intersection with the interior of the third one. Prove that the sum of pairwise distances between their centers is at most $2\\sqrt{2}$ times the sum of their radii. (A line separates two circles, whenever the circles do not have intersection with the line and are on different sides of it.) Note. Weaker results with $2\\sqrt{2}$ replaced by some other $c$ may be awarded points depending on the value of $c>2\\sqrt{2}$.\n"
@title "IGO 2020 Advanced P3"
# Three disjoint circles and a separating line

# Show radii to move U, V and W. Keep the disks strictly separated. With these disks, all three segment checks must hold to meet the condition on every separating line.
@layer radii [visible=false]
A = (-2.2, 0)
B = (2.1, 0)
C = (-0.14651162790697736, 3.5486878568956652)
U = on(ray(A, translate(A, (0, 0), (-1, 0))), 2) [color=orange, layers=radii]
V = on(ray(B, translate(B, (0, 0), (1, 0))), 2.1) [color=orange, layers=radii]
W = on(ray(C, translate(C, (0, 0), (0, 1))), 1.9) [color=orange, layers=radii]
u = circle(A, U) [color=blue]
v = circle(B, V) [color=teal]
w = circle(C, W) [color=purple]
abc = polygon(A, B, C) [color=gray, dash=dashed]
D = divide(A, B, (dist(A, B) + radius(u) - radius(v)) / (2 * dist(A, B))) [hidden]
E = rotate(B, D, 90) [hidden]
l = line(D, E)

# Distances between the contacts on opposite-side and same-side common tangents.
command tangentLengths(a: circle, b: circle)
  d = dist(center(a), center(b))
  p = radius(a) + radius(b)
  q = radius(a) - radius(b)
  result t = sqrt((d - p) * (d + p))
  result e = sqrt((d - q) * (d + q))
end
t_1, e_1 = tangentLengths(v, w)
t_2, e_2 = tangentLengths(w, u)
t_3, e_3 = tangentLengths(u, v)

# For strictly separated disks the three tests below characterize the premise
# for all separating lines. Each length sum tests membership of a segment.
X = divide(B, C, (t_2 + t_3) / e_1) [hidden]
Y = divide(C, A, (t_3 + t_1) / e_2) [hidden]
Z = divide(A, B, (t_1 + t_2) / e_3) [hidden]
claim BX + XC = BC
claim CY + YA = CA
claim AZ + ZB = AB
