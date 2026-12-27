@version 2
@writeup "## Iran TST 2025 P12\n\nIn a scalene triangle $ABC$, points $X$ and $Y$ lie on $BC$ and $AC$, respectively, such that $BC\\perp XY$. Points $T$ and $Z$ are the reflections of $Y$ and $X$ with respect to the midpoints of sides $AC$ and $BC$, respectively. Point $P$ lies on $ZT$ such that the circumcenter of triangle $XZP$ coincides with the circumcenter of triangle $ABC$. Show that the nine-point circle of triangle $ABC$ passes through the midpoint of segment $XP$.\n"
@title "Iran TST 2025 P12 · A diameter through the base midpoint"
@layer fixed [visible=false]
@layer middle [visible=false]
@layer power [visible=false]
@layer base [visible=false]
@layer result [visible=false]
@view start [layers=main,-fixed,-middle,-power,-base,-result] [ask="Name the midpoint of XP H and that of BC N. Why does NH have the direction of ZT?"] [note="In triangle XZP, N and H bisect XZ and XP. Thus 2(H−N) = P−Z as vectors. The target circle passes through N. Look for the other end of its diameter through N."]
@view diameter [layers=main,fixed,middle,-power,-base,-result] [ask="Take N as origin, with B = (−1,0), C = (1,0), A = (a,h). If K is the orthocenter, where is the opposite end D?"] [note="The circumcenter O lies on the vertical axis. K = A−2O by the orthocenter vector formula, since A+B+C−2O has the required perpendiculars by equal radii. The nine-point center is (K+O)/2. Hence D = K+O. We need H·(H−K−O) = 0."]
@view chord [layers=main,fixed,middle,power,-base,-result] [ask="OH ⟂ XP by the chord midpoint property. Expand (H−O)·(H−X) = 0 using O·X = 0."] [note="This gives H·(H−O) = H·X. Our target simplifies to H·(X−K) = 0. It suffices that ZT ⟂ XK, which no longer involves P."]
@view reflect [layers=main,fixed,-middle,-power,base,-result] [ask="Let X = (x,0). Use the vertical XY and the reflection of Y to find T−Z."] [note="Since Y is on AC, Y = (x,h(1−x)/(1−a)). Then T = A+C−Y and Z = (−x,0), so T−Z = (a+1,h(x−a)/(1−a)). If a = 1, XY would lie on AC and X = C, handled separately."]
@view compare [layers=main,fixed,middle,-power,base,-result] [ask="K lies above or below the foot (a,0) on BC. Use BK ⟂ AC to compute its height. What cancels?"] [note="K = (a,(1−a²)/h). Dotting X−K with T−Z gives (x−a)(a+1)−(1−a²)(x−a)/(1−a) = 0. If a = 1 then X = C = K, and H·(X−K) already vanishes."]
@view return [layers=main,fixed,middle,power,-base,result] [ask="What does H·(H−D) = 0 mean, and why did taking N as origin save work?"] [note="It is the equation of the circle with diameter ND, including its endpoints. The origin choice made Z = −X and O·X = 0. Together these remove P from the only perpendicularity we had to establish."]
# Two reflections and the nine-point circle
# Source: https://www.scribd.com/document/1045360268/IRN-Booklet-2025

# Exam 2, problem 6.

# 2025 Team Selection Test, p. 18.

B = (-4, 0)
C = (4, 0)
A = (-2.25, 2.75) [label_angle=290]
abc = polygon(A, B, C)

X = on(segment(B, C), 11/16)
Y = intersect(perpendicular(X, line(B, C)), segment(A, C))
xy = segment(X, Y) [color=gray]
L = midpoint(A, B) [hidden]
M = midpoint(A, C) [hidden]
N = midpoint(B, C) [color=orange, label_angle=110, label_dist=5, layers=fixed]
T = reflect(Y, M)
Z = reflect(X, N)
zt = segment(Z, T) [color=teal]
O = circumcenter(A, B, C) [label="O", color=blue]
w = circle(O, A) [color=blue]
u = circle(O, X) [color=teal]
P = intersect(zt, u, other(Z))
xp = segment(X, P) [color=teal]
H = midpoint(X, P) [label="H", color=purple, label_angle=20, label_dist=6]
v = circumcircle(L, M, N) [color=purple, layers=result]

K = orthocenter(A, B, C) [color=orange, layers=fixed]

D = translate(K, N, O) [color=purple, label_angle=165, label_dist=16, layers=middle]
nd = segment(N, D) [color=purple, layers=middle]
nh = segment(N, H) [color=teal, layers=middle]
hd = segment(H, D) [color=teal, layers=middle]

oh = segment(O, H) [color=blue, layers=power]
ox = segment(O, X) [color=blue, layers=power]
op = segment(O, P) [color=blue, layers=power]

xk = segment(X, K) [color=orange, layers=base]
ak = segment(A, K) [color=gray, dash=dashed, layers=base]
bk = segment(B, K) [color=gray, dash=dashed, layers=base]
zt1 = line(Z, T) [color=teal, dash=dashed, layers=base]
