@version 2
@writeup "## IGO 2015 Advanced P3\n\nLet $H$ be the orthocenter of the triangle $ABC$. Let $l_1$ and $l_2$ be two lines passing through $H$ and perpendicular to each other. $l_1$ intersects $BC$ and extension of $AB$ at $D$ and $Z$ respectively, and $l_2$ intersects $BC$ and extension of $AC$ at $E$ and $X$ respectively. Let $Y$ be a point such that $YD \\parallel AC$ and $YE \\parallel AB$. Prove that $X, Y, Z$ are collinear.\n"
@title "IGO 2015 Advanced P3 · Use the two perpendicular lines as axes"
@layer altitudes [visible=false]
@layer normals [visible=false]
@layer axis [visible=false]
@layer target [visible=false]
@view read [layers=main,-altitudes,-normals,-axis,-target] [ask="Which origin and axes make both the orthocentre and the target line easy to express?"] [note="Put H at the origin with the first axis along ℓ₁ and the second along ℓ₂. Then Z=(z,0) and X=(0,x). Write B=(b,h), C=(c,k), D=(d,0), E=(0,e). Coordinates may be signed."]
@view altitudes [layers=main,altitudes,-normals,-axis,-target] [ask="AB is perpendicular to HC. Dot both B and Z with C. What number do you get, and what does AC ⟂ HB give?"] [note="The common value is m=bc+hk=cz since B and Z lie on AB. Similarly AC gives m=hx. Consequently the intercepts Z and X both satisfy cu+hv=m for a variable point (u,v)."]
@view target [layers=main,altitudes,-normals,-axis,target] [ask="Thus XZ has equation cu+hv=m. If Y=(u,v), how do its two parallel lines translate into dot products?"] [note="YD is parallel to AC and hence perpendicular to HB. This gives bu+hv=bd. Likewise YE is perpendicular to HC, so cu+kv=ke. The two equations almost give the one we want."]
@view weights [layers=main,-altitudes,normals,-axis,-target] [ask="To combine bu+hv=bd and cu+kv=ke into cu+hv=bc+hk, what multipliers make the right side work?"] [note="Try c/d and h/e. They produce bc and hk, exactly the required right side. The new first coefficient is c(b/d+h/e) and the second is h(c/d+k/e)."]
@view intercepts [layers=main,-altitudes,-normals,axis,-target] [ask="The two brackets b/d+h/e and c/d+k/e look familiar. What is the intercept equation of BC?"] [note="Because D and E lie on the axes, the equation is u/d+v/e=1. Both B and C lie on it, so both brackets equal 1. This proves cu+hv=bc+hk for Y."]
@view finish [layers=main,-altitudes,-normals,axis,target] [ask="Y satisfies the equation of XZ. What would break in this calculation if the chosen axes were oblique?"] [note="For oblique coordinates a dot product has extra mixed terms. It is precisely ℓ₁ ⟂ ℓ₂ that removes them. The intercept calculation assumes distinct intersections. For a right angle at A, H=X=Z=A, and for H=B or C we get D=E=Y=H with one of Z,X also H, whenever these intersections are defined."]
# Two perpendicular lines through the orthocenter

A = (-0.7, 8.9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
D = on(segment(B, C), 23/100)
l_1 = line(H, D) [color=blue, label="ℓ₁", label_angle=345, label_dist=8]
l_2 = perp(H, l_1) [color=teal, label="ℓ₂"]
Z = intersect(l_1, line(A, B))
E = intersect(l_2, segment(B, C))
X = intersect(l_2, line(A, C))
r = mark_right(D, H, E)
s_1 = segment(B, Z)
s_2 = segment(C, X)
Y = intersect(parallel(D, line(A, C)), parallel(E, line(A, B)))
s_3 = segment(Y, D) [color=gray]
s_4 = segment(Y, E) [color=gray]
s_5 = segment(Z, X) [color=purple, layers=target]

bh = line(B, H) [color=orange, dash=dashed, layers=altitudes]
ch = line(C, H) [color=purple, dash=dashed, layers=altitudes]
claim perpendicular(bh, line(A, C))
claim perpendicular(ch, line(A, B))

n1 = segment(H, B) [color=orange, layers=normals]
n2 = segment(H, C) [color=purple, layers=normals]
dy = segment(D, Y) [color=orange, layers=normals]
ey = segment(E, Y) [color=purple, layers=normals]

de = segment(D, E) [color=orange, layers=axis]
hd = segment(H, D) [color=blue, layers=axis]
he = segment(H, E) [color=teal, layers=axis]

claim collinear(X, Y, Z)
