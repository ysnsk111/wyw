# wyw-temporal

Timezone-aware temporal primitives for applications that need to distinguish an event's occurrence time from the time it became known to the system.

## API

- `parse_aware_datetime(value)` parses an ISO-8601 string or `datetime` and rejects values without an explicit UTC offset. A trailing `Z` is accepted as UTC.
- `TimelineStamp(event_time, recorded_at)` stores the optional event time separately from the required record/knowledge time.
- `TimelineStamp.from_iso(event_time, recorded_at)` constructs a stamp from ISO-8601 values.

```python
from wyw_temporal import TimelineStamp

stamp = TimelineStamp.from_iso(
    "2026-12-10T09:00:00+08:00",
    "2026-12-12T16:00:00+08:00",
)
```

The library does not infer missing dates or timezone offsets. Python 3.9+, standard library only.
