---
'@xstd/signal': minor
---

Add `onBecomeObserved`, `onBecomeUnobserved`, `isObserved` and `watched`: invoke callbacks when a signal (or computed) becomes observed/unobserved by a live effect, directly or through a chain of computeds.

Behavior change: computeds without observers are no longer tracked nor cached — they re-evaluate on every read outside of a reactive context, and a getter that throws no longer leaves the computed in a stale state.
