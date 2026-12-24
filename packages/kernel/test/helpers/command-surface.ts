import * as command from '../../src/command';
import * as commandEdit from '../../src/command-edit';
import * as commandExpand from '../../src/command-expand';
import * as commandLoop from '../../src/command-loop';
import * as commandMake from '../../src/command-make';
import * as commandRestore from '../../src/command-restore';

/** The runtime names of the command modules (ADR-0279, ADR-0280), for exports.test.ts. */
export const COMMAND_SURFACE: Record<string, { module: object; names: string[] }> = {
  './command': {
    module: command,
    names: [
      'FIGURE_ONLY',
      'commandProblem',
      'commandSize',
      'commandStyle',
      'inputCapability',
      'inputKinds',
      'mainStep',
      'neededSteps',
      'resultSteps',
      'stepId',
      'stepProblem',
      'stepTool',
    ],
  },
  './command-edit': {
    module: commandEdit,
    names: ['commandUsers', 'expandObject', 'removeCommand', 'setCommand'],
  },
  './command-loop': { module: commandLoop, names: ['commandRows', 'roundName'] },
  './command-make': {
    module: commandMake,
    names: ['askForNumber', 'askForStep', 'commandClosure', 'fixedNumbers', 'makeCommand'],
  },
  './command-restore': { module: commandRestore, names: ['restoreCommands'] },
  './command-expand': {
    module: commandExpand,
    names: ['expandDocument', 'freshName', 'inlineCommands', 'usesCommand'],
  },
};
