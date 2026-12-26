# Commands and Text

Use the command bar for the next object in a drawing. Open **Text** to see the figure as a sequence of definitions, edit an earlier step or paste a complete construction.

## Add to a figure

[Open a triangle](example:manual/triangle). Click the canvas, press `/` and type this into the bar. Press **Enter** once.

```geo
M = midpoint(B, C); h = line(A, M); G = centroid(A, B, C)
```

Use parentheses for calls. If you enter `orthocenter ABC`, the suggested repair is `H = orthocenter(ABC)`. Here `ABC` supplies the three points together. You can also write `H = orthocenter(A, B, C)`.

The three definitions share one entry. Move B. Both M and G follow it. Enter `claim collinear(A, M, G)` and open **Objects** to check it. See [Claims](claims.html) for why a result can change.

While typing, use the arrow keys to highlight a completion and **Tab** to insert it. **Enter** runs the bar and **Escape** clears it. A diagnostic leaves the entry available to correct. For a construction without a supplied name, Geomira can choose one. Give important objects explicit names so that later steps can refer to them.

## Read the script

![Text panel with the construction written in dependency order](../manual/text.png 'Select Text after using a palette tool to see what Geomira wrote.')

| Input                                        | Meaning                                                   |
| -------------------------------------------- | --------------------------------------------------------- |
| `points A B C`                               | Create free points with these names                       |
| `triangle A B C [acute]`                     | Build a triangle with an acute assumption                 |
| `M_a = midpoint(B, C)`                       | Name a construction with a subscript                      |
| `ω = circumcircle(A, B, C)`                  | Name a circle using a Greek letter. You can type `\omega` |
| `l = line(A, M_a) [color=blue, dash=dashed]` | Set the appearance inline                                 |
| `style l [hidden]`                           | Keep its dependencies while hiding it                     |
| `label M_a "M"`                              | Change the displayed label while retaining the name       |
| `# midpoint of BC`                           | Leave a comment on its own line or after a statement      |

These are examples of syntax. Use a fresh file when starting with free points. For shorter input, try `midpoint(BC)` or `line AB`. When a name could be read in more than one way, supply each argument separately. Use [Intersections](intersections.html) for two-output assignments and selectors.

For contest notation, try [three live relations](claims.html#check-three-relations-on-one-triangle). Type `\cap` for `∩`, `||` for `∥` or `angle ABC` for `∠ABC`. Use `intersect(AB, CD)` when writing the full call.

## Edit a definition

1. In **Text**, find the definition to change. Read earlier lines to check the names it depends on.
2. Use **Ctrl+Space** for completions. Choose with ↑ or ↓. Press **Tab** or **Enter** to accept, **Escape** to dismiss. See [Keyboard shortcuts](keyboard.html) for the other editing controls.
3. A valid script updates the drawing after a short pause. **Apply text** or **Ctrl+Enter** applies it immediately and formats it. Consecutive typing in one editing session is grouped for Undo.
4. If you pasted a command-bar sequence, choose **Convert command separators to lines** to give each statement its own line. This is useful when a later line refers to several earlier objects.

![Text editor with its built-in help expanded](../manual/editor-help.png 'Formatting and applying are explicit actions. A valid draft can update the diagram while you type.')

## Resolve a draft warning

A syntax error leaves the last valid drawing on the canvas. Follow the first diagnostic, then check later lines again. A valid definition with coincident inputs can still describe an undefined object. Read its reason in **Objects**.

If the figure changed while you were typing, copy any text you want to keep before choosing between the draft and the latest drawing. **Revert text** restores the current drawing’s script. An unapplied draft can be missing from a file, a link or a presentation. See [Recovery](files.html) before closing the page.

## Go further

- Use [Functions](functions.html) for signatures and worked inputs. The [language reference](language.html) includes directives, expressions, older Geomdraw notation and file versions.
- Use [Move such that](conditions.html), [Trace](trace.html) and [Discovery](discover.html) for searches you can start from the bar.
- If a command takes ten lines to explain each time, [define it as your own tool](custom.html).
