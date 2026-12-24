import { useMemo } from 'react';
import type { CommandDef } from '@geomira/kernel/document';
import type { EditorEnv } from '@geomira/editor/state';
import { toolSample } from '@geomira/editor/tool-sample';
import { sceneBounds } from '@geomira/scene/bounds';
import { fitViewport } from '@geomira/scene/viewport';
import type { Scene } from '@geomira/scene/types';
import { picturePaths } from './scene-picture';

const SIZE = { width: 340, height: 250 };
const MARGIN = 26;

/** The sample and the three parts of its picture, in one view. */
function usePicture(def: CommandDef, commands: readonly CommandDef[], env: EditorEnv) {
  return useMemo(() => {
    const s = toolSample(def, commands, env);
    const all: Scene = {
      ...s.inputs,
      primitives: [...s.inputs.primitives, ...s.helpers.primitives, ...s.made.primitives],
    };
    const view = { size: SIZE, viewport: fitViewport(sceneBounds(all), SIZE, MARGIN) };
    const points = (scene: Scene) =>
      picturePaths(scene, view).flatMap((p) => {
        const name = scene.primitives.find((x) => x.id === p.id)?.name;
        return p.path.kind === 'dot' && name !== undefined ? [{ at: p.path.c, name }] : [];
      });
    return {
      missing: s.missing,
      parts: [
        ['helper', picturePaths(s.helpers, view), []],
        ['input', picturePaths(s.inputs, view), points(s.inputs)],
        ['made', picturePaths(s.made, view), points(s.made)],
      ] as const,
    };
  }, [def, commands, env]);
}

/** What a tool makes on a sample figure: its inputs, its helpers dashed, its results in colour. */
export function ToolPicture(p: {
  readonly def: CommandDef;
  readonly commands: readonly CommandDef[];
  readonly env: EditorEnv;
}) {
  const { parts, missing } = usePicture(p.def, p.commands, p.env);
  return (
    <>
      <svg
        className="tool-picture"
        viewBox={`0 0 ${String(SIZE.width)} ${String(SIZE.height)}`}
        role="img"
        aria-label={`${p.def.name} on a sample figure`}
      >
        {parts.map(([part, paths, names]) => (
          <g key={part} className={`pic-${part}`}>
            {paths.map((x, i) => (
              <path key={i} className={x.dot ? 'pic-dot' : 'pic-line'} d={x.d} />
            ))}
            {names.map(({ at, name }) => (
              <text key={name} x={at.x + 6} y={at.y - 6}>
                {name}
              </text>
            ))}
          </g>
        ))}
      </svg>
      {missing.length > 0 && (
        <p className="maker-problem" role="status">
          Undefined on this sample. {missing[0]}
        </p>
      )}
    </>
  );
}
