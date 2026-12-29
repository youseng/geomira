# The workspace

The editor puts the drawing in the center. Use the palette or the command bar to build it, then use the panels to inspect or revise it. The top bar shows the document name and save status.

## Find the right panel

| Panel                    | Use it for                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| [Text](commands.html)    | Read or edit the construction, including commands, styles, layers and checks                    |
| [Objects](objects.html)  | Search definitions, pick inputs, see measurements, check claims and inspect unavailable objects |
| [Layers](layers.html)    | Set visibility and opacity, organize constructions, save views and prepare a lesson             |
| [Write-up](writeup.html) | Edit a problem statement and typeset a solution                                                 |
| Help                     | Look up shortcuts and reopen this documentation                                                 |

Open a closed panel with **View → Show panels** or the **Figure panels** button. On a wide display, drag the divider to adjust its width. Use **×** for more canvas space. On a tablet or phone the panels may start closed.

![View menu open above the Nagel line with Theme and Wrap script lines](../manual/view.png 'The View menu controls the canvas and panels. The construction remains in the Text panel.')

## Move around a large drawing

- With **Move**, drag a free point, a glider or a label. A **left drag on empty space** selects objects fully inside a box.
- To pan with a mouse, drag with the **right or middle button**. **View → Pan canvas** also gives you a dedicated pan mode. Toggle it off to resume picking.
- Zoom with the wheel or the canvas buttons. Press **0** or choose **Fit the figure** to frame the drawing again. Pan and zoom do not consume construction undo steps.
- Switch between saved [views](layers.html) using **[** and **]**. Use [Present](present.html) to rehearse a change without editing the original.

## Find and pin tools

**Ctrl+K** or **⌘K** focuses **Find a tool**. The empty field shows recent choices. Search using a label, identifier, alias, initials, operation or center number. Try `pb`, `circumcentre`, `Lemoine` or `X(8)`. Navigate with the arrows and confirm with **Enter**. The [full palette](palette.html) gives every pick order.

Rest the mouse on a palette button to open the menu of its related tools. Hover over a tool there or give it keyboard focus to preview the steps and text form. Right-click, use **Shift+F10** or hold a touch to keep the card open. Choose **Pin to quick bar** for a regular tool. The bar keeps up to eight pins. Use the card again to unpin. For a tool in a button’s menu, open the menu first and right-click its row. A click on the small arrow, or a second click on the button, keeps the menu open. Each button remembers the tool you used last.

![The Second intersection tool card shows its three picks, command and Pin to quick bar](../manual/pin.png 'Right-clicking keeps the tool card open. Pin a tool to keep it above the palette.')

## Follow a recipe

Search for `isosceles triangle` in **Find a tool**. The command bar lets you edit the three names before you press Enter. You can also try `acute triangle` and `right triangle`.

Choose **Median** in the same search. Pick B and C with **Midpoint**. The guide now shows the name of your midpoint. Choose **Segment** in the guide and pick A and that midpoint. For an Euler line, follow the numbered steps to construct the two centers, then join them. A recipe guides you through tools you operate. A [custom tool](custom.html) runs a saved construction for you.

![An Euler line recipe with numbered picks displayed over a triangle](../manual/recipe-steps.png 'The recipe stays visible while you carry out the steps.')

## Read prompts and messages

The strip under the figure names the active tool, current picks and next input. Eligible lines, circles, conics or sides light up when a tool needs one. If a short message is about to disappear, hover over it or focus it. Long instructions and errors stay until you dismiss them. Look above the workspace for decisions about an update or a recovery copy.

## Set up the editor

In **View → Settings**, select **System**, **Light** or **Dark** for the theme. On a dark canvas the editor lightens drawing colors for contrast. Your file and exports retain their original colors. **Wrap script lines** changes how long definitions fit the panel. Under **More actions** (⋯), **Discovery (beta)** adds the two [searches for geometric relationships](discover.html). Preferences such as panel width, pins and theme belong to this browser.

Open **View → Getting started** to revisit the initial guidance. The document menu leads to [files and recovery](files.html). The book icon opens [Contest Problems](archive.html). **⋯** includes **My tools**, **Shortcuts and tools**, **Documentation**, **About Geomira**, **Language reference** and [diagnostic tools](troubleshooting.html).
