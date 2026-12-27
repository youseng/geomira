# Write a solution beside the figure

Keep the statement, exploration and final argument with the construction. The **Write-up** panel accepts Markdown and TeX-style mathematics. The **Text** panel holds the geometry that draws the figure.

## Write in place

[Open the Nagel line](example:manual/nagel), choose **Write-up** and select **Live**. Click a displayed formula to edit its source. When you close the delimiters or move out of the expression, the typeset version returns. **Source** shows the underlying Markdown throughout the document.

![The Write-up tab open beside the Nagel line with headings, inline notation and a displayed equation](../manual/writeup.png 'Keep the argument in view while testing a change to the triangle.')

## Enter mathematics

Use single dollar signs for a short expression in a sentence. Put double dollar signs on their own lines around a display. For example, paste this into **Source**, then switch to **Live**.

```markdown
## The Nagel point

Take $a=BC$, $b=CA$, $c=AB$ and $s=(a+b+c)/2$.

**Claim.** We have $GN=2IG$.

$$
N=\frac{(s-a)A+(s-b)B+(s-c)C}{s}=3G-2I.
$$

It follows that $N-G=2(G-I)$.
```

A display grows to show every row, including tall fractions. A formula wider than the panel can be panned sideways.

The formula is text you control. Renaming a point or changing a length in the drawing does not recalculate your prose. For a live number on the figure, use [Measurements and marks](measure.html).

## Structure the page

Use one to six hash marks followed by a space for headings, blank lines for paragraphs, a leading dash for a list, asterisks for emphasis and backticks for literal commands. For a numbered solution, start a list with `1.`. The editor uses a restricted Markdown format. HTML, embedded pictures and clickable Markdown links are disabled. Add figures at export time in [PDF handout](pdf.html).

If a formula stays literal, click it or switch to **Source**. Check both dollar delimiters, matching braces and the command spelling. The renderer uses KaTeX. It has limits of 80,000 source characters, 4,000 characters in one formula and 200 formulas, plus a limit on the total rendered output. You can still edit or download the source if formatting fails.

## Start from a contest

Open an [archive problem](archive.html). Its statement is already in **Write-up**. Leave the statement above your work and start a new heading beneath it. Read any placement note before dragging. Check the source link privately when a booklet contains solutions.

## Divide the argument into handout sections

On a line of its own, type three or more dashes. For example, paste the following into **Source** and return to **Live**.

```markdown
Claim 1. The two circles meet at P and Q.
---

Claim 2. The line of centers bisects PQ.
```

A thin **Section break** appears when the caret leaves the line. Select the line to edit the dashes. The [PDF handout](pdf.html) lists the two pieces separately so that you can put a diagram or a new page between them. **Download .md** keeps the original dashes.

Leave no blank line if you prefer. A dash underline still makes a break. Use `#` or an underline of equals signs for a heading. Use `***` for a printed rule. Dashes inside code, display math, lists or quotes stay inside those blocks. Escape the first dash with a backslash to write literal dashes.

## Choose what to send

| You want to give someone                   | Use                                       |
| ------------------------------------------ | ----------------------------------------- |
| Just your text and equations               | **Download .md** in Write-up              |
| Typeset pages with one or several diagrams | **Export → PDF handout…**                 |
| An editable document with the argument     | [Save a .geo copy](files.html)            |
| A shared drawing with optional text        | **Share** and review **Include write-up** |

Sharing omits both the write-up and the saved handout layout by default. Check the preview and the inclusion settings whenever your file contains solutions or teaching notes. See [Present](present.html) for questions and private notes attached to individual views.
