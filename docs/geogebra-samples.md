# GeoGebra Import interoperability sample

These public files exercise 17 GeoGebra commands across 42 input and output signatures. The sample includes 12 Geometry, 11 Classic and one Suite file. Each link identifies the source revision. No third-party worksheets are bundled with Geomira.

## Import and edit checks

Open a listed file with **File → GeoGebra Import…**. Compare the ready and skipped counts with its row. Check the details, import and save a native copy. Reopen it, move a free point, then drag any points constrained to paths. Check that dependent geometry updates and the gliders stay on their carriers.

For the automated sample, the browser reader converted each archive locally, printed and read the portable drawing, evaluated it and laid it out at 980 × 740. The table counts source objects. Native helper marks do not increase the imported count. The separate motion check started each trial from the original drawing, moving each handle by (+0.011, −0.007) and (−0.011, +0.007) in world coordinates. It checked for undefined objects and tested the resulting path positions against the corresponding circle or line, including segment bounds.

| Source                                                                                                                                                                 |   Saved | Imported | Skipped | Free points | Gliders |   Edits |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------: | -------: | ------: | ----------: | ------: | ------: |
| [2024-csmc-p1.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2024-CSMC-P1.ggb)                       |      25 |       25 |       0 |           2 |       3 |      10 |
| [2024-csmc-p6.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2024-CSMC-P6.ggb)                       |      25 |       25 |       0 |           2 |       3 |      10 |
| [2025-cgmo-p2.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-CGMO-P2.ggb)                       |      40 |       40 |       0 |           2 |       2 |       8 |
| [2025-cgmo-p8.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-CGMO-P8.ggb)                       |      34 |       34 |       0 |           3 |       0 |       6 |
| [2025-cnmo-d1p1.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-CNMO-D1P1.ggb)                   |      28 |       28 |       0 |           3 |       1 |       8 |
| [2025-cnmo-d2p2.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-CNMO-D2P2.ggb)                   |      22 |       22 |       0 |           2 |       3 |      10 |
| [2025-csmc-p2.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-CSMC-P2.ggb)                       |      34 |       34 |       0 |           4 |       0 |       8 |
| [2025-smo-g1p3.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-SMO-G1P3.ggb)                     |      33 |       33 |       0 |           2 |       2 |       8 |
| [2025-smo-g1p6.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-SMO-G1P6.ggb)                     |      26 |       26 |       0 |           3 |       1 |       8 |
| [2025-smo-g2p4.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-SMO-G2P4.ggb)                     |      38 |       38 |       0 |           3 |       1 |       8 |
| [2025-smo-g2p5.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-SMO-G2P5.ggb)                     |      24 |       24 |       0 |           3 |       0 |       6 |
| [2025-wmo-p1.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-WMO-P1.ggb)                         |      22 |       22 |       0 |           3 |       1 |       8 |
| [2025-wmo-p7.ggb](https://github.com/silvzgon/Geogebra_in_Mathematical_Olympiad/blob/be356a4703ba987a1a7ff46d175481be3d7784f5/2025-WMO-P7.ggb)                         |      30 |       30 |       0 |           3 |       1 |       8 |
| [abjtog-example-2-3.ggb](https://github.com/Satvik-Chintapalli/ABJTOG_Geogebra_Files/blob/f32e2a212b66dcb88ae4a0fcf0fc8fb96533ce62/Examples/Example%202.3.ggb)         |      22 |       22 |       0 |           3 |       0 |       6 |
| [abjtog-example-2-5.ggb](https://github.com/Satvik-Chintapalli/ABJTOG_Geogebra_Files/blob/f32e2a212b66dcb88ae4a0fcf0fc8fb96533ce62/Examples/Example%202.5.ggb)         |      50 |       50 |       0 |           3 |       8 |      22 |
| [abjtog-problem-1.ggb](https://github.com/Satvik-Chintapalli/ABJTOG_Geogebra_Files/blob/f32e2a212b66dcb88ae4a0fcf0fc8fb96533ce62/Problems/Problem%201.ggb)             |      12 |       12 |       0 |           3 |       2 |      10 |
| [abjtog-problem-2.ggb](https://github.com/Satvik-Chintapalli/ABJTOG_Geogebra_Files/blob/f32e2a212b66dcb88ae4a0fcf0fc8fb96533ce62/Problems/Problem%202.ggb)             |      24 |       24 |       0 |           7 |       3 |      20 |
| [china-mo-2020-p2.ggb](https://github.com/ZeusDM/latex-problems/blob/07cc1a8d544094baf963d860be6a9bcafa059a9b/problems/math/china/mo/2020/2/diagram1.ggb)              |      75 |       74 |       1 |           0 |       4 |       8 |
| [imo-2026-p2.ggb](https://github.com/Mars723/codex-geogebra-geometry/blob/00fdbb2de4839382244c4edf868a25f2e7bf312f/examples/imo-2026-problem-2/imo-2026-problem-2.ggb) |      62 |       62 |       0 |           3 |       0 |       6 |
| [isl-2017-g7-v2.ggb](https://github.com/ZeusDM/latex-problems/blob/07cc1a8d544094baf963d860be6a9bcafa059a9b/problems/math/imosl/2017/G7/G7.2017.V2.ggb)                |      57 |       57 |       0 |           3 |       1 |       8 |
| [isl-2017-g7.ggb](https://github.com/ZeusDM/latex-problems/blob/07cc1a8d544094baf963d860be6a9bcafa059a9b/problems/math/imosl/2017/G7/G7.2017.ggb)                      |      45 |       45 |       0 |           2 |       3 |      10 |
| [obm-2019-p6.ggb](https://github.com/ZeusDM/latex-problems/blob/07cc1a8d544094baf963d860be6a9bcafa059a9b/problems/math/brazil/mo/2019/6/OBM%202019%2C%20P6.ggb)        |      43 |       43 |       0 |           3 |       2 |      10 |
| [rmm-2020-p1.ggb](https://github.com/ZeusDM/latex-problems/blob/07cc1a8d544094baf963d860be6a9bcafa059a9b/problems/math/rmm/2020/1/rmm2020_1.ggb)                       |      49 |       49 |       0 |           2 |       1 |       6 |
| [usemo-2019-p1.ggb](https://github.com/ZeusDM/latex-problems/blob/07cc1a8d544094baf963d860be6a9bcafa059a9b/problems/math/usemo/2019/1/diagram1.ggb)                    |      53 |       47 |       6 |           0 |       5 |      10 |
| **Total**                                                                                                                                                              | **873** |  **866** |   **7** |      **64** |  **47** | **222** |

G in China MO 2020 P2 had three non-finite saved coordinates. Its two defining objects overlap along a segment. The six skipped pen strokes in USEMO 2019 P1 were hidden. All other objects imported. There were no undefined or undrawable objects after conversion.

All 222 edits moved the intended handle. All 94 path checks passed, including 54 on circles, 18 on lines and 22 on segments. These small edits test preserved constraints in Geomira. They do not measure rendering equivalence, large drags through singularities or coincident branches in GeoGebra. The [decision record](adr/0317-geogebra-import.md) covers limitations and proposed extensions.
