import type { UndoFunction } from '@xstd/undo-function';
import type { Signal } from '../signal/signal.ts';
import type { ObservedCallback } from './observed-callback.ts';

/**
 * Registers a callback invoked when the signal becomes _observed_:
 *
 * When a live effect (or effect-scope) starts watching the signal, directly or through a chain of computeds.
 *
 * Callbacks run synchronously with no active subscriber: they may read signals (without creating dependencies) but must not write them, and must not stop the effect currently running (doing so leaves the reactive graph inconsistent).
 *
 * Returns a function used to unregister the callback.
 */
export interface OnBecomeObserved {
  (signal: Signal<unknown>, callback: ObservedCallback): UndoFunction;
}
