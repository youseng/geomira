@version 2
@writeup "## IGO 2026 Elementary P2\n\nLet $A, B, C$, and $D$ be four distinct points on a circle, in this order. Suppose that the measure of the arc $BC$ not containing $A$ is twice the measure of the arc $AD$ not containing $B$. Prove that $AD > BD - AC$.\n"
@title "IGO 2026 Elementary P2 · Move a chord by half an arc"
@layer mid [visible=false]
@layer chord [visible=false]
@layer rotation [visible=false]
@layer strict [visible=false]
@view read [layers=main,-mid,-chord,-rotation,-strict] [ask="The lengths are chords, but the data concern arcs. Which point would cut arc BC into two copies of arc AD?"] [note="Use the midpoint M of the arc from B to C missing A. Each half has the measure of the arc from D to A missing B. The argument also works if the selected BC arc is longer than a semicircle."]
@view halve [layers=main,mid,-chord,-rotation,-strict] [ask="The arcs BM, MC and DA have equal measure. Which side of triangle BMD already has a length from the question?"] [note="Equal arcs give equal chords BM=MC=AD. The target reads BD<AD+AC. To turn this into the strict triangle inequality for BMD we still need to identify DM."]
@view compare [layers=main,mid,chord,-rotation,-strict] [ask="We need DM=AC. Which turn about the centre sends C to M? Where would it send A?"] [note="Go backwards in the cyclic order A,B,C,D through the measure of arc MC. That same turn sends A to D. A rotation preserves distances, so the chord AC becomes DM."]
@view turn [layers=main,mid,chord,rotation,-strict] [ask="The turn sends AC to DM and BM=AD. Why is the triangle inequality here strict?"] [note="The different points B,M,D lie on one circle, so no line contains all three. In triangle BMD this gives BD<BM+MD=AD+AC. Rearranging yields AD>BD−AC."]
@view check [layers=main,mid,chord,-rotation,strict] [ask="Was the midpoint essential? If arc BC were a little longer, where could we put M to keep DM=AC?"] [note="Choose M on the given arc with MC equal in arc measure to DA. The rotation still works. We now get BD<AC+BM. To replace BM by AD as before we used that the remaining arc BM was also a copy of DA."]
# A pair of arcs in a two-to-one ratio

O = (0, 0) [hidden]
k = circle(O, 5) [color=blue]
A = on(k, 45)
B = on(k, 183)
D = on(k, 345)
C = rotate(B, O, 2 * angle(A, O, D))
q = polygon(A, B, C, D)
a = segment(A, C) [color=teal]
b = segment(B, D) [color=purple]

O1 = center(k) [label="O", color=orange, layers=mid]
M = rotate(B, O, angle(A, O, D)) [color=teal, layers=mid]
bm = segment(B, M) [color=teal, layers=mid]
mc = segment(M, C) [color=teal, layers=mid]
claim BM = AD
claim MC = AD

md = segment(M, D) [color=teal, layers=chord]
claim MD = AC

oc = segment(O, C) [color=orange, layers=rotation]
om = segment(O, M) [color=orange, layers=rotation]
oa = segment(O, A) [color=orange, layers=rotation]
od = segment(O, D) [color=orange, layers=rotation]
claim angle(C, O, M) = angle(A, O, D)

tri = polygon(B, M, D) [color=teal, layers=strict]
