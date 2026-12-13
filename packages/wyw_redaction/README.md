# wyw-redaction

Conservative first-pass text redaction helpers for common credential and contact patterns.

## API

- `redact_text(text)` returns a copy with recognized bearer tokens, common API-token formats, email addresses, and phone-like numeric strings replaced by labeled placeholders.

This is heuristic pattern matching, not anonymization. It can miss sensitive content and can redact ordinary numeric text. Review the result and surrounding context before sharing any material externally. Do not use it as the only privacy control.

```python
from wyw_redaction import redact_text

safe_excerpt = redact_text("Contact x@example.com; auth Bearer abcdefghijklmnop")
```

Python 3.9+, standard library only.
