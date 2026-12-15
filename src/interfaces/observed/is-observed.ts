import type { Signal } from '../signal/signal.ts';

/**
 * Returns `true` when the signal is currently _observed_: transitively watched by a live effect (or effect-scope), directly or through a chain of computeds.
 *
 * Reads outside of any reactive context (eager reads, `untracked`) do not count.
 */
export interface IsObserved {
  (signal: Signal<unknown>): boolean;
}
