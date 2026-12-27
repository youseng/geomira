@version 2
@writeup "## ISL 2009 G7\n\nLet $ABC$ be a triangle with incenter $I$ and let $X$, $Y$ and $Z$ be the incenters of the triangles $BIC$, $CIA$ and $AIB$, respectively. Let the triangle $XYZ$ be equilateral.\n\nProve that $ABC$ is equilateral too.\n"
@title "ISL 2009 G7"
# Incentre trial
# Place T near the intended apex. A numerical iteration may fail. Check both inner side differences.

# T is a starting guess. Each numerical step uses only the two side
# differences of XYZ and their changes along the base and its normal.
# A poor guess can fail. Check both residuals before reading the angles.
command errors(A, B, C)
  I = incenter(A, B, C)
  X = incenter(B, I, C)
  Y = incenter(C, I, A)
  Z = incenter(A, I, B)
  result f = (dist(X,Y) - dist(Y,Z))/dist(B,C)
  result g = (dist(Y,Z) - dist(Z,X))/dist(B,C)
end

command seek(T, B, C)
  N = rotate(C,B,90)
  h = 1/100000
  D = divide(B,C,h)
  E = divide(B,N,h)
  A = T
  repeat 7
    f, g = errors(A,B,C)
    u, v = errors(translate(A,B,D), B, C)
    r, s = errors(translate(A,B,E), B, C)
    a = (u-f)/h
    b = (v-g)/h
    c = (r-f)/h
    d = (s-g)/h
    z = a*d - b*c
    x = (c*g-d*f)/z
    y = (b*f-a*g)/z
    A = translate(translate(A,B,divide(B,C,x)),B,divide(B,N,y))
  end
  result P = A
end

B = (-4, 0)
C = (4, 0)
T = (0.5, 5.2) [color=gray, label_dist=10, label_angle=180]
A = seek(T,B,C)
abc = polygon(A, B, C)
I = incenter(A, B, C)
s_1 = segment(A, I) [color=gray]
s_2 = segment(B, I) [color=gray]
s_3 = segment(C, I) [color=gray]
X = incenter(B, I, C)
Y = incenter(C, I, A)
Z = incenter(A, I, B)
q = polygon(X, Y, Z) [color=teal]

residual_1 = dist(X,Y) - dist(Y,Z)
residual_2 = dist(Y,Z) - dist(Z,X)
claim XY = YZ
claim YZ = ZX
claim ∠ABC = 60°
claim ∠BCA = 60°
