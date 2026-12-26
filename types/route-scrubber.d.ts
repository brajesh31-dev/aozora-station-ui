/** Type-only contract for this IIFE; no runtime exports.
 * Subscribe on the control root or a light-DOM ancestor before executing the deferred script.
 * The detail is a snapshot, not a setter.
 */
export type RouteStop = 'Aozora' | 'Pine Bay' | 'Harbor' | 'Cove Bridge' | 'Hillside' | 'Seabreeze';
/** Local model distance is interpolated between the fictional stops; nextStop is null at terminal. */
export interface RouteChangeDetail { elapsedMinutes: number; distanceKm: number; currentStop: RouteStop; nextStop: RouteStop | null; atStop: boolean; }
export type RouteChangeEvent = CustomEvent<RouteChangeDetail>;
declare global {
  interface DocumentEventMap { 'aozora-route-change': RouteChangeEvent; }
  interface HTMLElementEventMap { 'aozora-route-change': RouteChangeEvent; }
}
