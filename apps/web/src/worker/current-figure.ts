import { createRegistry } from '@geomira/kernel/registry';
import type { Document } from '@geomira/kernel/document';
import { currentClaims } from '../claim-current';

const registry = createRegistry();
addEventListener('message', (event: MessageEvent<Document>) => {
  postMessage(currentClaims(event.data, registry));
});
