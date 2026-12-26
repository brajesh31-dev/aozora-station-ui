/** Type-only contract for this IIFE; no runtime exports.
 * Subscribe on the control root or a light-DOM ancestor before executing the deferred script.
 * The detail is a snapshot, not a setter.
 */
export type StationDestination = 'Harbor' | 'Hillside' | 'Seabreeze';
export type ServiceType = 'Local' | 'Express';
export interface TimetableMatch { departure: string; destination: StationDestination; type: ServiceType; platform: number; }
/** Fictional timetable filter snapshot; after is null for an empty time input. */
export interface TimetableChangeDetail { destination: StationDestination | 'All'; serviceType: ServiceType | 'All'; after: string | null; matches: TimetableMatch[]; }
export type TimetableChangeEvent = CustomEvent<TimetableChangeDetail>;
declare global {
  interface DocumentEventMap { 'aozora-timetable-change': TimetableChangeEvent; }
  interface HTMLElementEventMap { 'aozora-timetable-change': TimetableChangeEvent; }
}
