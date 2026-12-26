/** Type-only contract for this IIFE; no runtime exports.
 * Subscribe on the control root or a light-DOM ancestor before executing the deferred script.
 * The detail is a snapshot, not a setter.
 */
/** Fictional tokens, not currency or ticket booking. */
export interface FareChangeDetail { startZone: number; endZone: number; zonesCrossed: number; base: 12; zoneCharge: number; premium: 0 | 8; passengers: number; directions: 1 | 2; totalTokens: number; }
export type FareChangeEvent = CustomEvent<FareChangeDetail>;
declare global {
  interface DocumentEventMap { 'aozora-fare-change': FareChangeEvent; }
  interface HTMLElementEventMap { 'aozora-fare-change': FareChangeEvent; }
}
