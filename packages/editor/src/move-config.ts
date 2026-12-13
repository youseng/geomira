/** Shared by the Move form, command parser and numerical search. */
export const MAX_MOVE_CONDITIONS = 4;
export const MOVE_DECIMALS = 10;

export function moveCountError(count: number): string | undefined {
  if (count < 1 || count > MAX_MOVE_CONDITIONS)
    return 'Enter between 1 and ' + String(MAX_MOVE_CONDITIONS) + ' conditions.';
  return undefined;
}
