---
'@xstd/signal': patch
_:
  pr: 2
---

Fixed package resolution for consumers by declaring `alien-signals` as a runtime dependency: it was mistakenly listed under `devDependencies` while being imported at runtime.
