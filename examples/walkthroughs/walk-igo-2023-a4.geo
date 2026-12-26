@version 2
@writeup "## IGO 2023 Advanced P4\n\nLet $ABC$ be a triangle with bisectors $BE$ and $CF$ meet at $I$. Let $D$ be the projection of $I$ on the $BC$. Let $M$ and $N$ be the orthocenters of triangles $AIF$ and $AIE$, respectively. Lines $EM$ and $FN$ meet at $P$. Let $X$ be the midpoint of $BC$. Let $Y$ be the point lying on the line $AD$ such that $XY \\perp IP$. Prove that line $AI$ bisects the segment $XY$.\n"
@title "IGO 2023 Advanced P4 · An orthocenter calculation in bisector coordinates"
@layer contact [visible=false]
@layer midpoint [visible=false]
@layer altitudes [visible=false]
@layer meeting [visible=false]
@layer levels [visible=false]
@layer answer [visible=false]
@view start [layers=main,-contact,-midpoint,-altitudes,-meeting,-levels,-answer] [ask="Take A = (0,0) and I = (0,1). Let B = (−tb,b) and C = (tc,c). Why is this a useful choice?"] [note="The angle bisector is the vertical axis, so equal and opposite horizontal slopes use one positive parameter t. Bisection of XY by AI is now exactly the statement that the horizontal coordinates of X and Y sum to zero. Put k = 1/(1+t²)."]
@view contact [layers=main,contact,-midpoint,-altitudes,-meeting,-levels,-answer] [ask="Set s = b+c, v = bc and d = b−c. The foot of I on AB has height k. How do the tangencies imply s = v+k?"] [note="Lengths on either side ray are height changes divided by √k. Thus BD = (b−k)/√k, DC = (c−k)/√k, by equal tangent lengths. Squaring BC gives (s−2k)²/k = t²s²+d² = s²/k−4v. Cancelling yields s = v+k."]
@view predict [layers=main,contact,midpoint,-altitudes,-meeting,-levels,-answer] [ask="X = (−td/2,s/2). Where on AD would a point with abscissa td/2 have to lie?"] [note="By the division ratio, D = [(c−k)B+(b−k)C]/(s−2k) = (tkd,2v−ks)/(s−2k). The candidate Y therefore has height v/k−s/2. The vector XY should be (td,v/k−s) = (td,vt²−k). Here d ≠ 0, since in the symmetric case EM and FN would be the same horizontal line."]
@view orthocenters [layers=main,-contact,-midpoint,altitudes,-meeting,-levels,-answer] [ask="Write E = (te,e) and F = (−tf,f). Which coordinates of M and N follow immediately from the altitudes?"] [note="Lines FM and EN are horizontal, perpendicular to AI. The other altitudes give IM ⟂ AF and IN ⟂ AE. Thus M = ((f−1)/t,f), N = ((1−e)/t,e). From E on BI and F on CI we also have e = b/(2b−1) and f = c/(2c−1)."]
@view cross [layers=main,-contact,-midpoint,altitudes,meeting,-levels,-answer] [ask="At height y between the two horizontal lines, how do the x-coordinates on EM and NF compare?"] [note="At height e the difference, taking EM minus NF, is te−(1−e)/t = (e−k)/(kt). At height f it is (f−1)/t+tf = (f−k)/(kt). The difference is affine in y, even outside this strip, so it vanishes exactly at y = k. That is the height of P."]
@view horizontal [layers=main,-contact,-midpoint,-altitudes,meeting,levels,-answer] [ask="Interpolate on EM at height k. What does tPₓ equal after inserting e and f?"] [note="The interpolation gives tPₓ = [t²e(f−k)+(f−1)(k−e)]/(f−e) = [(t²−1)ef+k(e+f−1)]/(f−e). Clear (2b−1)(2c−1) to obtain [(t²−1)v+k(s−1)]/d. Now s = v+k reduces this to kt²(vt²−k)/d."]
@view match [layers=main,-contact,midpoint,-altitudes,-meeting,levels,-answer] [ask="Now P−I = (kt(vt²−k)/d,−kt²). Why does this identify the predicted Y?"] [note="Its dot product with (td,vt²−k) vanishes. Thus the predicted point lies on the prescribed perpendicular through X and on AD. The given intersection is unique, so it is Y."]
@view check [layers=main,-contact,-midpoint,-altitudes,-meeting,-levels,answer] [ask="What feature of our axes makes the last check only one-dimensional?"] [note="The predicted abscissas are −td/2 and td/2. Their average is zero, placing the midpoint on the vertical line AI without needing to compute its height."]
# Orthocenters of two triangles at the incenter

A = (-4, 7)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
E = intersect(line(B, I), segment(A, C))
F = intersect(line(C, I), segment(A, B))
be = segment(B, E) [color=teal]
cf = segment(C, F) [color=teal]
D = foot(I, B, C)
id = segment(I, D) [color=gray]
r = mark_right(I, D, B)
M = orthocenter(A, I, F)
N = orthocenter(A, I, E) [label_angle=120, label_dist=10]
em = segment(E, M) [color=blue]
fn = segment(F, N) [color=blue]
P = intersect(line(E, M), line(F, N))
X = midpoint(B, C)
ip = line(I, P) [color=gray, dash=dashed]
Y = intersect(line(A, D), perp(X, ip))
ay = segment(A, Y) [color=gray]
xy = segment(X, Y) [color=purple]
ai = line(A, I) [color=purple]

ib = segment(I, foot(I, A, B)) [color=orange, layers=contact]
ic = segment(I, foot(I, A, C)) [color=orange, layers=contact]
bd = segment(B, D) [color=teal, width=2, layers=contact]
dc = segment(D, C) [color=blue, width=2, layers=contact]

xx = segment(X, foot(X, A, I)) [color=orange, layers=midpoint]
yy = segment(Y, foot(Y, A, I)) [color=orange, layers=midpoint]

fm = segment(F, M) [color=orange, layers=altitudes]
en = segment(E, N) [color=orange, layers=altitudes]
im = segment(I, M) [color=purple, layers=altitudes]
inn = segment(I, N) [color=purple, layers=altitudes]

me = segment(M, E) [color=blue, width=2, layers=meeting]
nf = segment(N, F) [color=teal, width=2, layers=meeting]

level = perp(P, line(A, I)) [color=orange, dash=dashed, layers=levels]
pp = segment(P, foot(P, A, I)) [color=orange, width=2, layers=levels]

Z = midpoint(X, Y) [color=orange, layers=answer]
xz = segment(X, Z) [color=orange, width=3, layers=answer]
zy = segment(Z, Y) [color=teal, width=3, layers=answer]
