@version 2
@writeup "## China TST 2023 P19\n\nLet $A,B$ be two fixed points on the unit circle $\\omega$ with $\\sqrt{2}<AB<2$. Let $P$ be a moving point on $\\omega$ such that $\\triangle ABP$ is acute and $AP>AB>BP$. Let $H$ be the orthocenter of $\\triangle ABP$, and let $S$ be a point on the minor arc $AP$ such that $SH=AH$. Let $T$ be a point on the minor arc $AB$ such that $TB\\parallel AP$. Let lines $ST$ and $BP$ meet at $Q$. Prove that the circle with diameter $HQ$ passes through a fixed point.\n"
@title "China TST 2023 P19"
# A variable point on a unit circle and a diameter through the orthocenter
# Source: https://cdn.gaokzx.com/zixunzhan/202403/2c1e1679-a868-4b68-9cd1-6781b81e7bda.pdf#page=2
# Test 2, Day 3, Problem 19. English translation from Chinese.

# Keep S distinct from A and retain both minor-arc conditions while moving P alone.

O = (0, 0) [hidden]
ω = circle(O, 1) [color=blue]
A = on(ω, 28)
B = on(ω, 152)
P = on(ω, 244) [color=teal]
abc = polygon(A, B, P)
H = orthocenter(A, B, P)
S = reflect(A, line(O, H))
T = intersect(ω, parallel(B, line(A, P)), other(B))
Q = intersect(line(S, T), line(B, P)) [color=teal]
name = text(rotate(P, O, 45), "ω") [color=blue, label_angle=289, label_dist=15]
hs = segment(H, S) [color=teal, dash=dashed]
ha = segment(H, A) [color=teal, dash=dashed]
tb = segment(T, B)
sq = segment(S, Q)
bq = segment(B, Q)
hq = segment(H, Q) [color=purple]
γ = diameter_circle(H, Q) [color=purple]
