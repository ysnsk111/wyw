# wyw-distillation

Small data contracts for source-linked distillation proposals. This package deliberately models proposals rather than silently writing or mutating a memory store.

## API

- `ProposalStatus`: `pending`, `approved`, or `rejected`.
- `DistillationProposal`: immutable proposal with a stable ID, summary, source references, status, and mandatory user-confirmation policy.

A proposal must include at least one source reference and must keep `requires_user_confirmation=True`. The application decides how approval is collected and how an approved proposal is persisted.

```python
from wyw_distillation import DistillationProposal

proposal = DistillationProposal(
    "proposal-001",
    "Candidate summary grounded in the supplied source.",
    source_refs=("import:segment-001",),
)
```

Python 3.9+, standard library only.
