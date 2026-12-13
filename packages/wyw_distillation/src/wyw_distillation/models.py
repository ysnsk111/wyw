# Distillation produces proposals, never silent memory writes.
from dataclasses import dataclass, field
from enum import Enum
from typing import Tuple


class ProposalStatus(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"


@dataclass(frozen=True)
class DistillationProposal:
    proposal_id: str
    summary: str
    source_refs: Tuple[str, ...] = field(default_factory=tuple)
    status: ProposalStatus = ProposalStatus.PENDING
    requires_user_confirmation: bool = True

    def __post_init__(self):
        if not self.proposal_id.strip() or not self.summary.strip():
            raise ValueError("proposal_id and summary must be non-empty")
        if not self.source_refs:
            raise ValueError("a distillation proposal must cite its source references")
        if not self.requires_user_confirmation:
            raise ValueError("M0 policy requires explicit user confirmation")
