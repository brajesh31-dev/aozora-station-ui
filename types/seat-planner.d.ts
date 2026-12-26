/** Type-only contract for this IIFE; no runtime exports.
 * Subscribe on the control root or a light-DOM ancestor before executing the deferred script.
 * The detail is a snapshot, not a setter.
 */
export type SeatId = `${1 | 2 | 3 | 4 | 5 | 6}${'A' | 'B' | 'C' | 'D'}`;
/** Selection only; no reservations or ticket purchases. */
export interface SeatsChangeDetail { partySize: number; selected: SeatId[]; unavailable: SeatId[]; }
export type SeatsChangeEvent = CustomEvent<SeatsChangeDetail>;
declare global {
  interface DocumentEventMap { 'aozora-seats-change': SeatsChangeEvent; }
  interface HTMLElementEventMap { 'aozora-seats-change': SeatsChangeEvent; }
}
