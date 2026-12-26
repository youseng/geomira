import { expect, it } from 'vitest';
import { boardKey, BOARD_KEYS, shortcut } from '../src/present/keymap';

function key(key: string, shift = false, ctrl = false) {
  return boardKey({ key, shift, ctrl, alt: false });
}

it('maps clicker keys, ordinary keyboard alternatives and presentation shortcuts independently', () => {
  for (const k of [' ', 'ArrowRight', 'PageDown', 'Enter']) expect(key(k)).toBe('next');
  for (const k of ['PageUp', 'ArrowLeft']) expect(key(k)).toBe('back');
  expect(key(' ', true)).toBe('back');
  expect(key('Home')).toBe('first');
  expect(key('End')).toBe('last');
  expect(key('R')).toBe('reset');
  expect(key('v')).toBe('move');
  expect(key('p')).toBe('pen');
  expect(key('L')).toBe('laser');
  expect(key('f')).toBe('focus');
  expect(key('p', false, true)).toBeUndefined();
  expect(key('f', false, true)).toBeUndefined();
  expect(key('F5')).toBe('ignore');
  expect(key('Escape')).toBe('cancel');
  expect(key('0')).toBe('homeCamera');
  expect(key('.')).toBe('blank');
  expect(key('b')).toBe('blank');
  expect(key('z', false, true)).toBe('undoInk');
  expect(key('Z', true, true)).toBeUndefined();
  expect(key('r', false, true)).toBeUndefined();
  expect(key('Enter', false, true)).toBeUndefined();
  expect(boardKey({ key: 'ArrowLeft', shift: false, ctrl: false, alt: true })).toBeUndefined();
});

it('every key in the public help dispatches the matching action and has a readable label', () => {
  for (const binding of BOARD_KEYS) {
    expect(binding.help).not.toBe('');
    for (const k of binding.keys) expect(key(k, binding.shift, binding.ctrl)).toBe(binding.action);
    expect(shortcut(binding)).not.toBe('');
  }
  expect(BOARD_KEYS.map(shortcut).join('\n')).toContain('Shift+Space');
});
