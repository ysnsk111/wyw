# Memory claims are not facts unless their provenance supports that status.
from dataclasses import dataclass, field
from enum import Enum
from typing import Optional, Tuple


class EpistemicStatus(str, Enum):
    OBSERVED = "observed"
    USER_REPORTED = "user_reported"
    INFERENCE = "inference"
    UNKNOWN = "unknown"


@dataclass(frozen=True)
class MemoryClaim:
    claim_id: str
    text: str
    status: EpistemicStatus
    source_refs: Tuple[str, ...] = field(default_factory=tuple)
    confidence: Optional[float] = None
    approved_by_user: bool = False

    def __post_init__(self):
        if not self.claim_id.strip() or not self.text.strip():
            raise ValueError("claim_id and text must be non-empty")
        if self.status != EpistemicStatus.UNKNOWN and not self.source_refs:
            raise ValueError("non-unknown claims require at least one source reference")
        if self.confidence is not None and not 0.0 <= self.confidence <= 1.0:
            raise ValueError("confidence must be between 0 and 1")
