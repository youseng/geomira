@version 2
@writeup "## USA TSTST 2019 P9\n\nLet $ABC$ be a triangle with incenter $I$. Points $K$ and $L$ are chosen on segment $BC$ such that the incircles of $\\triangle ABK$ and $\\triangle ABL$ are tangent at $P$, and the incircles of $\\triangle ACK$ and $\\triangle ACL$ are tangent at $Q$. Prove that $IP=IQ$.\n"
@title "USA TSTST 2019 P9"
# Two pairs of tangent incircles on a common base
# Source: https://web.evanchen.cc/exams/TSTST-2019.pdf

# Keep K and L strictly on BC and both incircle pairs externally tangent.

A = (-0.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
a = dist(B, C)
b = dist(A, C)
c = dist(A, B)
s = (a+b+c)/2
y = s-b
z = s-c
α = sin(angle(C, B, A)/2)
β = sin(angle(A, C, B)/2)
u_1 = (1-α)/(1+α)
v_1 = (1-β)/(1+β)
h = a/s
d = h*u_1*(1-v_1)
e = 1+h*u_1-v_1*(u_1+h)
f = 1-v_1
p = (e-sqrt(e*e-4*d*f))/(2*d)
q = (1-u_1*p)/(1-h*u_1*p)
K = divide(B, C, (z+y*u_1*p-z*q)/a)
L = divide(B, C, (z+y*p-z*v_1*q)/a)
ak = segment(A, K)
al = segment(A, L)
u = incircle(A, B, K) [color=blue]
v = incircle(A, B, L) [color=blue]
w = incircle(A, C, K) [color=teal]
r = incircle(A, C, L) [color=teal]
P = insimilicenter(u, v)
Q = insimilicenter(w, r)
ip = segment(I, P) [color=purple]
iq = segment(I, Q) [color=purple]

claim IP = IQ
