import type { UndoFunction } from '@xstd/undo-function';
import { test } from 'vitest';
import { computed, effect, signal, untracked } from './reactive-system.ts';

test('reactive-system', async ({ bench }) => {
  const source = signal(0);
  const stops: UndoFunction[] = [];
  for (let i = 0; i < 100; i++) {
    stops.push(
      effect(() => {
        source();
      }),
    );
  }

  let previous: () => number = source;
  for (let i = 0; i < 10; i++) {
    const upstream = previous;
    previous = computed(() => upstream() + 1);
  }
  const stopChain = effect(() => {
    previous();
  });

  const doubled = computed(() => source() * 2);
  const stopDoubled = effect(() => {
    doubled();
  });

  const eager = computed(() => source() + 1);
  const runUntracked = untracked;

  await bench('set -> 100 direct effect subscribers', () => {
    source.set(source() + 1);
  }).run();

  await bench('set -> 10-computed chain re-evaluation', () => {
    source.set(source() + 1);
  }).run();

  await bench('cached read of observed computed', () => {
    runUntracked(() => doubled());
  }).run();

  await bench('eager re-read of unobserved computed (uncached)', () => {
    eager();
  }).run();

  stopChain();
  stopDoubled();
  for (const stop of stops) {
    stop();
  }
});
