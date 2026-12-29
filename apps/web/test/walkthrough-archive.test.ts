import { expect, it, vi } from 'vitest';
import { splitWalkthroughs } from '../build/walkthroughs';
import { walkthroughArchive } from '../src/walkthrough-archive';
import { WALKTHROUGHS } from '../src/examples';
import { exampleLink } from '../src/example-links';

const corpus = Object.fromEntries(WALKTHROUGHS.map((item) => [item.id, item.text]));

it('keeps every placement lesson eager and restores each original file exactly', async () => {
  const { eager, ids, json, integrity } = splitWalkthroughs(corpus);
  const expected = WALKTHROUGHS.filter((e) => e.moved).map((e) => e.id);
  expect(Object.keys(eager).sort()).toEqual(expected.sort());
  expect(ids).toContain('walk-egmo-2017-p1');
  expect(JSON.stringify(eager).length).toBeLessThan(json.length / 10);
  for (const id of ids) expect(exampleLink('#examples/' + id), id).toBeDefined();
  const read = vi.fn(() => Promise.resolve(new Response(json)));
  const publish = vi.fn();
  const archive = walkthroughArchive({ ids, integrity, url: '/files.json' }, publish, read);
  expect(archive.ready()).toBe(false);
  expect(read).not.toHaveBeenCalled();
  await Promise.all([archive.load(), archive.load()]);
  await archive.load();
  expect(read).toHaveBeenCalledExactlyOnceWith('/files.json', { integrity });
  expect(archive.ready()).toBe(true);
  expect(publish).toHaveBeenCalledExactlyOnceWith(
    Object.fromEntries(ids.map((id) => [id, corpus[id]])),
  );
});

it('keeps the catalogue closed on incomplete data, then accepts a fresh retry', async () => {
  const descriptor = { ids: ['a', 'b'], url: 'walkthroughs.json', integrity: 'sha256-test' };
  const replies = [
    new Response('', { status: 503 }),
    new Response('["a"]'),
    new Response('["a",3]'),
  ];
  const read = () => Promise.resolve(replies.shift() ?? new Response('["one","two"]'));
  const publish = vi.fn();
  const archive = walkthroughArchive(descriptor, publish, read);
  for (let i = 0; i < 3; i++) {
    await expect(archive.load()).rejects.toThrow();
    expect(archive.ready()).toBe(false);
    expect(publish).not.toHaveBeenCalled();
  }
  await archive.load();
  expect(publish).toHaveBeenCalledExactlyOnceWith({ a: 'one', b: 'two' });
});

it('never requests an asset with a self-contained copy', async () => {
  const read = vi.fn();
  const archive = walkthroughArchive(undefined, vi.fn(), read);
  expect(archive.ready()).toBe(true);
  await archive.load();
  expect(read).not.toHaveBeenCalled();
});
