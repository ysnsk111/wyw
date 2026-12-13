# Explicitly timezone-aware event and knowledge timestamps.
from dataclasses import dataclass
from datetime import datetime
from typing import Optional


def parse_aware_datetime(value):
    if isinstance(value, datetime):
        parsed = value
    elif isinstance(value, str):
        normalized = value[:-1] + "+00:00" if value.endswith("Z") else value
        parsed = datetime.fromisoformat(normalized)
    else:
        raise TypeError("timestamp must be an ISO-8601 string or datetime")
    if parsed.tzinfo is None or parsed.utcoffset() is None:
        raise ValueError("timestamp must include an explicit UTC offset")
    return parsed


@dataclass(frozen=True)
class TimelineStamp:
    event_time: Optional[datetime]
    recorded_at: datetime

    def __post_init__(self):
        if self.event_time is not None:
            object.__setattr__(self, "event_time", parse_aware_datetime(self.event_time))
        object.__setattr__(self, "recorded_at", parse_aware_datetime(self.recorded_at))

    @classmethod
    def from_iso(cls, event_time, recorded_at):
        return cls(
            event_time=parse_aware_datetime(event_time) if event_time else None,
            recorded_at=parse_aware_datetime(recorded_at),
        )
