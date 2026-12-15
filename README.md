[![npm (scoped)](https://img.shields.io/npm/v/@xstd/signal.svg)](https://www.npmjs.com/package/@xstd/signal)
![npm](https://img.shields.io/npm/dm/@xstd/signal.svg)
![NPM](https://img.shields.io/npm/l/@xstd/signal.svg)
![npm type definitions](https://img.shields.io/npm/types/@xstd/signal.svg)

<picture>
  <source height="64" media="(prefers-color-scheme: dark)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-dark.png?raw=true">
  <source height="64" media="(prefers-color-scheme: light)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
  <img height="64" alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
</picture>

## @xstd/signal

A Signal implementation based on [alien-signals](https://github.com/stackblitz/alien-signals).

## 📦 Installation

```shell
yarn add @xstd/signal
# or
npm install @xstd/signal --save
```

## 🏭 Example

```ts
import { signal, computed, effect, batch } from '@xstd/signal';

const width = signal(10);
const height = signal(5);
const surface = computed(() => width() * height());

effect(() => {
  console.log(`surface: ${surface()}`);
});
// logs: surface: 50

batch(() => {
  // batch allows to update multiple signals at once
  width.set(20);
  height.set(10);
});
// logs: surface: 200
```

## 📜 Documentation

### `signal(initialValue, options?)`

Creates a [writable signal](src/interfaces/writable-signal/writable-signal.ts): a callable function returning its current value.

```ts
import { signal } from '@xstd/signal';

const count = signal(0);

count(); // 0

count.set(1);

count(); // 1
```

`options.equal` compares two values and returns `true` when both are _equal_ (defaults to strict equality): setting an equal value triggers nothing. `count.asReadonly()` returns a read-only view of the signal.

### `computed(getter, options?)`

Creates a [computed signal](src/interfaces/computed/computed-signal.ts) whose value derives from other signals.

```ts
import { computed } from '@xstd/signal';

const double = computed(() => count() * 2);

double(); // 2
```

While a computed has no observers, it is neither tracked nor cached: each read outside of a reactive context re-evaluates it.

### `effect(fn)`

Creates a context where signals are observed: `fn` runs immediately and re-runs whenever the signals it reads change. Returning a function from `fn` registers a _cleanup_, invoked before each re-run and when the effect is stopped.

```ts
import { effect } from '@xstd/signal';

const stop = effect(() => {
  console.log(`count: ${count()}`);
});
// logs: count: 1

count.set(2);
// logs: count: 2

stop(); // stops the effect
```

### `effectScope(fn)`

Creates a context where effects are scoped: stopping the scope stops every effect created inside it.

```ts
import { effectScope } from '@xstd/signal';

const stopScope = effectScope(() => {
  effect(() => {
    /* ... */
  });
});

stopScope(); // stops every effect created above
```

### `batch(fn)`

Defers effect re-runs: multiple signal updates inside `fn` produce a single flush when it returns.

```ts
import { batch } from '@xstd/signal';

batch(() => {
  count.set(1);
  count.set(2);
}); // effects re-run once, with the last value
```

### `untracked(fn)`

Runs `fn` outside of any reactive context: signal reads inside `fn` create no dependencies.

```ts
import { untracked } from '@xstd/signal';

const other = signal('a');

effect(() => {
  console.log(`count: ${count()}`);
  console.log(`other: ${untracked(() => other())}`); // read, but not tracked
});
```

Here, updating `other` does not re-run the effect.

### `onBecomeObserved(signal, callback)` / `onBecomeUnobserved(signal, callback)`

Invoke `callback` when the signal (or computed) becomes _observed_ / stops being observed: transitively watched by a live effect, directly or through a chain of computeds. Reads outside of a reactive context do not count.

```ts
import { onBecomeObserved, onBecomeUnobserved } from '@xstd/signal';

const timer = signal(0);

onBecomeObserved(timer, () => startPolling());
onBecomeUnobserved(timer, () => stopPolling());
```

Both return a function unregistering the callback. Callbacks run synchronously with no active subscriber: they may read signals (without creating dependencies) but must not write them, and must not stop an effect currently running.

### `isObserved(signal)`

Returns `true` while the signal is currently observed.

```ts
import { isObserved } from '@xstd/signal';

isObserved(timer); // false

const stop = effect(() => {
  timer();
});

isObserved(timer); // true

stop();

isObserved(timer); // false
```

### `watched(signal, onWatched)`

Watches a signal: `onWatched` runs when the signal becomes observed (immediately if already observed) and may return a _cleanup_ invoked when it stops being watched. Automatically re-arms across observe/unobserve cycles. The returned function detaches the watcher and runs the pending cleanup.

```ts
import { watched } from '@xstd/signal';

const stopWatching = watched(timer, () => {
  const interval = setInterval(() => timer.set(timer() + 1), 1000);
  return () => clearInterval(interval);
});
```
