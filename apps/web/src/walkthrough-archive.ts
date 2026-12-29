/** ADR-0329. IDs are in the application bundle. Verify the complete, ordered
 * array before exposing any lesson or allowing the chooser to open a file. */
export interface DeferredWalkthroughs {
  readonly ids: readonly string[];
  readonly url: string;
  readonly integrity: string;
}

async function download({ ids, url, integrity }: DeferredWalkthroughs, read: typeof fetch) {
  const response = await read(url, { integrity });
  if (!response.ok) throw new Error('Could not read walkthroughs');
  const values: unknown = await response.json();
  if (!Array.isArray(values) || values.length !== ids.length)
    throw new Error('Incomplete walkthrough archive');
  const result: Record<string, string> = {};
  for (const [i, id] of ids.entries()) {
    const text: unknown = values[i];
    if (typeof text !== 'string' || !text) throw new Error('Missing walkthrough ' + id);
    result[id] = text;
  }
  return result;
}

/** Share a pending request across opens. A failed request can always be retried. */
export function walkthroughArchive(
  asset: DeferredWalkthroughs | undefined,
  publish: (files: Record<string, string>) => void,
  read: typeof fetch = (url, options) => fetch(url, options),
) {
  let loaded = !asset;
  let pending: Promise<void> | undefined;
  return {
    ready: () => loaded,
    load() {
      if (!asset || loaded) return Promise.resolve();
      pending ??= download(asset, read)
        .then((files) => {
          publish(files);
          loaded = true;
        })
        .finally(() => {
          pending = undefined;
        });
      return pending;
    },
  };
}
