@version 1
@title "One point, three names"
@layer image = image(f, main)
@layer twice = image(f, image) [visible=false]
@view source [layers=main] [ask="Where do B and C go under the √(bc) map at A?"]
@view swap [layers=main,image] [ask="Why is the image of the blue circle the line BC?"]
@view repeat [layers=main,image,twice] [ask="What happens when we apply the same map twice?"]
A = (-1, 4) [noimage]
B = (-4, -1)
C = (4, -1)
s_1 = segment(A, B) [color=gray, noimage]
s_2 = segment(A, C) [color=gray, noimage]
s_3 = segment(B, C) [color=gray, noimage]
g = circumcircle(A, B, C) [color=blue]
f = sqrt_bc(A, B, C)
