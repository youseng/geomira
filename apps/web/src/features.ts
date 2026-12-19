/** ADR-0065: only an explicit internal build may run the retired claim interface.
 * No URL, storage value, document or runtime settings participate in this decision.
 */
declare const __GEOMIRA_CLAIM_TESTING__: boolean | undefined;
export const CLAIM_TESTING =
  typeof __GEOMIRA_CLAIM_TESTING__ === 'boolean' && __GEOMIRA_CLAIM_TESTING__;

/** ADR-0111. A separate build capability for find and hunt. Release activation follows review. */
export const DISCOVERY = CLAIM_TESTING;
export const CLAIMS_UNAVAILABLE = 'Claim testing is unavailable in this build.';
