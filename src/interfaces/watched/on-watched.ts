import type { OnUnwatched } from './on-unwatched.ts';

/**
 * The _context_ function invoked by <watched> when the signal becomes _observed_.
 *
 * May return a _cleanup_ invoked when the signal stops being watched.
 */
export interface OnWatched {
  (): OnUnwatched | void | undefined;
}
