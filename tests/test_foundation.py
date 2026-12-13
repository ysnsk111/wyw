import unittest

from wyw_temporal import TimelineStamp, parse_aware_datetime
from wyw_memory import EpistemicStatus, MemoryClaim
from wyw_distillation import DistillationProposal
from wyw_providers import ProviderRegistry
from wyw_redaction import redact_text


class TemporalTests(unittest.TestCase):
    def test_requires_explicit_timezone(self):
        with self.assertRaises(ValueError):
            parse_aware_datetime("2026-12-12T10:00:00")

    def test_separates_event_and_record_time(self):
        stamp = TimelineStamp.from_iso(
            "2026-12-10T09:00:00+08:00",
            "2026-12-12T16:00:00+08:00",
        )
        self.assertEqual(stamp.event_time.day, 10)
        self.assertEqual(stamp.recorded_at.day, 12)


class MemoryTests(unittest.TestCase):
    def test_claim_requires_provenance(self):
        with self.assertRaises(ValueError):
            MemoryClaim("c1", "unverified assertion", EpistemicStatus.USER_REPORTED)

    def test_inference_keeps_its_label(self):
        claim = MemoryClaim(
            "c2", "possible interpretation", EpistemicStatus.INFERENCE,
            source_refs=("source-1",), confidence=0.3,
        )
        self.assertEqual(claim.status, EpistemicStatus.INFERENCE)


class DistillationTests(unittest.TestCase):
    def test_proposals_require_sources_and_confirmation(self):
        with self.assertRaises(ValueError):
            DistillationProposal("p1", "candidate memory")
        proposal = DistillationProposal("p2", "candidate memory", ("source-1",))
        self.assertTrue(proposal.requires_user_confirmation)


class ProviderTests(unittest.TestCase):
    def test_registry_rejects_duplicate_provider_ids(self):
        class Adapter:
            provider_id = "sample"
        registry = ProviderRegistry()
        registry.register(Adapter())
        with self.assertRaises(ValueError):
            registry.register(Adapter())


class RedactionTests(unittest.TestCase):
    def test_redacts_email_and_bearer_token(self):
        text = "Contact x@example.com; auth Bearer abcdefghijklmnop"
        result = redact_text(text)
        self.assertNotIn("x@example.com", result)
        self.assertNotIn("abcdefghijklmnop", result)
        self.assertIn("[REDACTED:EMAIL]", result)
        self.assertIn("[REDACTED:BEARER_TOKEN]", result)


if __name__ == "__main__":
    unittest.main()
