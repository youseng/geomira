/** Order in the directory and at the foot of an article. Each slug is a permanent URL. */
export interface Chapter {
  group: string;
  slug: string;
  title: string;
  words: string;
}

function group(name: string, entries: [string, string, string][]): Chapter[] {
  return entries.map(([slug, title, words]) => ({ group: name, slug, title, words }));
}
export const chapters = [
  ...group('Start here', [
    ['index', 'Overview', 'home documentation help guide manual'],
    ['geogebra', 'From GeoGebra', 'ggb migration algebra protocol syntax import export'],
    ['basics', 'Basics', 'segment point glider line ray parallel polygon first triangle circle'],
    [
      'workspace',
      'Workspace',
      'pan zoom fit settings theme panels guide quick bar recent pin search',
    ],
    ['phone', 'Phone and pen', 'mobile touch pencil gestures tablet hold long press ipad'],
    [
      'objects',
      'Objects and styles',
      'select edit labels properties hidden opacity colour color style name delete undo',
    ],
  ]),
  ...group('Construct', [
    [
      'intersections',
      'Intersections',
      'second intersection selectors other near side branch root pair tangent',
    ],
    [
      'conditions',
      'Conditions and Move',
      'move such that plot snap point satisfying a condition param slider solution glider',
    ],
    [
      'triangles',
      'Triangle geometry',
      'bisector centers centres symmedian excenter excentre nine-point isogonal',
    ],
    [
      'kimberling',
      'Kimberling centers',
      'etc encyclopedia X n triangle centres index number nagel spieker',
    ],
    [
      'circles',
      'Circles and conics',
      'common tangent radical axis similitude chord cline arc midpoint arc_midpoint semicircle ellipse hyperbola parabola focus foci directrix confocal',
    ],
    [
      'maps',
      'Transformations',
      'map rotate homothety reflection translation spiral similarity composition inverse',
    ],
    [
      'inversion',
      'Whole-figure inversion',
      'invert power maps layer from transform orthocenter swap fix',
    ],
    [
      'projective',
      'Projective geometry',
      'pole polar line at infinity harmonic conjugate ideal cross ratio',
    ],
    [
      'layers',
      'Layers and views',
      'visibility derived layer transform image hide lock saved views steps',
    ],
  ]),
  ...group('Investigate', [
    [
      'measure',
      'Measurements and marks',
      'distance angle directed degree ratio area power radius text box annotation mark draw ink',
    ],
    ['trace', 'Trace and fit', 'locus trajectory playback animate envelope conic fit'],
    ['discover', 'Discovery', 'what is special find facts hunt find positions hidden relations'],
    [
      'claims',
      'Claims and assumptions',
      'claim result marks hypotheses undefined unknown degenerate',
    ],
  ]),
  ...group('Build with text', [
    [
      'commands',
      'Commands and Text',
      'autocomplete script draft command bar syntax apply greek alias',
    ],
    [
      'custom',
      'Make your own tools',
      'my tools library commands defaults repeat otherwise macro maker import export',
    ],
  ]),
  ...group('Write and teach', [
    ['writeup', 'Write-up', 'write up markdown latex katex typeset formula solution statement'],
    [
      'pdf',
      'PDF handouts',
      'pdf handout export writeup write up print paper author layout diagrams',
    ],
    [
      'present',
      'Present and project',
      'coach lesson board projector remote pen laser ghost focus freeze private notes teacher clicker',
    ],
    [
      'archive',
      'Contest archive',
      'examples problem IMO ISL IGO EGMO APMO RMM BMO JBMO USAMO TST TSTST China Vietnam Iran CMO',
    ],
  ]),
  ...group('Save and share', [
    [
      'exports',
      'Diagram exports',
      'svg png tikz asymptote aoPS asy image clipboard download background',
    ],
    [
      'files',
      'Files, links and recovery',
      'save as duplicate drafts local backup history import geo sharing privacy recovery',
    ],
    [
      'offline',
      'Install and update',
      'offline download standalone app PWA reload single file network',
    ],
    [
      'troubleshooting',
      'Troubleshooting',
      'errors diagnostics debug issue report bug missing objects undefined recovery',
    ],
  ]),
  ...group('Reference', [
    ['palette', 'Tool palette', 'tools picker toolbar all pick order keyboard shortcuts recipes'],
    ['keyboard', 'Keyboard shortcuts', 'hotkey key commands editing view clicker board'],
    ['functions', 'Functions', 'functions reference signature calls arguments examples'],
    ['language', 'Language', 'grammar syntax notation tool selector attribute version definitions'],
  ]),
];
import type { Result } from '../../src/manual/search';
export type { Result };
export interface Section {
  id: string;
  title: string;
}
export interface Page extends Chapter {
  heading: string;
  intro: string;
  body: string;
  toc: Section[];
}
export interface Manual {
  pages: Page[];
  search: Result[];
}
