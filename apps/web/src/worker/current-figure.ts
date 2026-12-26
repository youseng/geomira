import { createRegistry } from '@geomira/kernel/registry';
import type { Document } from '@geomira/kernel/document';
import { rawClaims } from '../raw-claims';

const registry = createRegistry();
addEventListener('message', (event: MessageEvent<Document>) => {
  postMessage(rawClaims(event.data, registry));
});
