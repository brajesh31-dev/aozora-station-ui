/** Type-only contract for this IIFE; no runtime exports.
 * Subscribe on the control root or a light-DOM ancestor before executing the deferred script.
 * The detail is a snapshot, not a setter.
 */
export type PostcardTheme = 'azure' | 'peach' | 'sage';
/** Canvas dimensions are pixels. ready combines artwork load and note fitting. */
export interface PostcardChangeDetail { title: string; note: string; theme: PostcardTheme; width: 1200; height: 800; ready: boolean; }
export type PostcardChangeEvent = CustomEvent<PostcardChangeDetail>;
declare global {
  interface DocumentEventMap { 'aozora-postcard-change': PostcardChangeEvent; }
  interface HTMLElementEventMap { 'aozora-postcard-change': PostcardChangeEvent; }
}
