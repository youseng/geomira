/**
 * The public surface of @geomira/editor (SPEC §12): each subpath and the runtime names it
 * exports. options.ts, robust.ts, checks.ts and order.ts are internal (no subpath).
 */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import pkg from '../package.json' with { type: 'json' };
import * as toolDemoMod from '../src/tool-demo';
import * as stateMod from '../src/state';
import * as editMod from '../src/edit';
import * as resultMod from '../src/result';
import * as historyMod from '../src/history';
import * as toolStateMod from '../src/tool-state';
import * as toolsMod from '../src/tools';
import * as machineMod from '../src/machine';
import * as choiceMod from '../src/choice';
import * as createMod from '../src/create';
import * as dragMod from '../src/drag';
import * as dragEditMod from '../src/drag-edit';
import * as uiEditMod from '../src/ui-edit';
import * as claimEditMod from '../src/claim-edit';
import * as roundingMod from '../src/rounding';
import * as namesMod from '../src/names';
import * as autosaveMod from '../src/autosave';
import * as persistenceMod from '../src/persistence';
import * as shareMod from '../src/share';
import * as reportMod from '../src/report';
import * as commandMod from '../src/command';
import * as moveMod from '../src/move-such-that';
import * as traceMod from '../src/trace';
import * as claimToolMod from '../src/claim-tool';
import * as claimBarMod from '../src/claim-bar';
import * as keymapMod from '../src/keymap';
import * as panelsMod from '../src/panels';
import * as restoreMod from '../src/restore';
import * as toolGroupsMod from '../src/tool-groups';
import * as toolFamiliesMod from '../src/tool-families';
import * as promptMod from '../src/prompt';
import * as previewMod from '../src/preview';
import * as parametersMod from '../src/parameters';
import * as presentMod from '../src/present';
import * as viewsMod from '../src/views';
import * as discoveryMod from '../src/discovery';
import * as styleCardMod from '../src/style-card';
import * as textDraftMod from '../src/text-draft';
import * as scriptInkMod from '../src/script-ink';
import * as textBoxMod from '../src/text-box';
import * as measurementsMod from '../src/measurements';
import * as selectionActionsMod from '../src/selection-actions';
import * as selectionToolMod from '../src/selection-tool';
import * as ownToolMod from '../src/own-tool';
import * as toolExamplesMod from '../src/tool-examples';
import * as toolLoopsMod from '../src/tool-loops';
import * as toolLibraryMod from '../src/tool-library';
import * as toolMakerMod from '../src/tool-maker';
import * as toolSampleMod from '../src/tool-sample';
import * as toolSearchMod from '../src/tool-search';
import * as toolFormMod from '../src/tool-form';
import * as selectionBuildMod from '../src/selection-build';
import * as pickTargetsMod from '../src/pick-targets';

const SURFACE: Record<string, { module: object; names: string[] }> = {
  './tool-demo': { module: toolDemoMod, names: ['toolDemo'] },
  './trace': {
    module: traceMod,
    names: [
      'EMPTY_TRACE',
      'traceOptions',
      'configureTrace',
      'traceSelection',
      'drawTraces',
      'addTraceFit',
      'traceInput',
      'moveTrace',
      'traceFraction',
      'traceHints',
      'restoreTrace',
    ],
  },
  './move-such-that': {
    module: moveMod,
    names: [
      'movablePoints',
      'prepareMove',
      'checkMove',
      'applyMove',
      'refineMove',
      'scanMove',
      'MAX_MOVE_CONDITIONS',
      'MOVE_DECIMALS',
    ],
  },
  './state': {
    module: stateMod,
    names: ['LOG_LENGTH', 'createEditor', 'envFor', 'evaluationOf', 'reevaluate', 'withDocument'],
  },
  './edit': { module: editMod, names: ['applyEdit'] },
  './result': { module: resultMod, names: ['done', 'refuse', 'viewportProblem'] },
  './history': {
    module: historyMod,
    names: ['EMPTY_HISTORY', 'HISTORY_LIMIT', 'amendLast', 'dropLast', 'record', 'redo', 'undo'],
  },
  './tool-state': { module: toolStateMod, names: ['DEFAULT_CLAIM_KIND', 'idleTool'] },
  './tools': { module: toolsMod, names: ['TOOLS', 'toolUI'] },
  './machine': { module: machineMod, names: ['claimToolKinds', 'stepsOf', 'toolInput'] },
  './choice': { module: choiceMod, names: ['ROBUST_SIGMAS', 'chooseSelectors'] },
  './create': {
    module: createMod,
    names: ['createdPoint', 'freePoint', 'gliderAt', 'gridOf', 'intersectionAt'],
  },
  './drag': {
    module: dragMod,
    names: [
      'chainScale',
      'dragBase',
      'isFreePoint',
      'dragDefinition',
      'dragGrid',
      'positionOf',
      'roundedDefinition',
      'withinRounding',
    ],
  },
  './drag-edit': { module: dragEditMod, names: ['dragEdit'] },
  './ui-edit': { module: uiEditMod, names: ['uiEdit'] },
  './claim-edit': {
    module: claimEditMod,
    names: ['addAssumption', 'addClaim', 'removeAssumption', 'removeClaim', 'renameClaim'],
  },
  './rounding': {
    module: roundingMod,
    names: [
      'ROUNDING_PX',
      'decimalText',
      'floorLog10',
      'gridExponent',
      'parameterStep',
      'pow10',
      'roundTo',
    ],
  },
  './names': { module: namesMod, names: ['freshName'] },
  './autosave': {
    module: autosaveMod,
    names: ['EMPTY_SLOTS', 'afterEdit', 'openSession', 'restorePrevious', 'save', 'shouldSave'],
  },
  './persistence': {
    module: persistenceMod,
    names: [
      'EMPTY_RECOVERY',
      'RETENTION',
      'commitRevision',
      'documentHead',
      'recoverRevision',
      'retainRevisions',
    ],
  },
  './share': {
    module: shareMod,
    names: ['SHARE_LIMITS', 'SHARE_PREFIX', 'decodeShare', 'encodeShare', 'encodeShareChecked'],
  },
  './report': { module: reportMod, names: ['debugReport'] },
  './command': {
    module: commandMod,
    names: ['MAX_COMPLETIONS', 'acceptCompletion', 'completions', 'runCommand'],
  },
  './keymap': { module: keymapMod, names: ['KEYMAP', 'helpSections', 'keyAction', 'keyText'] },
  './panels': {
    module: panelsMod,
    names: ['claimRows', 'hypothesisRows', 'objectsByLayer', 'searchObjects', 'statementLines'],
  },
  './restore': { module: restoreMod, names: ['openAtStartup', 'restoreOffer', 'restoredSession'] },
  './tool-families': {
    module: toolFamiliesMod,
    names: ['TOOL_FAMILIES', 'familyFace', 'toolFamily'],
  },
  './tool-groups': { module: toolGroupsMod, names: ['TOOL_GROUPS', 'keyCap', 'toolGroup'] },
  './prompt': { module: promptMod, names: ['toolPrompt'] },
  './claim-tool': {
    module: claimToolMod,
    names: [
      'CLAIM_VALUE_KINDS',
      'REPEATING_CLAIM_KINDS',
      'claimArgs',
      'claimSteps',
      'claimToolKinds',
      'claimValue',
      'secondPointStep',
      'toolValue',
      'typedKey',
    ],
  },
  './claim-bar': {
    module: claimBarMod,
    names: [
      'MAX_CLAIM_COMPLETIONS',
      'SHORT_CLAIM_FORMS',
      'claimCompletions',
      'claimForms',
      'claimLine',
      'runClaimText',
    ],
  },
  './preview': { module: previewMod, names: ['toolPreview'] },
  './discovery': {
    module: discoveryMod,
    names: ['branchChooser', 'branchFixEdit', 'factEdit'],
  },
  './style-card': { module: styleCardMod, names: ['cardEdit', 'cardNameProblem', 'fixedName'] },
  './measurements': { module: measurementsMod, names: ['measurementRows'] },
  './selection-tool': { module: selectionToolMod, names: ['TOOL_ALTERNATIVES', 'chooseTool'] },
  './selection-actions': {
    module: selectionActionsMod,
    names: [
      'SELECTION_NAMES',
      'layerNameProblem',
      'nextLayerName',
      'selectableIds',
      'selectionEdit',
      'selectionSummary',
    ],
  },
  './parameters': {
    module: parametersMod,
    names: ['SLIDER_STEPS', 'parameterChange', 'parameterRows', 'sliderText'],
  },
  './present': {
    module: presentMod,
    names: [
      'boardParameters',
      'canReset',
      'presentAction',
      'presentDocument',
      'presentScene',
      'privateWarning',
      'questionAt',
      'startPresent',
      'stepCount',
    ],
  },
  './views': {
    module: viewsMod,
    names: [
      'askFirst',
      'currentView',
      'cycleView',
      'deleteView',
      'duplicateOpenedView',
      'openView',
      'renameView',
      'saveView',
      'selectedPreview',
      'selectedView',
      'setViewLayer',
      'showFromView',
      'suggestedViewName',
      'switchView',
      'useViewFraming',
      'viewOf',
      'viewPreviews',
      'viewShown',
    ],
  },
  './text-draft': {
    module: textDraftMod,
    names: [
      'applied',
      'atPause',
      'canApply',
      'draftOf',
      'follow',
      'hasEdits',
      'isStale',
      'onApplyNow',
      'settled',
      'typedInto',
    ],
  },
  './text-box': { module: textBoxMod, names: ['textBoxStep', 'textOf'] },
  './own-tool': {
    module: ownToolMod,
    names: [
      'activeTool',
      'missingCommands',
      'ownCalls',
      'ownCommands',
      'ownDefinition',
      'ownEnv',
      'ownNumbers',
      'ownUI',
      'resultName',
      'sameDefinition',
    ],
  },
  './tool-examples': { module: toolExamplesMod, names: ['EXAMPLE_TOOLS', 'toolExamples'] },
  './tool-loops': { module: toolLoopsMod, names: ['setTimes', 'toggleRepeat'] },
  './tool-library': {
    module: toolLibraryMod,
    names: [
      'mentioned',
      'mergeTools',
      'ownedTools',
      'printLibrary',
      'readLibrary',
      'removeTool',
      'saveTool',
      'updateFigure',
      'withTyped',
    ],
  },
  './tool-maker': {
    module: toolMakerMod,
    names: [
      'EMPTY_DRAFT',
      'draftFromText',
      'draftOf',
      'draftText',
      'newStep',
      'newToolName',
      'readDraft',
      'stepTools',
    ],
  },
  './tool-sample': {
    module: toolSampleMod,
    names: ['toolSample'],
  },
  './tool-search': {
    module: toolSearchMod,
    names: [
      'KIMBERLING_NAMES',
      'RECIPES',
      'SEARCH_LIMIT',
      'TOOL_ALIASES',
      'initialsOf',
      'searchTools',
      'searchWords',
    ],
  },
  './tool-form': { module: toolFormMod, names: ['toolForm'] },
  './selection-build': {
    module: selectionBuildMod,
    names: ['buildFromSelection', 'selectionPreview', 'selectionStarts', 'selectionSuggestions'],
  },
  './pick-targets': { module: pickTargetsMod, names: ['pickTargets'] },
  './script-ink': {
    module: scriptInkMod,
    names: ['onlyInkChanged', 'scriptDocument', 'withScriptInk'],
  },
};

describe('@geomira/editor subpath surface', () => {
  it('package.json exports exactly the root and these subpaths', () => {
    expect(Object.keys(pkg.exports).sort()).toEqual(['.', ...Object.keys(SURFACE)].sort());
  });

  it('each subpath file exists and exports exactly its names', () => {
    for (const [path, { module, names }] of Object.entries(SURFACE)) {
      const file = (pkg.exports as Record<string, string>)[path] ?? '';
      expect(existsSync(fileURLToPath(new URL(`../${file}`, import.meta.url))), path).toBe(true);
      expect(Object.keys(module).sort(), path).toEqual([...names].sort());
    }
  });
});
