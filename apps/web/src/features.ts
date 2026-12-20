/** ADR-0065: only an explicit internal build may run the retired claim interface.
 * No URL, storage value, document or runtime settings participate in this decision.
 */
declare const __GEOMIRA_CLAIM_TESTING__: boolean | undefined;
export const CLAIM_TESTING =
  typeof __GEOMIRA_CLAIM_TESTING__ === 'boolean' && __GEOMIRA_CLAIM_TESTING__;

/** ADR-0111. All builds allow find and hunt independently of retired claim testing. */
export const DISCOVERY: boolean = true;
export const CLAIMS_UNAVAILABLE = 'Claim testing is unavailable in this build.';
