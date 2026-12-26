@version 2
@writeup "## IGO 2024 Intermediate P5\n\nPoint $P$ is the intersection of diagonals $AC,BD$ of the trapezoid $ABCD$ with $AB \\parallel CD$. Reflections of the lines $AD$ and $BC$ into the internal angle bisectors of $\\angle PDC$ and $\\angle PCD$ intersects the circumcircles of $\\bigtriangleup APD$ and $\\bigtriangleup BPC$ at $D'$ and $C'$. Line $C'A$ intersects the circumcircle of $\\bigtriangleup BPC$ again at $Y$ and $D'C$ intersects the circumcricle of $\\bigtriangleup APD$ again at $X$. Prove that $P,X,Y$ are collinear.\n"
@title "IGO 2024 Intermediate P5 · Match the two reflected lines by one similarity"
@layer lines [visible=false]
@layer reflected [visible=false]
@layer chords [visible=false]
@layer images [visible=false]
@layer maps [visible=false]
@layer finish [visible=false]
@view read [layers=main,-lines,-reflected,-chords,-images,-maps,-finish] [ask="Use angles modulo 180°. Chords AX and CY let us read ∠APX and ∠CPY from which points on the two circles?"] [note="As X lies on D′C, we get ∠APX=∠AD′X=∠AD′C. Likewise ∠CPY=∠CC′Y=∠CC′A. Since PA and PC share a line, the task is to show ∠AD′C=∠CC′A. If X or Y equals P, the collinearity already holds."]
@view aim [layers=main,lines,-reflected,-chords,-images,-maps,-finish] [ask="We need ∠CC′A=∠AD′C. Try a direct similarity S sending A to C and D to B. Where should S send C′ and its line CC′?"] [note="If S(C′)=D′ and S sends line CC′ to AD′, the angle equality follows at once. We will track two lines meeting at C′. First compare their directions, then locate one image point on each line."]
@view directions [layers=main,lines,reflected,-chords,-images,-maps,-finish] [ask="Write a,b,c,r,s for the directions of AC, BD, CD, AD, BC modulo 180°. What are the directions of DD′ and CC′?"] [note="Reflection in an angle bisector replaces a direction by the sum of the two bounding directions minus that direction. Thus DD′ has direction b+c−r and CC′ has direction a+c−s. The desired turn for S is s−r."]
@view chords [layers=main,lines,reflected,chords,-images,-maps,-finish] [ask="From DD′ and CC′ with directions b+c−r and a+c−s, what directions do the cyclic angles give for AD′ and BC′?"] [note="Because ∠DD′A=∠DPA, the direction of AD′ is b+c−r+(a−b)=a+c−r. Likewise ∠CC′B=∠CPB gives b+c−s for BC′. So S turns CC′ parallel to AD′ and BC′ parallel to DD′. If C′=B, read BC′ as the tangent at B by the tangent–chord theorem."]
@view images [layers=main,-lines,-reflected,-chords,images,-maps,-finish] [ask="Use complex numbers. Set λ=(B−C)/(D−A), S(Z)=C+λ(Z−A). For J=S(C), L=S(B), how do J−A and L−D factor?"] [note="The turn s−r is the direction of λ. Directly J−A=(1+λ)(C−A). Since S(D)=B, we can also write S(Z)=B+λ(Z−D). This gives L−D=(1+λ)(B−D). Both factors 1+λ encode the same change of direction."]
@view locate [layers=main,-lines,-reflected,chords,images,-maps,-finish] [ask="Since (1+λ)(D−A)=(D−C)+(B−A), what does AB∥CD tell you about J−A=(1+λ)(C−A) and L−D=(1+λ)(B−D)?"] [note="If 1+λ is nonzero, its direction is c−r. Thus AJ has direction a+c−r and DL has direction b+c−r. These are exactly AD′ and DD′. If 1+λ vanishes, then J=A and L=D, so the same incidences still hold."]
@view meet [layers=main,-lines,-reflected,chords,images,maps,-finish] [ask="CC′ turns parallel to AD′ and BC′ parallel to DD′. How do J on AD′ and L on DD′ now locate S(C′)?"] [note="The image of CC′ passes through J parallel to AD′ and hence is AD′. Similarly the image of BC′ through L is DD′. The two meet at D′, so S(C′)=D′. If D′=A then D′C=AC gives X=P directly."]
@view check [layers=main,lines,-reflected,chords,-images,maps,finish] [ask="S takes CC′ to AD′ and C′A to D′C. Which equal angles give the collinearity, and why was a direct similarity essential?"] [note="Preserving directed angles gives ∠CC′A=∠AD′C. Substituting from the opening step yields ∠CPY=∠APX. As AC passes through P, lines PY and PX coincide. An orientation reversal would have negated the directed angle."]
# Reflected sidelines of a trapezoid

D = (-5, 0)
C = (5, 0)
A = (-1.5, 2.5)
B = on(parallel(A, line(D, C)), 7/20)
trapezoid = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
I = incenter(P, D, C) [hidden]
U = reflect(A, line(D, I)) [hidden]
V = reflect(B, line(C, I)) [hidden]
u = circumcircle(A, P, D) [color=teal]
v = circumcircle(B, P, C) [color=blue]
D' = intersect(line(D, U), u, other(D))
C' = intersect(line(C, V), v, other(C))
dd = segment(D, D') [color=teal]
cc = segment(C, C') [color=blue]
Y = intersect(line(C', A), v, other(C'))
X = intersect(line(D', C), u, other(D')) [label_angle=120]
ac_1 = segment(A, C') [color=blue]
cx = segment(C, X) [color=teal]

adp = segment(A, D') [color=teal, layers=lines]
ccp = segment(C, C') [color=blue, width=2, layers=lines]

bisD = bisector(P, D, C) [color=orange, dash=dashed, layers=reflected]
bisC = bisector(P, C, D) [color=orange, dash=dashed, layers=reflected]

da = line(A, D') [color=teal, layers=chords]
cb = line(B, C') [color=blue, layers=chords]
ddp = line(D, D') [color=teal, layers=chords]

J = spiral(C, A, D, C, B) [color=orange, layers=images]
L = spiral(B, A, D, C, B) [color=purple, layers=images]
aj = segment(A, J) [color=orange, layers=images]
dl = segment(D, L) [color=purple, layers=images]
claim collinear(A, D', J)
claim collinear(D, D', L)

origin = polygon(C, B, C') [color=blue, layers=maps]
claim D' = spiral(C', A, D, C, B)

pxy = line(P, X) [color=orange, layers=finish]
claim collinear(P, X, Y)
