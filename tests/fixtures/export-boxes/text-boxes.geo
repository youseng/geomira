@version 1
@title "Text boxes"
A = (0, 0)
B = (4, 0)
c = circle(A, B)
t = text((-3, 3), "Area = $$\\pi r^2$$\nwhere $$r = \\frac{AB}{2}$$ and $$\\angle ABC = 90^\\circ$$") [box, fill=yellow, size=18]
u = text((1, -1), "half: $$\\frac{1}{") [box, font=serif, color=red]
v = text((-4, -2), "[1] mono, $$x_1^2 + y'^2 \\le \\sqrt{2}$$\n\n* $$\\{x\\} \\in \\mathbb{R}$$ & 50% #1 ~ \"q\"") [box, font=mono, size=12, box_width=160, fill="#ccddff"]
w = text((2, 3), "M_a")
