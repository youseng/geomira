@version 2
@writeup "## BMO 2019 P3\n\nLet $ABC$ be an acute scalene triangle. Let $X$ and $Y$ be two distinct interior points of the segment $BC$ such that $\\angle CAX=\\angle YAB$. Suppose that:\n\n1) $K$ and $S$ are the feet of perpendiculars from $B$ to the lines $AX$ and $AY$ respectively;\n2) $T$ and $L$ are the feet of perpendiculars from $C$ to the lines $AX$ and $AY$ respectively. Prove that $KL$ and $ST$ intersect on the line $BC$.\n"
@title "BMO 2019 P3 · Pair the feet in bisector coordinates"
@layer axis [visible=false]
@layer one [visible=false]
@layer two [visible=false]
@layer cross [visible=false]
@layer base [visible=false]
@view start [layers=main,-axis,-one,-two,-cross,-base] [ask="Put A at the origin and the internal angle bisector on the positive x-axis. If B,C have arguments −θ,+θ, what about X,Y?"] [note="The given equality makes AX and AY symmetric about that axis. Use arguments φ and −φ respectively, allowing signed φ. Distinctness gives sin φ ≠ 0. Put c = AB, b = AC, p = cos(θ+φ) and q = cos(θ−φ)."]
@view feet [layers=main,axis,-one,-two,-cross,-base] [ask="Project onto AX and AY. Why do AK and AL use the same cosine, and AS and AT another?"] [note="The angles between AB,AX and between AC,AY both have magnitude θ+φ. Hence AK = cp and AL = bp. Similarly AS = cq and AT = bq. All feet lie on the positive rays since the triangle is acute."]
@view first [layers=main,axis,one,-two,-cross,-base] [ask="Set k = (c−b)/(c+b) and h = 2bc/(b+c). Check that KL has equation x/cos φ − ky/sin φ = hp."] [note="At K = cp(cos φ,sin φ), the left side is cp(1−k) = hp. At L = bp(cos φ,−sin φ), it is bp(1+k) = hp. These coefficients compensate for the unequal lengths b and c."]
@view second [layers=main,axis,-one,two,-cross,-base] [ask="ST has the opposite sign on the y-term. What are the equations of ST and BC?"] [note="At S,T the same substitutions give x/cos φ + ky/sin φ = hq. For B,C the arguments are −θ,+θ and the lengths are c,b, so BC has equation x/cos θ + ky/sin θ = h. The two cross-lines meet uniquely since k ≠ 0 and sin φ ≠ 0."]
@view meet [layers=main,axis,one,two,cross,-base] [ask="At the intersection P add and subtract the two equations. Use p+q = 2 cos θ cos φ and q−p = 2 sin θ sin φ."] [note="Addition yields x = h cos θ cos² φ. Subtraction gives ky = h sin θ sin² φ. These are exactly the two parts of the BC equation multiplied by complementary weights."]
@view finish [layers=main,-axis,one,two,cross,base] [ask="Substitute P into the line BC. What would fail in the excluded case b = c?"] [note="The result is h(cos² φ+sin² φ) = h. Thus P lies on BC. If b = c, the y-coefficients vanish and the two equations describe distinct parallel lines because p and q differ. This is why the side inequality matters."]
# Four perpendiculars to isogonal lines

A = (-0.7, 4.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
X = on(segment(B, C), 16/25)
Y = intersect(segment(B, C), reflect(line(A, X), bisector(B, A, C)))
K = foot(B, A, X)
S = foot(B, A, Y)
T = foot(C, A, X)
L = foot(C, A, Y)
x = segment(A, T) [color=purple]
y = segment(A, S) [color=purple]
a = segment(B, K) [color=gray]
b = segment(B, S) [color=gray]
c = segment(C, T) [color=gray]
e = segment(C, L) [color=gray]
P = intersect(line(K, L), line(S, T)) [color=purple, layers=cross]
p = line(K, L) [color=teal, layers=one]
q = line(S, T) [color=orange, layers=two]
r = line(B, C) [color=gray, dash=dashed, layers=base]

axis1 = bisector(B, A, C) [color=orange, dash=dashed, layers=axis]
second1 = perp(A, axis1) [color=gray, dash=dashed, layers=axis]

ak = segment(A, K) [color=blue, width=2, layers=one]
al = segment(A, L) [color=blue, width=2, layers=one]

as1 = segment(A, S) [color=orange, width=2, layers=two]
at1 = segment(A, T) [color=orange, width=2, layers=two]

proj = segment(P, foot(P, axis1)) [color=gray, dash=dashed, layers=cross]
