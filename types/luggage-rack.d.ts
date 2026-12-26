/** Type-only contract for this IIFE; no runtime exports.
 * Subscribe on the control root or a light-DOM ancestor before executing the deferred script.
 * The detail is a snapshot, not a setter.
 */
export type RackId = 'A' | 'B';
export type LuggageId = 'L' | 'M' | 'S' | 'T' | 'B' | 'P';
export interface LuggageAssignment { id: LuggageId; rack: RackId; start: number; }
/** Rack arrays contain occupant IDs or null; start is a zero-based contiguous slot. */
export interface LuggageChangeDetail { racks: Record<RackId,(LuggageId | null)[]>; assignments: LuggageAssignment[]; occupied: number; }
export type LuggageChangeEvent = CustomEvent<LuggageChangeDetail>;
declare global {
  interface DocumentEventMap { 'aozora-luggage-change': LuggageChangeEvent; }
  interface HTMLElementEventMap { 'aozora-luggage-change': LuggageChangeEvent; }
}
