@version 2
@writeup "## ISL 2013 G6\n\nLet the excircle of the triangle $ABC$ lying opposite to $A$ touch its side $BC$ at the point $A_1$. Define the points $B_1$ and $C_1$ analogously. Suppose that the circumcentre of the triangle $A_1B_1C_1$ lies on the circumcircle of the triangle $ABC$.\n\nProve that the triangle $ABC$ is right-angled.\n"
@title "ISL 2013 G6"
# Contact circle trial
# Bracket a sign change on UV on one side of BC. Check incidence after the numerical search.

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
A_1 = foot(excenter(A, B, C), line(B, C))
B_1 = foot(excenter(B, C, A), line(C, A))
C_1 = foot(excenter(C, A, B), line(A, B))
u = polygon(A_1, B_1, C_1) [color=teal]
K = circumcenter(A_1, B_1, C_1) [color=purple]

residual = dist(K,center(w))-radius(w)
check = cos(angle(A,B,C))*cos(angle(B,C,A))*cos(angle(C,A,B))
claim K on w
claim A = divide(A,B,check) [name=right_angle]
