/// <reference types="vite/client" />
/** Single HTML file, development server and Node tools. On the hosted site
 * build/walkthroughs.ts supplies the same interface with deferred content. */
import type { DeferredWalkthroughs } from './walkthrough-archive';

export const eager = import.meta.glob<string>('../../../examples/walkthroughs/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});
export const deferred: DeferredWalkthroughs | undefined = undefined;
