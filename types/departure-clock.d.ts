/** Type-only contract for this IIFE; no runtime exports.
 * Subscribe on the control root or a light-DOM ancestor before executing the deferred script.
 * The detail is a snapshot, not a setter.
 */
export type DepartureState = 'departed' | 'departing' | 'boarding' | 'upcoming';
export interface DepartureStatus { departure: string; destination: string; platform: number; state: DepartureState; }
/** Simulated clock only; elapsedMinutes is 0–75 and schedule times are fictional. */
export interface ClockChangeDetail { simulatedTime: string; elapsedMinutes: number; playing: boolean; statuses: DepartureStatus[]; }
export type ClockChangeEvent = CustomEvent<ClockChangeDetail>;
declare global {
  interface DocumentEventMap { 'aozora-clock-change': ClockChangeEvent; }
  interface HTMLElementEventMap { 'aozora-clock-change': ClockChangeEvent; }
}
