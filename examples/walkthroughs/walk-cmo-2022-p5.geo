@version 2
@writeup "## CMO 2022 P5\n\nAs we know, only two kinds of one-dimensional geometric objects occur in straightedge and compass constructions, namely circles and straight lines. Suppose that only two points at distance $1$ from each other are marked on a sheet of paper. Prove that one can construct on this sheet, using straightedge and compass, a straight line and two points on it at distance $\\sqrt{2021}$ from each other, so that the total number of distinct circles and straight lines appearing in the construction does not exceed $10$.\n\nNote that the solution must give explicit construction steps and number the circles and straight lines in order of appearance.\n"
@title "CMO 2022 P5 · Budget a long perpendicular in ten objects"
@layer origin [visible=true]
@layer unitStep [visible=true]
@layer railLine [visible=false]
@layer doubleStep [visible=false]
@layer markTwo [visible=false]
@layer fourStep [visible=false]
@layer markFour [visible=false]
@layer eightStep [visible=false]
@layer markEight [visible=false]
@layer sixteenStep [visible=false]
@layer markSixteen [visible=false]
@layer thirtyTwoStep [visible=false]
@layer markThirtyTwo [visible=false]
@layer reachStep [visible=false]
@layer markEnd [visible=false]
@layer leftArc [visible=false]
@layer rightArc [visible=false]
@layer meets [visible=false]
@layer answer [visible=false]
@view invent [layers=main,origin,unitStep,-railLine,-doubleStep,-markTwo,-fourStep,-markFour,-eightStep,-markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,-markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=0.5,0,180] [frame=360,360] [ask="How can you rewrite 2021 as a difference of two squares with a very small second term?"] [note="The nearest larger square is 45² = 2025, so √2021 is the height of a right triangle with hypotenuse 45 and base 2. Work backwards. Two circles of radius 45 with centres 4 apart create that height twice."]
@view rail [layers=main,origin,unitStep,railLine,-doubleStep,-markTwo,-fourStep,-markFour,-eightStep,-markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,-markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=0.5,0,180] [frame=360,360] [ask="Object 1. Draw the line of the two given points. Name their coordinates 0 and 1. Which operation doubles a known reach?"] [note="One new circle centred at a position x on this line and passing through 0 cuts the line again at 2x. No extra line is needed. We may count the final two circles and the line through their crossings now. That leaves six circles to make a length of 45."]
@view double [layers=main,origin,unitStep,railLine,doubleStep,markTwo,-fourStep,-markFour,-eightStep,-markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,-markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=1,0,108] [frame=360,360] [ask="Object 2. Draw the circle centred at 1 through 0. Where does it meet the line again?"] [note="The new point is 2. Keep it as well as the original two marks. We will use it both to measure a radius and to mark the midpoint of the eventual base."]
@view four [layers=main,origin,-unitStep,railLine,-doubleStep,markTwo,fourStep,markFour,-eightStep,-markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,-markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=2,0,58] [frame=360,360] [ask="Object 3. Centre a circle at 2 through 0. Which two points will serve as the final centres?"] [note="The other intersection is 4. We will centre the last two circles at 0 and 4. Their radical axis will cross the number line at 2."]
@view eight [layers=main,origin,-unitStep,railLine,-doubleStep,-markTwo,-fourStep,markFour,eightStep,markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,-markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=4,0,29] [frame=360,360] [ask="Object 4. Draw the circle centred at 4 through 0. What is the next mark?"] [note="It gives 8. In the diagrams, earlier circles disappear to leave room for the next one. They still count. The line is always object 1."]
@view sixteen [layers=main,origin,-unitStep,railLine,-doubleStep,-markTwo,-fourStep,-markFour,-eightStep,markEight,sixteenStep,markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,-markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=8,0,15] [frame=360,360] [ask="Object 5. Draw the circle centred at 8 through 0. How many doublings can we still afford?"] [note="We just obtained 16. Two more auxiliary circles remain. Doubling all the way to 64 overshoots the target. Keep the possibility of taking the distance between any two old marks."]
@view thirtyTwo [layers=main,origin,-unitStep,railLine,-doubleStep,-markTwo,-fourStep,-markFour,-eightStep,-markEight,-sixteenStep,markSixteen,thirtyTwoStep,markThirtyTwo,-reachStep,-markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=16,0,8] [frame=360,360] [ask="Object 6. Centre a circle at 16 through 0. At 32, can you see a way to make 47 instead of 45?"] [note="A radius of 31 centred at 16 would reach 47. The distance from 1 to the newly made 32 supplies exactly 31. Then 47 and 2 would be 45 units apart."]
@view reach [layers=main,-origin,unitStep,railLine,-doubleStep,-markTwo,-fourStep,-markFour,-eightStep,-markEight,-sixteenStep,markSixteen,-thirtyTwoStep,markThirtyTwo,reachStep,markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=16,0,4] [frame=360,360] [ask="Object 7. Set the compass to the distance from 1 to 32. Draw the circle centred at 16. Which crossing should you keep?"] [note="The crossing in the positive direction is 16 + 31 = 47. Its distance to the saved point 2 is 45. Changing the compass opening does not draw another circle."]
@view measure [layers=main,-origin,-unitStep,railLine,-doubleStep,markTwo,-fourStep,-markFour,-eightStep,-markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,markEnd,-leftArc,-rightArc,-meets,-answer] [viewport=24.5,0,5.8] [frame=360,360] [ask="Pause without drawing. Which two previously constructed marks set the compass to 45?"] [note="Use the distance from 2 to 47. There is no new line or circle. The first seven numbered objects have supplied all the lengths and centres needed."]
@view first [layers=main,origin,-unitStep,railLine,-doubleStep,-markTwo,-fourStep,-markFour,-eightStep,-markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,markEnd,leftArc,-rightArc,-meets,-answer] [viewport=1,0,2.9] [frame=360,360] [ask="Object 8. With the compass set to the distance from 2 to 47, draw a circle centred at 0. Where should its partner go?"] [note="Use the same radius and centre the partner at 4. Both centres were made before the long radius. The diameter of a single circle is not being counted as a constructed line."]
@view second [layers=main,origin,-unitStep,railLine,-doubleStep,-markTwo,-fourStep,markFour,-eightStep,-markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,-markEnd,leftArc,rightArc,meets,-answer] [viewport=2,0,2.8] [frame=360,360] [ask="Object 9. Draw the radius-45 circle centred at 4. Which line gives the exact length without another circle?"] [note="Use the two intersections P and Q. Their common chord is the perpendicular bisector of the segment from 0 to 4. Its intersection with the original line is the mark 2."]
@view straight [layers=main,-origin,-unitStep,railLine,-doubleStep,markTwo,-fourStep,-markFour,-eightStep,-markEight,-sixteenStep,-markSixteen,-thirtyTwoStep,-markThirtyTwo,-reachStep,-markEnd,leftArc,rightArc,meets,answer] [viewport=2,0,2.8] [frame=360,360] [ask="Object 10. Draw line PQ. Why do the mark 2 and P on this line solve the problem? Audit your count."] [note="In triangle 0,2,P the angle at 2 is right, the hypotenuse is 45 and the horizontal side is 2. Thus the required distance is √(45²−2²) = √2021. Objects 1 and 10 are lines. Objects 2 through 9 are eight circles. Only those ten objects were drawn."]
# A straightedge and compass construction from two unit-separated points
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=70
# 37th CMO, held in 2021. English translation from Chinese.

A = (0, 0) [label="0", label_angle=220, layers=origin]
B = on(circle(A, 1), 0) [label="1", label_angle=90, layers=unitStep]

base = line(A, B) [layers=railLine]

c_2 = circle(B, A) [color=blue, layers=doubleStep]

D = intersect(c_2, base, other(A)) [label="2", label_angle=75, color=blue, layers=markTwo]

c_3 = circle(D, A) [color=teal, layers=fourStep]

F = intersect(c_3, base, other(A)) [label="4", label_angle=64, color=teal, layers=markFour]

c_4 = circle(F, A) [color=orange, layers=eightStep]

G = intersect(c_4, base, other(A)) [label="8", color=orange, layers=markEight]

c_5 = circle(G, A) [color=blue, layers=sixteenStep]

H = intersect(c_5, base, other(A)) [label="16", color=blue, layers=markSixteen]

c_6 = circle(H, A) [color=teal, layers=thirtyTwoStep]

J = intersect(c_6, base, other(A)) [label="32", color=teal, layers=markThirtyTwo]

c_7 = circle(H, dist(B, J)) [color=orange, layers=reachStep]

R = intersect(c_7, base, far_from(A)) [label="47", label_angle=45, color=orange, layers=markEnd]

c_8 = circle(A, dist(R, D)) [color=blue, layers=leftArc]

c_9 = circle(F, dist(R, D)) [color=teal, layers=rightArc]

P = intersect(c_8, c_9, same_side(rotate(B, A, 90), base)) [label_angle=63, color=purple, layers=meets]
Q = intersect(c_8, c_9, other(P)) [label_angle=290, color=purple, layers=meets]

pq = line(P, Q) [color=purple, width=2, layers=answer]

claim AD = DF
claim perpendicular(PQ, AD)
claim collinear(P, D, Q)
claim DP = DQ
