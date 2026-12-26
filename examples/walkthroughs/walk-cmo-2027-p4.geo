@version 2
@writeup "## CMO 2027 P4\n\nIn quadrilateral $ABCD$, $AD\\parallel BC$, and the diagonals $AC$ and $BD$ intersect at $E$. Suppose there is a point $F$ inside $\\triangle EBC$ such that $F,B,A,E$ are concyclic and $F,C,D,E$ are concyclic. Extend $FE$ beyond $E$ to a point $G$ such that $AG\\parallel BD$. Given that $AE^2=EF\\cdot EG$, find all possible values of $\\frac{AD}{BC}$.\n\nPlease draw on the answer sheet the figure used in your solution.\n"
@title "CMO 2027 P4 · Eliminate the angle between the diagonals"
@layer sides [visible=true]
@layer cut [visible=false]
@layer split [visible=false]
@layer bluePath [visible=false]
@layer tealPath [visible=false]
@view ratio [layers=main,sides,-cut,-split,-bluePath,-tealPath] [ask="Write t = AD/BC. What does the intersection E of the diagonals tell us about two other ratios?"] [note="Triangles EAD and ECB are homothetic with centre E and signed factor −t. Thus EA/EC = ED/EB = t. This lets us express A and D without measuring the angle between the diagonals."]
@view transfer [layers=main,-sides,cut,-split,-bluePath,-tealPath] [ask="Let the parallel to EB through F meet EC at H. Can you replace EG in the given product by distances in the lower triangle?"] [note="Triangle EHF goes to EAG by a negative dilation. Hence EG/EF = EA/EH. Substituting into EA² = EF·EG gives EF² = EA·EH. This is a useful target because EF² also occurs in both circle equations."]
@view coordinates [layers=main,-sides,cut,split,-bluePath,-tealPath] [ask="Use the two diagonal directions as axes. Set E at zero, B = b, C = c and F = xb + yc. Which coefficient is EH/EC?"] [note="The perpendiculars are unnecessary. The parallelogram ELFH gives EL/EB = x and EH/EC = y, with x,y positive and x+y < 1. We want |F|² = ty|c|². Also A = −tc and D = −tb."]
@view linear [layers=main,-sides,-cut,-split,bluePath,-tealPath] [ask="A circle through the origin has equation |z|² = ℓ(z) with ℓ linear. What values of ℓ are forced by A and B?"] [note="Expanding |z−o|² = |o|² gives ℓ(z) = 2o·z. Since A = −tc, we have ℓ(c) = −t|c|². Also ℓ(b) = |b|². Evaluate at F to find |F|² = x|b|²−ty|c|²."]
@view subtract [layers=main,-sides,-cut,-split,-bluePath,tealPath] [ask="Write the second circle equation at F. What happens if we subtract instead of expanding |F|²?"] [note="Interchanging the roles gives |F|² = y|c|²−tx|b|². Subtraction gives (1+t)(x|b|²−y|c|²) = 0, hence x|b|² = y|c|². We never needed the mixed term involving the angle between the diagonals."]
@view finish [layers=main,sides,cut,split,-bluePath,-tealPath] [ask="You now have |F|² = (1−t)y|c|². Compare this with EA·EH. What can you cancel safely?"] [note="The given relation says |F|² = ty|c|². Since H is strictly between E and C, the common factor y|c|² is positive. Thus t = 1/2. A possible value still requires an example."]
@view construct [layers=main,sides,-cut,-split,bluePath,tealPath] [ask="Try perpendicular equal-length vectors b and c. With t = 1/2, could F = (b+c)/4 work? Where is G?"] [note="Yes. Both circle equations give |b|²/8, which equals |F|². Also x+y = 1/2, so F is interior. G = −2F lies beyond E with AG parallel to BD. Now EF·EG = 2|F|² = |b|²/4 = EA². Draw this symmetric case on the answer sheet."]
# Two circles through the intersection of the diagonals
# Source: https://competition.chenxi.cloud/pdf/math/2026-cmo.pdf#page=2
# 42nd CMO, held in November 2026. English translation from Chinese.

A = (-0.8, 4.8)
B = (-4, 0)
C = (4, 0)
D = translate(A, B, midpoint(B, C))
abcd = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
E = intersect(ac, bd)
u = circumcircle(B, A, E) [color=blue]
v = circumcircle(C, D, E) [color=teal]
F = intersect(u, v, other(E))
G = intersect(line(F, E), parallel(A, line(B, D))) [color=purple]
fg = segment(F, G) [color=purple, width=2]
ag = segment(A, G) [color=purple, width=2]

ad = segment(A, D) [color=orange, width=3, layers=sides]
bc = segment(B, C) [color=orange, width=3, layers=sides]

H = intersect(parallel(F, line(B, E)), line(E, C)) [color=teal, layers=cut]
fh = segment(F, H) [color=teal, layers=cut]
eh = segment(E, H) [color=orange, width=3, layers=cut]
ae = segment(A, E) [color=orange, width=3, layers=cut]

L = intersect(parallel(F, line(C, E)), line(E, B)) [color=blue, layers=split]
fl = segment(F, L) [color=blue, layers=split]
el = segment(E, L) [color=blue, width=3, layers=split]

bf = segment(B, F) [color=blue, layers=bluePath]
af = segment(A, F) [color=blue, layers=bluePath]

cf = segment(C, F) [color=teal, layers=tealPath]
df = segment(D, F) [color=teal, layers=tealPath]

claim AD ∥ BC
claim AG ∥ BD
claim FH ∥ EB
claim 2AD = BC
