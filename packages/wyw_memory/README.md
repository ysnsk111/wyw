# wyw-memory

Evidence-aware memory data types. A claim carries an explicit epistemic label and source references so that reported information, direct observations, inference, and unknowns are not silently conflated.

## API

- `EpistemicStatus`: `observed`, `user_reported`, `inference`, or `unknown`.
- `MemoryClaim`: immutable claim record with source references, optional confidence, and an explicit user-approval flag.

Non-unknown claims require at least one source reference. Confidence, when supplied, must be in the inclusive range 0–1. The library does not determine whether a source is trustworthy; callers remain responsible for source quality and review.

```python
from wyw_memory import EpistemicStatus, MemoryClaim

claim = MemoryClaim(
    "claim-001",
    "The meeting was moved to Friday.",
    EpistemicStatus.USER_REPORTED,
    source_refs=("conversation:example",),
)
```

Python 3.9+, standard library only.
