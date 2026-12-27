@version 2
@writeup "## APMO 2023 P3\n\nLet $ABCD$ be a parallelogram. Let $W, X, Y$, and $Z$ be points on sides $AB, BC, CD$, and $DA$, respectively, such that the incenters of triangles $AWZ, BXW, CYX$ and $DZY$ form a parallelogram. Prove that $WXYZ$ is a parallelogram.\n"
@title "APMO 2023 P3"
# Solve from the incenters
# Move W and X strictly inside their sides. The numerical search uses only the midpoint condition for the incenters. Check that Y and Z are interior and U coincides with V before checking the parallel lines.

A = (-3, 3)
# The distance from the corner to the incircle contact on either side.
command contact(r: number, s: number, c: number)
  result g = r*s*(1+c)/(r+s+sqrt((r-s)*(r-s)+2*r*s*(1-c)))
end

# Given one adjacent length and the contact distance, recover the other length.
command adjacent(r: number, g: number, c: number)
  result v = g*(r-g)/(r*(1+c)/2-g)
end

# Equal opposite contact distances express the two midpoint coordinates.
# First equate those at B and D to obtain CY as a function of AZ.
# Then bisect the increasing difference between the distances at A and C.
command difference(z: number, a: number, b: number, p: number, q: number, c: number, k: number)
  y = a-adjacent(b-z,k,-c)
  result f = 1000000000*(contact(p,z,c)-contact(y,b-q,c))/a
end

command refine(a: number, b: number, p: number, q: number, c: number, k: number, t: number, h: number)
  m = b-adjacent(a,k,-c)
  repeat 22
    f = difference(m*t,a,b,p,q,c,k)
    t = t-h*otherwise(f/sqrt(f*f),0)
    h = h/2
  end
  result v = t
end

B = (4, 3)
C = (3, -2) [label_angle=0]
D = translate(C, B, A)
q = polygon(A, B, C, D)
W = on(segment(A, B), 3/10) [label_angle=90]
X = on(segment(B, C), 3/5) [label_angle=0, label_dist=13]
a = dist(A, B)
b = dist(A, D)
c = cos(angle(B, A, D))
p = dist(A, W)
r_0 = dist(B, X)
k = contact(a-p, r_0, -c)
t_1 = refine(a, b, p, r_0, c, k, 1/2, 1/4)
t_2 = refine(a, b, p, r_0, c, k, t_1, 1/16777216)
z = (b-adjacent(a, k, -c))*t_2
y = a-adjacent(b-z, k, -c)
Y = divide(C, D, y/a) [label_angle=90]
Z = divide(A, D, z/b)
r = polygon(W, X, Y, Z) [color=purple]
I_1 = incenter(A, W, Z)
I_2 = incenter(B, X, W)
I_3 = incenter(C, Y, X) [label_angle=45]
I_4 = incenter(D, Z, Y)
u = polygon(I_1, I_2, I_3, I_4) [color=teal]
U = midpoint(I_1, I_3) [hidden]
V = midpoint(I_2, I_4) [hidden]

claim U = V
claim WX ∥ ZY
claim XY ∥ WZ
