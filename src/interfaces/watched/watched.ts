import type { UndoFunction } from '@xstd/undo-function';
import type { Signal } from '../signal/signal.ts';
import type { OnWatched } from './on-watched.ts';

export interface Watched {
  (signal: Signal<unknown>, onWatched: OnWatched): UndoFunction;
}
