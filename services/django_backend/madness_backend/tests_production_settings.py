"""Production settings guards used by deploy hardening (Phase 5 / M8)."""

from django.core.exceptions import ImproperlyConfigured
from django.test import SimpleTestCase

from madness_backend.settings.production import parse_allowed_hosts


class ProductionAllowedHostsTests(SimpleTestCase):
    def test_parses_comma_separated_hosts(self):
        self.assertEqual(
            parse_allowed_hosts(
                "music-march-maddness.onrender.com, dadgad.example.com"
            ),
            [
                "music-march-maddness.onrender.com",
                "dadgad.example.com",
            ],
        )

    def test_strips_wildcards_but_keeps_real_hosts(self):
        self.assertEqual(
            parse_allowed_hosts("*, music-march-maddness.onrender.com, *"),
            ["music-march-maddness.onrender.com"],
        )

    def test_rejects_wildcard_only(self):
        with self.assertRaises(ImproperlyConfigured):
            parse_allowed_hosts("*")

    def test_rejects_blank(self):
        with self.assertRaises(ImproperlyConfigured):
            parse_allowed_hosts("  ,  ")
