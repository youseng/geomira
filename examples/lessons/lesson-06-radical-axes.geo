@version 1
@title "Radical axes"
@layer first [visible=false]
@layer second [visible=false]
@layer third [visible=false]
@view power [layers=main,-first,-second,-third] [ask="Where do points of equal power to the circles centred at P and Q lie?"] [note="Drag R a little. The circles at P and Q stay fixed. Ask the class to describe the set using just these two circles."]
@view axis [layers=main,first,-second,-third] [note="Drag R again. The radical axis of the first two circles stays fixed. It passes through both of their intersections and is perpendicular to PQ."]
@view predict [layers=main,first,-second,-third] [ask="Add the radical axis for P and R. What is special about the intersection?"] [note="Drag R sideways, keeping the centres non-collinear. Ask which pairs of powers must agree at the intersection."]
@view intersection [layers=main,first,second,-third] [note="Drag R a short distance. X moves along the first axis. Its powers to all three circles are equal."]
@view askThird [layers=main,first,second,-third] [ask="Where must the radical axis for Q and R pass?"] [note="Drag R up a little. Ask the class to compare the powers of X to the circles centred at Q and R."]
@view concurrency [layers=main,first,second,third] [note="Drag R while keeping the centres non-collinear. The third radical axis continues to pass through X."]
P = (0, 0)
Q = (4, 0)
R = (1, 7) [color=blue]
c1 = circle(P, 3)
c2 = circle(Q, 2)
c3 = circle(R, 5/2)
pq = segment(P, Q) [color=gray, dash=dashed, layers=first]
r12 = radical_axis(c1, c2) [color=blue, layers=first]
r13 = radical_axis(c1, c3) [color=orange, layers=second]
X = intersect(r12, r13) [color=green, layers=second]
r23 = radical_axis(c2, c3) [color=green, layers=third]
