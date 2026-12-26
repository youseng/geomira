@version 2
@writeup "## IGO 2024 Intermediate P1\n\nIn the figure below points $A,B$ are the centers of the circles $\\omega_1, \\omega_2$. Starting from the line $BC$ points $E,F,G,H,I$ are obtained respectively. Find the angle $\\angle IBE$.\n"
@title "IGO 2024 Intermediate P1 · Carry an angle along the chain of secants"
@layer equal [visible=false]
@layer chord [visible=false]
@layer firstpair [visible=false]
@layer outer [visible=false]
@layer secondpair [visible=false]
@layer lastpair [visible=false]
@layer target [visible=false]
@view read [layers=main,-equal,-chord,-firstpair,-outer,-secondpair,-lastpair,-target] [ask="In this figure each circle passes through the other centre. Which equilateral triangles does that give? What is ∠DBE?"] [note="Each radius is AB. Thus ABC and ABD are equilateral. Since BE is opposite BC and ∠DBC=120°, we have ∠DBE=60°. The last step will be to locate BI inside this angle."]
@view diameter [layers=main,equal,chord,-firstpair,-outer,-secondpair,-lastpair,-target] [ask="We have ∠DBE=60°. Since CE is a diameter of the circle about B, what are ∠CAE, ∠EAB and ∠CEA?"] [note="A lies on that circle, so ∠CAE=90°. Since ∠CAB=60°, we get ∠EAB=30°. Also ∠ACE=60° because C,B,E are collinear, so ∠CEA=30° and ∠EAD=30°."]
@view first [layers=main,-equal,chord,firstpair,-outer,-secondpair,-lastpair,-target] [ask="As F,A,E are collinear, ∠FAC=90°. What is ∠AFC? Which angle at G also looks at the chord CA?"] [note="AF=AC, so ∠AFC=45°. Since A,C,E,G lie on the circle about B with E and G on the same arc CA, ∠CGA=∠CEA=30°. The line FG passes through C."]
@view outside [layers=main,-equal,-chord,firstpair,outer,-secondpair,-lastpair,-target] [ask="In triangle AFG, the angles at F and G are 45° and 30°. Find exterior angle GAE. What does this give for ∠HAD?"] [note="The exterior angle is 75°. Adding ∠EAD=30° gives ∠GAD=105°. Since H,A,G are collinear with A between H and G, ∠HAD=180°−105°=75°."]
@view second [layers=main,-equal,-chord,-firstpair,-outer,secondpair,-lastpair,-target] [ask="We have ∠HAD=75° and AH=AD. What is ∠HDA? Use the straight line HDI to find ∠BDI."] [note="The two equal base angles of HAD are 52.5° each. Thus ∠HDB=52.5°+60°=112.5°. The adjacent angle ∠BDI equals 180°−112.5°=67.5°."]
@view finalangle [layers=main,-equal,-chord,-firstpair,-outer,secondpair,lastpair,-target] [ask="BD=BI and ∠BDI=67.5°. What does that tell you about the part of ∠DBE taken by ∠DBI?"] [note="Triangle DBI has two base angles of 67.5°, so ∠DBI=45°. On the branch shown, I lies to the right of D on the upper arc. Thus BI lies between BD and BE, leaving ∠IBE=60°−45°=15°."]
@view check [layers=main,equal,-chord,-firstpair,-outer,-secondpair,lastpair,target] [ask="The answer is 15°. Which two places in the chain required the equality of radii within the circle about A?"] [note="First AF=AC turned the right angle at A into a 45° base angle. Later AH=AD turned 75° into two 52.5° base angles. The last isosceles triangle used radii of the other circle."]
# A chain of secants through two congruent circles

A = (-2, 0)
B = (2, 0)
ω_1 = circle(A, B) [color=teal, label="ω_1"]
ω_2 = circle(B, A) [color=blue, label="ω_2"]
C = rotate(B, A, -60)
D = intersect(ω_1, ω_2, other(C))
E = intersect(line(B, C), ω_2, other(C))
F = intersect(line(E, A), ω_1, far_from(E))
G = intersect(line(F, C), ω_2, other(C))
H = intersect(line(G, A), ω_1, far_from(G))
I = intersect(line(H, D), ω_2, other(D))
ab = segment(A, B) [color=gray, dash=dashed]
ce = segment(C, E)
ef = segment(E, F)
fg = segment(F, G)
gh = segment(G, H)
hi = segment(H, I)
ib = segment(I, B) [color=purple]
b = mark_angle(I, B, E) [color=purple]

abc = polygon(A, B, C) [color=teal, layers=equal]
abd = polygon(A, B, D) [color=teal, layers=equal]
claim AC = AB
claim AD = AB

ace = polygon(A, C, E) [color=orange, layers=chord]
rightA = mark_right(C, A, E) [layers=chord]
claim perpendicular(CA, EA)

afc = polygon(A, F, C) [color=teal, layers=firstpair]
ac = segment(A, C) [color=orange, layers=firstpair]
ag = segment(A, G) [color=orange, layers=firstpair]
claim AF = AC
claim angle(C, G, A) = angle(C, E, A)

afg = polygon(A, F, G) [color=orange, layers=outer]

had = polygon(H, A, D) [color=teal, layers=secondpair]
bd = segment(B, D) [color=blue, layers=secondpair]
claim AH = AD

dbi = polygon(D, B, I) [color=blue, layers=lastpair]
claim BD = BI

ibe = polygon(I, B, E) [color=purple, layers=target]
