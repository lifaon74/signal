/**
 * The _cleanup_ function invoked by <watched> when the signal stops being watched.
 */
export interface OnUnwatched {
  (): void;
}
