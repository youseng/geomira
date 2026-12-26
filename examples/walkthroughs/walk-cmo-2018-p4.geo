@version 2
@writeup "## CMO 2018 P4\n\nAs shown in the figure, the diagonals of cyclic quadrilateral $ABCD$ intersect at $P$. The circumcircle of $\\triangle APD$ meets segment $AB$ at $A$ and $E$, and the circumcircle of $\\triangle BPC$ meets segment $AB$ at $B$ and $F$. The points $I$ and $J$ are the incenters of $\\triangle ADE$ and $\\triangle BCF$, respectively. Segments $IJ$ and $AC$ meet at $K$. Prove that $A,I,K,E$ are concyclic.\n"
@title "CMO 2018 P4 · Measure both incentres from one hidden direction"
@layer incircles [visible=true]
@layer goal [visible=true]
@layer diags [visible=false]
@layer angleCue [visible=false]
@layer heading [visible=false]
@layer feet [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer counterpart [visible=false]
@view read [layers=main,incircles,goal,-diags,-angleCue,-heading,-feet,-left,-right,-counterpart] [ask="The target circle goes through an incenter. Which of its angles can you halve without first finding K?"] [note="IE bisects ∠AED. Look for ∠IKA of the same size. That would prescribe the direction of IJ without using K. Orient AB to the right with C and D above it, and use signed line angles modulo 180°."]
@view angles [layers=main,-incircles,-goal,diags,-angleCue,-heading,-feet,-left,-right,-counterpart] [ask="Write x = ∠BAC, y = ∠ABD and z = ∠CAD = ∠DBC. What do E and F see?"] [note="By the exterior angle at P, ∠APD = ∠BPC = x+y. Points E and P are on the same side of AD, so ∠AED = ∠APD. Similarly ∠BFC = ∠BPC. Set t = (x+y)/2."]
@view direction [layers=main,-incircles,goal,-diags,angleCue,-heading,-feet,-left,-right,-counterpart] [ask="Since IE and JF make angles t with AB, what direction should IJ have to give the desired circle?"] [note="AC has heading x. We need the turn from IJ to AC to be t. Thus IJ should have heading δ = x−t = (x−y)/2. This is also the direction of the bisector of ∠APD."]
@view normal [layers=main,-incircles,-goal,-diags,-angleCue,heading,feet,-left,-right,-counterpart] [ask="How could you prove parallelism without calculating the coordinates of I and J?"] [note="Measure signed heights from the line through A of heading δ. Write a = (x+z)/2 and b = (y+z)/2. The rays AI and BJ have headings a and 180°−b. Since δ = a−b, I has height AI sin b and J has height −AB sin δ + BJ sin a."]
@view length [layers=main,-incircles,-goal,-diags,-angleCue,-heading,-feet,left,-right,-counterpart] [ask="What length relates AD to AI without any inradius? Apply the sine rule twice."] [note="In ADE, AE = AD sin(2a+2t)/sin(2t). In AIE, AI = AE sin t/sin(a+t). Cancelling the half angles gives AI = AD cos(a+t)/cos t. The second triangle gives BJ = BC cos(b+t)/cos t."]
@view simplify [layers=main,-incircles,-goal,-diags,-angleCue,-heading,-feet,left,right,-counterpart] [ask="Why did measuring perpendicular to that particular direction help? Pair cos(a+t) with sin b."] [note="Put s = x+y+z. Then a+t+b = s and b−a−t = −x. Product to sum gives 2 cos(a+t) sin b = sin s−sin x. Likewise 2 cos(b+t) sin a = sin s−sin y."]
@view chord [layers=main,-incircles,-goal,diags,-angleCue,heading,-feet,-left,-right,-counterpart] [ask="Use the original radius R. Which term cancels from AI sin b minus BJ sin a?"] [note="The chord lengths AD, BC, AB are 2R sin y, 2R sin x and 2R sin s. The products sin x sin y cancel, leaving R sin s (sin y−sin x)/cos t. This is −AB sin δ, exactly the height correction from B."]
@view check [layers=main,-incircles,-goal,diags,angleCue,heading,-feet,-left,-right,-counterpart] [ask="So the heights agree. Which two directed angles finish the argument?"] [note="IJ has heading δ, so ∠IKA equals x−δ = t modulo 180°. Also ∠IEA = t. Thus A,I,K,E are concyclic. The construction of K served to tell us the direction to measure."]
@view change [layers=main,-incircles,goal,-diags,-angleCue,-heading,-feet,-left,-right,counterpart] [ask="If IJ meets BD as well, what second circle should appear? Try to identify it from the same direction."] [note="With N = IJ ∩ BD, the turn from BD to IJ is y+δ = t. It equals the turn from FB to FJ, giving B,J,N,F cyclic in a nondegenerate configuration. No further length calculation is needed."]
# Two incenters in a cyclic quadrilateral
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=61
# 33rd CMO, held in 2017. English translation from Chinese.

O = (0, 0) [hidden]
γ = circle(O, 5) [color=gray]
A = on(γ, 18) [label_angle=0]
B = on(γ, 157)
C = on(γ, 202)
D = on(γ, 322)
p = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
P = intersect(ac, bd)
u = circumcircle(A, P, D) [color=blue]
v = circumcircle(B, P, C) [color=teal]
E = intersect(u, line(A, B), other(A)) [color=blue, label_angle=70, label_dist=11]
F = intersect(v, line(A, B), other(B)) [color=teal]
de = segment(D, E) [color=blue]
cf = segment(C, F) [color=teal]
I = incenter(A, D, E) [color=blue]
J = incenter(B, C, F) [color=teal]
s = incircle(A, D, E) [color=blue, dash=dashed, layers=incircles]
t = incircle(B, C, F) [color=teal, dash=dashed, layers=incircles]
ij = segment(I, J) [color=purple, width=1.9]
K = intersect(ij, ac) [color=purple]

win = circumcircle(A, I, E) [color=purple, dash=dashed, layers=goal]
ie = segment(I, E) [color=blue, layers=goal]
ik = segment(I, K) [color=purple, width=2, layers=goal]

ap = segment(A, P) [color=orange, width=2, layers=diags]
pd2 = segment(P, D) [color=orange, width=2, layers=diags]
bp = segment(B, P) [color=teal, layers=diags]
pc = segment(P, C) [color=teal, layers=diags]

ei = segment(E, I) [color=blue, width=2, layers=angleCue]
fj = segment(F, J) [color=teal, width=2, layers=angleCue]
g = bisector(A, P, D) [color=orange, dash=dashed, layers=angleCue]

h = parallel(A, bisector(A, P, D)) [color=orange, dash=dashed, layers=heading]
ai = segment(A, I) [color=blue, layers=heading]
bj = segment(B, J) [color=teal, layers=heading]

ih = segment(I, foot(I, h)) [color=blue, width=2, layers=feet]
jh = segment(J, foot(J, h)) [color=teal, width=2, layers=feet]

leftOne = polygon(A, D, E) [color=blue, width=2, layers=left]
leftTwo = polygon(A, I, E) [color=orange, layers=left]

rightOne = polygon(B, C, F) [color=teal, width=2, layers=right]
rightTwo = polygon(B, J, F) [color=orange, layers=right]

N = intersect(ij, bd) [color=purple, layers=counterpart]
win2 = circumcircle(B, J, F) [color=teal, dash=dashed, layers=counterpart]
jf = segment(J, F) [color=teal, layers=counterpart]

claim AIKE cyclic
claim parallel(ij, h)
claim BJNF cyclic
