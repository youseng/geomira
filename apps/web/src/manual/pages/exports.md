# Export diagrams

A worksheet needs crisp labels at small sizes. A forum post needs the right Asymptote dialect. The **Export** menu offers four diagram formats and a separate [PDF handout](pdf.html) for a drawing with its write-up.

## Choose what to send

| Destination                              | Choose                            | What to check                                                       |
| ---------------------------------------- | --------------------------------- | ------------------------------------------------------------------- |
| Slides, a web page or a vector editor    | **SVG**                           | Label placement in the destination app, especially if fonts differ. |
| Chat, an image upload or a fixed preview | **PNG**                           | Pixel dimensions and embedded construction text.                    |
| A LaTeX solution                         | **TikZ**                          | A snippet for your existing file or a complete document.            |
| A local Asymptote file or an AoPS post   | **Asymptote**                     | Which library the destination provides.                             |
| A complete solution sheet                | **PDF handout…**                  | Text, questions, views, page breaks and framing.                    |
| A construction someone can drag          | [**Share .geo file**](files.html) | Inclusion of the write-up and any private notes.                    |

## Frame the result

[Open the Nagel line](example:manual/nagel). Hide any auxiliary objects that give away the argument. Keep the four centers visible. Drag their labels clear of the line, then pan and zoom to leave space around the triangle. Shown measurements, marks and saved drawing can all affect the result.

Open **Export** and choose a format. The diagram uses your current view. A line continues to the edge of that frame. If a vertex lies outside it, close the dialog, use **Fit**, then reframe. Dark canvas users get the light version for paper. Read any warnings above the output. For a missing object, inspect its inputs in **Objects** before exporting again.

## SVG and PNG

Use **SVG** for a vector figure that can grow with a slide. Choose **Copy** for the source or **Download** for an SVG file. To check the result quickly, open the file in a browser and zoom in on the smallest angle mark.

For **PNG**, choose **1×**, **2×** (default) or **3×**. The dialog shows the resulting dimensions. Doubling the ratio doubles both pixel dimensions and keeps the same portion of the drawing visible. To leave more space around a point, zoom out in Geomira first.

![PNG export showing three pixel ratios and the output size](../manual/png.png 'This view at 2× gives a 1672 by 1326 pixel image.')

> **Sharing a question with students?** Select **Image only** in the PNG dialog. The downloaded image keeps the chosen resolution and omits the construction. By default the PNG embeds the construction, including hidden objects, comments and questions. Both options leave out the write-up, handout layout and private view notes.

SVG and PNG show text box formulas as plain text. For example, `\frac {1}{2}` appears as `1/2`. TikZ and Asymptote keep supported formulas in TeX. A warning names each box that uses a plain text fallback. Check its notation, or choose [PDF handout](pdf.html) for typeset formulas.

## TikZ for a solution

1. Choose **Export → TikZ → Snippet** to use the figure inside an existing document.
2. Follow the package instructions at the top of the source. Put `\usepackage{tikz}` and `\usepackage{amssymb}` in your preamble. Copy the `tikzpicture` into the body or download the snippet and use `\input{the-nagel-line.tikz.tex}` with its actual file name.
3. For a separate figure file choose **Standalone document**. Compile that file directly. Check primes, degree symbols and subscripts on the rendered page.

![A TikZ snippet with the package list, drawing commands and Copy button](../manual/tikz.png 'Switch to Standalone document to include the surrounding LaTeX document.')

If a symbol appears as `?`, read the export warning and the comment in the generated code. Substitute a supported label in the drawing or edit the command in the exported file.

## Asymptote for AoPS

Choose **Standalone** for a local file. With Asymptote installed, save the file in a working directory and run the command shown in its first lines, for example `asy -f pdf the-nagel-line.asy`. The output uses named pairs and can supply computed coordinates for constructions that have no direct Asymptote equivalent. Re-export after changing the original figure.

![Standalone Asymptote output with the compilation command and the second dialect beside it](../manual/asymptote.png 'Choose the AoPS dialect before copying into a forum post.')

For Art of Problem Solving, choose **AoPS (olympiad.asy)**. Copy the generated source into the post’s Asymptote block between `[asy]` and `[/asy]`. Preview the post and check the text and intersections. This dialect expects the forum’s `olympiad.asy` library. A standard local installation may lack it.

Keep the [editable .geo file](files.html) alongside any published image or code. That is where you can change a hypothesis and see the rest of the construction update.
