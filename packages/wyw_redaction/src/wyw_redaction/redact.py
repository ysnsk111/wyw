# First-pass redaction. Not a guarantee of anonymization.
import re


_PATTERNS = (
    (re.compile(r"(?i)\bBearer\s+[A-Za-z0-9._~+/=-]{8,}"), "[REDACTED:BEARER_TOKEN]"),
    (re.compile(r"(?i)\b(?:sk-[A-Za-z0-9_-]{12,}|gh[pousr]_[A-Za-z0-9]{20,})\b"), "[REDACTED:API_TOKEN]"),
    (re.compile(r"(?i)\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b"), "[REDACTED:EMAIL]"),
    (re.compile(r"(?<!\w)\+?\d[\d .()\-]{7,}\d(?!\w)"), "[REDACTED:PHONE_OR_NUMBER]"),
)


def redact_text(text):
    if not isinstance(text, str):
        raise TypeError("text must be a string")
    redacted = text
    for pattern, replacement in _PATTERNS:
        redacted = pattern.sub(replacement, redacted)
    return redacted
