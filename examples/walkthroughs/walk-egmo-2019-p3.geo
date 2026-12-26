@version 2
@writeup "## EGMO 2019 P3\n\nLet $ABC$ be a triangle such that $\\angle CAB>\\angle ABC$, and let $I$ be its incentre. Let $D$ be the point on segment $BC$ such that $\\angle CAD=\\angle ABC$. Let $\\omega$ be the circle tangent to $AC$ at $A$ and passing through $I$. Let $X$ be the second point of intersection of $\\omega$ and the circumcircle of $ABC$. Prove that the angle bisectors of $\\angle DAB$ and $\\angle CXB$ intersect at a point on line $BC$.\n"
@title "EGMO 2019 P3 · A reflected point and an arc midpoint"
@layer first [visible=false]
@layer middle [visible=false]
@layer reflect [visible=false]
@layer secant [visible=false]
@layer meets [visible=false]
@layer answer [visible=false]
@view step_1 [layers=main,-first,-middle,-reflect,-secant,-meets,-answer] [ask="Let the bisector of DAB meet BC at P. Which similar triangles can turn BP/PD = AB/AD into a length on BC?"] [note="We have ∠CAD = ∠CBA and ∠ACD = ∠BCA. Thus CAD and CBA are similar. Put a = BC and b = CA. Then AD/AB = b/a and CD = b²/a. The given angle inequality ensures b < a."]
@view step_2 [layers=main,first,-middle,-reflect,-secant,-meets,-answer] [ask="We have BP/PD = a/b and BD = a − b²/a. Why is P the reflection of A across CI?"] [note="BP = a·BD/(a + b) = a − b, so CP = b = CA. The internal bisector at C therefore reflects A to P. In particular it reflects the line IA to IP. We now want a point on the circumcircle that makes the direction of IP useful."]
@view step_3 [layers=main,first,middle,-reflect,-secant,-meets,-answer] [ask="Let M be the midpoint of the arc BC away from A. Why is MI = MC = MB?"] [note="AM bisects BAC, so A,I,M are collinear in that order. The exterior angle MIC of AIC equals (A + C)/2. Also ∠ICM = C/2 + ∠BCM = (C + A)/2 by chord BM. Thus MI = MC, and MC = MB by the arc choice."]
@view step_4 [layers=main,first,middle,reflect,-secant,-meets,-answer] [ask="The equal base angles of MIC give IP ∥ CM by reflection in CI. What does the circle centred at M through I tell us about P?"] [note="The reflection of line MI in CI is parallel to CM because ∠MIC = ∠ICM. This image is IP. Now let Y be the second intersection of MP with the circumcircle of ABC. We expect Y to be X. Since MB = MC = MI, power at P gives MI² − MP² = PB·PC = PM·PY."]
@view step_5 [layers=main,first,middle,-reflect,secant,-meets,-answer] [ask="As M,P,Y are in that order, MI² = MP·MY. Which angle at Y does this determine?"] [note="The common ray at M and MP/MI = MI/MY give opposite similarity of MIP and MYI. Thus ∠MYI = ∠PIM = ∠CMI in directed angles modulo 180°, using IP ∥ CM. These directions make the tangency at A accessible."]
@view step_6 [layers=main,first,middle,-reflect,-secant,meets,-answer] [ask="We know ∠MYI = ∠CMI. Add ∠AYM = ∠ACM. Which tangent condition does the resulting angle express?"] [note="The sum gives ∠AYI = ∠ACM + ∠CMI = ∠CAI since M,I,A are collinear. Thus AC is tangent at A to the circle through A,Y,I. This is ω, so Y = X. Here Y differs from A, since otherwise AP would bisect both DAB and CAB, impossible for D strictly between B and C."]
@view step_7 [layers=main,first,middle,-reflect,-secant,-meets,answer] [ask="Now X,P,M are collinear. Why is XP the internal bisector required in the question?"] [note="P is interior to BC, so X and M are on opposite sides of BC. M is the midpoint of the arc BC away from X. Thus XP bisects CXB internally. Both specified bisectors pass through P on BC. The length CP = CA was what let the two parts of the configuration interact."]
# An angle transfer and two angle bisectors

A = (1.3, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = intersect(segment(B, C), rotate(ray(A, C), A, -angle(A, B, C)))
a = segment(A, D) [color=gray]
K = intersect(perp(A, line(A, C)), perp_bisector(A, I)) [hidden]
ω = circle(K, A) [color=blue, label="ω", label_angle=180, label_dist=8]
Γ = circumcircle(A, B, C) [color=gray]
X = intersect(ω, Γ, other(A))
s = segment(X, B)
t = segment(X, C)
g = bisector(D, A, B) [color=teal, layers=first]
h = bisector(C, X, B) [color=purple, layers=answer]
P = intersect(g, line(B, C)) [label_angle=335, label_dist=10, layers=first]

start_AB = segment(A, B) [color=orange, layers=first]
start_AD = segment(A, D) [color=orange, layers=first]
start_AP = segment(A, P) [color=orange, layers=first]

M = intersect(line(A, I), Γ, other(A)) [color=teal, layers=middle]
c_AM = segment(A, M) [color=teal, layers=middle]
c_MB = segment(M, B) [color=teal, layers=middle]
c_MC = segment(M, C) [color=teal, layers=middle]

aux = circle(M, I) [color=purple, layers=reflect]
ref_CI = segment(C, I) [color=orange, layers=reflect]
ref_IP = segment(I, P) [color=orange, layers=reflect]

sec_MP = segment(M, P) [color=purple, layers=secant]
sec_PX = segment(P, X) [color=purple, layers=secant]
sec_IP = segment(I, P) [color=purple, layers=secant]
sec_IX = segment(I, X) [color=purple, layers=secant]

eye_MX = segment(M, X) [color=purple, layers=meets]
eye_AX = segment(A, X) [color=purple, layers=meets]
eye_XI = segment(X, I) [color=purple, layers=meets]

end_PM = segment(P, M) [color=purple, layers=answer]
end_MX = segment(M, X) [color=purple, layers=answer]
