@version 2
@writeup "## IGO 2016 Advanced P3\n\nLet $P$ be the intersection point of sides $AD$ and $BC$ of a convex quadrilateral $ABCD$. Suppose that $I_1$ and $I_2$ are the incenters of triangles $PAB$ and $PDC$, respectively. Let $O$ be the circumcenter of $PAB$, and $H$ the orthocenter of $PDC$. Show that the circumcircles of triangles $AI_1B$ and $DHC$ are tangent together if and only if the circumcircles of triangles $AOB$ and $DI_2C$ are tangent together.\n"
@title "IGO 2016 Advanced P3 · Exchange two tangencies using a circle parameter"
@layer bis [visible=false]
@layer given [visible=true]
@layer first [visible=false]
@layer second [visible=false]
@layer pair [visible=false]
@layer swap [visible=false]
@view read [layers=main,-bis,given,-first,-second,-pair,-swap] [ask="The triangles PAB and PDC share two rays. What data besides the chord endpoints would specify a circle through a pair?"] [note="Its power at P will be convenient. Take P as origin, with the internal bisector horizontal. Use rays e=(m,n), f=(m,−n), where m,n>0 and m²+n²=1. Put k=m²−n², the cosine of the angle at P. Work where the circles in the question exist, so k≠0."]
@view family [layers=main,bis,-given,-first,-second,-pair,-swap] [ask="For U=ae, V=bf write the circle as |X|²−2S·X+λab=0. What do the equations at U,V tell you about its centre S?"] [note="They give 2S·e=a+λb and 2S·f=b+λa. Hence S=((1+λ)p,(1−λ)q) with p=(a+b)/(4m), q=(a−b)/(4n). Write W=(p,q), the centre for λ=0, and W*=(p,−q). Thus S=W+λW*."]
@view incentres [layers=main,bis,-given,first,-second,-pair,-swap] [ask="Which parameter describes the circle through U,V and the incentre of PUV? Try λ=1."] [note="The centre is then (2p,0), on the bisector and on the original circle through P,U,V since its distance to W is |W|. It is the arc midpoint opposite P. Its distances to U,V and the incentre coincide by the exterior-angle theorem at the incentre. Thus both incentre circles use λ=1."]
@view special [layers=main,bis,-given,-first,second,-pair,-swap] [ask="For the circle through W itself, substitute W. For the orthocentre, reflect the original circle in UV. Which parameters result?"] [note="Writing h=2k, substitution gives λ(ab−2W·W*)=|W|². Expansion gives ab−2W·W*=h|W|², so λ=1/h. The orthocentre reflected in UV lies on the original circle. The reflected centre U+V−W is W+hW*, so the orthocentre circle uses λ=h."]
@view distance [layers=main,-bis,given,-first,-second,pair,-swap] [ask="The first pair uses (1,h), the second (1/h,1). For centres S,T, powers b₁,b₂ and radii r,s, how can we test contact?"] [note="The centre distance equals r+s or |r−s| exactly when (b₁+b₂−2S·T)²=4r²s², since b₁=|S|²−r² and similarly for b₂. Distinctness is automatic here. An incentre circle cuts both rays at the same two radial distances a,b, so cannot contain another chord with both endpoints strictly farther out or both strictly nearer."]
@view exchange [layers=main,-bis,-given,-first,second,-pair,swap] [ask="When passing from (1,h) to (1/h,1), why do both the power sum and the centre dot product divide by h?"] [note="The powers are λ times the fixed product of the two endpoint distances, so each divides by h. In each dot product the vertical term vanishes since one parameter is 1. The horizontal multiplier 2(1+h) becomes 2(1+1/h)."]
@view radii [layers=main,bis,given,-first,-second,pair,swap] [ask="What happens to the radius product? Try expressing the radius of a chord UV circle in terms of λ and UV."] [note="Use r²=|S|²−λab. Substitution gives r²=UV²(1−2kλ+λ²)/(4(1−k²)). Thus replacing h by 1/h divides its radius factor by |h|. The factor for λ=1 is unchanged, and both chord lengths still occur once."]
@view finish [layers=main,-bis,given,-first,-second,pair,swap] [ask="Both sides of the squared contact test divide by h². Why does this prove both implications, even for internal contact?"] [note="The scaling is reversible. The squared test included both centre-distance possibilities, so no assumption about the kind of contact was needed. The figure starts with a tangent pair to make the exchange visible. The argument used only that AD and BC meet at P."]
# Two pairs of circumcircles and their tangencies

P = (-5, -2)
A = (-0.1, -1)
B = (-1, 1.3)
I_1 = incenter(P, A, B) [label_angle=240, label_dist=17]
O = circumcenter(P, A, B)
u = circumcircle(A, I_1, B) [color=blue, layers=given]

# Start with the first tangency. Scale a trial triangle about P.
r = param(1.15, 1.6, 1.2)
U = homothety(B, P, r) [hidden]
aux = circumcircle(A, orthocenter(P, A, U), U) [hidden]
a = power(P, aux)
b = power(P, u)
s = radius(aux) + radius(u)
t = dist(center(aux), center(u))
c = (a + b + s * s - t * t) / 2
k = (c + sqrt(c * c - a * b)) / a
D = homothety(A, P, k)
C = homothety(U, P, k)
q = polygon(A, B, C, D)
s_1 = segment(P, A)
s_2 = segment(P, B)
H = orthocenter(P, D, C)
I_2 = incenter(P, D, C) [label_angle=75, label_dist=9]
v = circumcircle(D, H, C) [color=blue, layers=given]
w = circumcircle(A, O, B) [color=teal, dash=dashed, layers=swap]
z = circumcircle(D, I_2, C) [color=teal, dash=dashed, layers=swap]

bis = line(P, I_1) [color=purple, dash=dashed, layers=bis]
ab = segment(A, B) [color=orange, layers=bis]
dc = segment(D, C) [color=orange, layers=bis]

ja = segment(center(u), A) [color=blue, layers=first]
li = segment(center(z), I_2) [color=teal, layers=first]
u2 = circumcircle(A, I_1, B) [color=blue, layers=first]
z2 = circumcircle(D, I_2, C) [color=teal, layers=first]

oa = segment(O, A) [color=orange, layers=second]
ob = segment(O, B) [color=orange, layers=second]
hd = segment(H, D) [color=purple, layers=second]
hc = segment(H, C) [color=purple, layers=second]
w2 = circumcircle(A, O, B) [color=teal, layers=second]
v2 = circumcircle(D, H, C) [color=blue, layers=second]

blue = segment(center(u), center(v)) [color=blue, layers=pair]

green = segment(center(w), center(z)) [color=teal, layers=swap]
claim tangent(u, v)
claim tangent(w, z)
