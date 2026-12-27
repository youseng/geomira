@version 2
@writeup "## IGO 2021 Intermediate P3\n\nGiven a convex quadrilateral $ABCD$ with $AB = BC$ and $\\angle ABD = \\angle BCD = 90^\\circ$. Let point $E$ be the intersection of diagonals $AC$ and $BD$. Point $F$ lies on the side $AD$ such that $\\frac{AF}{FD}=\\frac{CE}{EA}$. Circle $\\omega$ with diameter $DF$ and the circumcircle of triangle $ABF$ intersect for the second time at point $K$. Point $L$ is the second intersection of $EF$ and $\\omega$. Prove that the line $KL$ passes through the midpoint of $CE$.\n"
# Explore with D. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2021 Intermediate P3 · Predicting a second intersection by similarity"
@layer given [visible=true]
@layer midpoint [visible=false]
@layer circle [visible=false]
@layer turn [visible=false]
@layer right [visible=false]
@layer second [visible=false]
@layer finish [visible=false]
@view start [layers=main,given,-midpoint,-circle,-turn,-right,-second,-finish] [ask="To use the midpoint M of CE, first compare ∠DEC and ∠DCE. How do the two given right angles enter?"] [note="The vertical angle ∠AEB equals ∠DEC and is 90° − ∠BAC. Also ∠DCE = 90° − ∠BCA by the right angle at C. Since AB = BC, the subtracted angles agree. Hence DE = DC and DM is perpendicular to CE."]
@view circle [layers=main,given,midpoint,circle,-turn,-right,-second,-finish] [ask="DM ⟂ CE. What right angle does L give? Compare the turns from LM to LD and from LK to LD modulo 180°."] [note="DL ⟂ EF by the diameter DF. Thus E,L,D,M lie on the circle with diameter ED. This gives ∠MLD = ∠MED. On the blue circle ∠KLD = ∠KFD. It will suffice to show ∠KFD = ∠MED. If L = E, the first angle equality holds directly."]
@view predict [layers=main,-given,midpoint,-circle,turn,-right,-second,-finish] [ask="To get ∠KFD = ∠MED, predict K by the direct similarity about A sending C to D. Call the image of B by this map J. What is DJ/DA?"] [note="The image of triangle ACB is ADJ, so DJ/DA = CB/CA = AB/AC. Since AF/FD = CE/EA, also FD/DA = EA/AC. This pairs the two sides DJ,DF with AB,AE. Check the included angle to see why J lies on the diameter circle."]
@view right [layers=main,-given,midpoint,-circle,turn,right,-second,-finish] [ask="DJ/AB = DF/AE. Why are DJF and ABE similar with opposite orientations? What does this tell us about ∠JFD?"] [note="Ordinary ∠FDJ equals ∠ACB by the direct similarity and hence ∠EAB because AB = BC. Their senses are opposite. Side-angle-side gives the reversing similarity DJF to ABE. Thus ∠DJF = 90°, placing J on the blue circle. In directed angles, ∠JFD = −∠BEA = ∠AEB = ∠MED."]
@view other [layers=main,-given,midpoint,-circle,turn,-right,second,-finish] [ask="We need J on the other circle too. Why does the direct similarity about A sending C to B also send D to J?"] [note="Rotations and dilations about the same centre commute. Applying the maps C to D and C to B in either order gives J, so ACD and ABJ are directly similar. Thus ∠JBA = ∠DCA = ∠DCE = ∠CED = ∠MED modulo 180°, using DE = DC."]
@view identify [layers=main,-given,midpoint,-circle,turn,right,second,-finish] [ask="We found ∠JBA = ∠MED = ∠JFD. How does this identify J with the original intersection K?"] [note="The lines FA and FD agree, so ∠JBA = ∠JFA. Hence A,B,F,J are cyclic. As the image of B off AC, J lies off AD and cannot equal F. It lies on both circles, so it is their second intersection K."]
@view finish [layers=main,given,midpoint,circle,-turn,-right,-second,finish] [ask="Now ∠KFD = ∠MED. Why must KL pass through M? Which step would fail without the division ratio?"] [note="Using the circles with diameters DF and DE gives ∠KLD = ∠KFD = ∠MED = ∠MLD, hence LK and LM are the same line. The ratio entered when matching DF to AE in the reversing similarity. Without that, the predicted image J need not lie on the first circle."]
# Two circles through a division point on a quadrilateral

B = (0, 0)
A = (-4, 0)
D = on(perp(B, line(A, B)), 15/8)
C = intersect(circle(B, A), diameter_circle(B, D), opposite_side(A, line(B, D)))
quad = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
E = intersect(ac, bd)
F = divide(A, D, dist(C, E) / dist(C, A))
ω = diameter_circle(D, F) [color=blue, label="ω"]
u = circumcircle(A, B, F) [color=teal]
K = intersect(ω, u, other(F)) [layers=given]
L = foot(D, E, F)
el = segment(E, L) [color=gray]
M = midpoint(C, E) [layers=midpoint]
kl = line(K, L) [color=purple, layers=finish]
a = mark_right(A, B, D)
b = mark_right(B, C, D)
c = mark_segment(A, B)
d = mark_segment(B, C)

dc = segment(D, C) [color=orange, width=2, layers=midpoint]
de = segment(D, E) [color=orange, width=2, layers=midpoint]
dm = segment(D, M) [color=purple, width=2, layers=midpoint]
r = mark_right(D, M, E) [color=purple, layers=midpoint]

dl = segment(D, L) [color=blue, width=2, layers=circle]
edRing = diameter_circle(E, D) [color=orange, dash=dashed, layers=circle]
lm = segment(L, M) [color=orange, width=2, layers=circle]

J = spiral(B, A, C, A, D) [color=orange, layers=turn]
abc = polygon(A, B, C) [color=teal, layers=turn]
ajd = polygon(A, J, D) [color=orange, layers=turn]

first = polygon(D, J, F) [color=orange, layers=right]
other = polygon(A, B, E) [color=teal, layers=right]
djf = mark_right(D, J, F) [color=orange, layers=right]

abj = polygon(A, B, J) [color=orange, layers=second]
acd = polygon(A, C, D) [color=teal, layers=second]

kd = segment(K, D) [color=purple, width=2, layers=finish]
kf = segment(K, F) [color=purple, width=2, layers=finish]
