import type { Signal } from '../signal/signal.ts';

/**
 * A signal whose value is computed from other signals.
 *
 * While the computed has no observers, it is neither tracked nor cached: each read outside of a reactive context re-evaluates it.
 */
export interface ComputedSignal<GValue> extends Signal<GValue> {}
