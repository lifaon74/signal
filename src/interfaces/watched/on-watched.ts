import type { OnUnwatched } from './on-unwatched.ts';

export interface OnWatched {
  (): OnUnwatched | void | undefined;
}
