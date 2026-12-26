/** Type-only contract for this IIFE; no runtime exports.
 * Subscribe on the control root or a light-DOM ancestor before executing the deferred script.
 * The detail is a snapshot, not a setter.
 */
export interface TransferLeg { departure: string; arrival: string; }
export interface TransferOption { i: number; dep: string; arr: string; gap: number; }
/** Fictional connection results; i indexes the fixed second-leg schedule. */
export interface TransferChangeDetail { first: TransferLeg; minimumTransfer: number | null; eligible: TransferOption[]; selected: TransferOption | null; totalMinutes: number | null; }
export type TransferChangeEvent = CustomEvent<TransferChangeDetail>;
declare global {
  interface DocumentEventMap { 'aozora-transfer-change': TransferChangeEvent; }
  interface HTMLElementEventMap { 'aozora-transfer-change': TransferChangeEvent; }
}
