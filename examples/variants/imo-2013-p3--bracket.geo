@version 2
@writeup "## IMO 2013 P3\n\nLet the excircle of triangle $ABC$ opposite the vertex $A$ be tangent to the side $BC$ at the point $A_1$. Define the points $B_1$ on $CA$ and $C_1$ on $AB$ analogously, using the excircles opposite $B$ and $C$, respectively. Suppose that the circumcentre of triangle $A_1B_1C_1$ lies on the circumcircle of triangle $ABC$. Prove that triangle $ABC$ is right-angled.\n\nThe excircle of triangle $ABC$ opposite the vertex $A$ is the circle that is tangent to the line segment $BC$, to the ray $AB$ beyond $B$, and to the ray $AC$ beyond $C$. The excircles opposite $B$ and $C$ are similarly defined.\n"
@title "IMO 2013 P3"
# Contact circle trial
# Bracket a sign change on UV on one side of BC. Check incidence after the numerical search.

@layer excircles [visible=false]
# U and V bracket a zero of the signed distance from K to (ABC).
# Keep the bracket on one side of BC with residuals of opposite signs.
# No right-angle condition enters the numerical solve.
command discrepancy(A, B, C)
  J = foot(excenter(A,B,C),B,C)
  K = foot(excenter(B,C,A),C,A)
  L = foot(excenter(C,A,B),A,B)
  T = circumcenter(J,K,L)
  O = circumcenter(A,B,C)
  result f = (dist(T,O)-dist(A,O))/dist(B,C)
end

command bisectRoot(U, V, B, C)
  g = discrepancy(U,B,C)
  t = 1/2
  h = 1/4
  repeat 36
    X = divide(U,V,t)
    f = 1000000*g*discrepancy(X,B,C)
    t = t+h*otherwise(f/sqrt(f*f),0)
    h = h/2
  end
  result A = divide(U,V,t)
end

B = (-4, 0)
C = (4, 0)
U = (2.4, 2) [color=gray, label_angle=310, label_dist=12]
V = (2.4, 5) [color=gray, label_angle=75, label_dist=12]
trial = segment(U,V) [color=gray, dash=dashed]
f_1 = discrepancy(U,B,C)
f_2 = discrepancy(V,B,C)
A = bisectRoot(U,V,B,C)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=blue]
J_1 = excenter(A, B, C) [layers=excircles]
J_2 = excenter(B, C, A) [layers=excircles]
J_3 = excenter(C, A, B) [layers=excircles]
A_1 = foot(J_1, B, C)
B_1 = foot(J_2, C, A)
C_1 = foot(J_3, A, B)
e_a = circle(J_1, A_1) [color=gray, layers=excircles]
e_b = circle(J_2, B_1) [color=gray, layers=excircles]
e_c = circle(J_3, C_1) [color=gray, layers=excircles]
u = polygon(A_1, B_1, C_1) [color=teal]
K = circumcenter(A_1, B_1, C_1) [color=purple]

residual = dist(K,center(w))-radius(w)
check = cos(angle(A,B,C))*cos(angle(B,C,A))*cos(angle(C,A,B))
claim K on w
claim A = divide(A,B,check) [name=right_angle]
