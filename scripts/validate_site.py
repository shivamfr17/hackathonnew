#!/usr/bin/env python3
"""Dependency-free checks for ScamShield's static GitHub Pages site."""

from __future__ import annotations

import re
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
REQUIRED_FILES = ("index.html", "assets/css/styles.css", "assets/js/app.js")
IGNORED_PREFIXES = ("#", "http://", "https://", "//", "data:", "mailto:", "tel:")


class SiteParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.local_refs: list[tuple[str, str]] = []
        self.inline_scripts = 0
        self.inline_handlers: list[str] = []
        self.javascript_urls: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        element_id = values.get("id")
        if element_id:
            self.ids.append(element_id)

        for name, value in attrs:
            if not value:
                continue
            if name.lower().startswith("on"):
                self.inline_handlers.append(f"<{tag}> {name}")
            if name.lower() in ("src", "href"):
                if value.strip().lower().startswith("javascript:"):
                    self.javascript_urls.append(f"<{tag}> {name}={value!r}")
                elif not value.startswith(IGNORED_PREFIXES):
                    path = urlsplit(value).path
                    if path:
                        self.local_refs.append((tag, path))

        if tag.lower() == "script" and not values.get("src"):
            script_type = (values.get("type") or "").lower()
            if script_type not in ("application/json", "application/ld+json", "importmap"):
                self.inline_scripts += 1


def resolve_repo_path(raw_path: str) -> Path:
    clean = raw_path.split("?", 1)[0].split("#", 1)[0]
    if clean.startswith("/"):
        clean = clean.lstrip("/")
    return (ROOT / clean).resolve()


def main() -> int:
    errors: list[str] = []
    for required in REQUIRED_FILES:
        if not (ROOT / required).is_file():
            errors.append(f"Required file is missing: {required}")

    html_path = ROOT / "index.html"
    if not html_path.is_file():
        print("\n".join(errors), file=sys.stderr)
        return 1

    parser = SiteParser()
    parser.feed(html_path.read_text(encoding="utf-8"))

    duplicates = [item for item, count in Counter(parser.ids).items() if count > 1]
    if duplicates:
        errors.append("Duplicate HTML IDs: " + ", ".join(sorted(duplicates)))

    for tag, raw_path in parser.local_refs:
        target = resolve_repo_path(raw_path)
        if ROOT not in target.parents and target != ROOT:
            errors.append(f"Local reference escapes repository: <{tag}> {raw_path}")
        elif not target.is_file():
            errors.append(f"Missing local reference: <{tag}> {raw_path}")

    if parser.inline_scripts:
        errors.append(f"Found {parser.inline_scripts} inline script block(s).")
    if parser.inline_handlers:
        errors.append("Inline event handlers found: " + ", ".join(parser.inline_handlers))
    if parser.javascript_urls:
        errors.append("javascript: URLs found: " + ", ".join(parser.javascript_urls))

    css_path = ROOT / "assets/css/styles.css"
    if css_path.is_file():
        css = css_path.read_text(encoding="utf-8")
        for match in re.finditer(r"url\(\s*(['\"]?)(.*?)\1\s*\)", css, re.IGNORECASE):
            raw_url = match.group(2).strip()
            if not raw_url or raw_url.startswith(IGNORED_PREFIXES):
                continue
            target = (css_path.parent / urlsplit(raw_url).path).resolve()
            if ROOT not in target.parents and target != ROOT:
                errors.append(f"CSS asset path escapes repository: {raw_url}")
            elif not target.is_file():
                errors.append(f"Missing CSS asset: {raw_url}")

    if errors:
        print("Static site validation failed:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    print(
        "Static site validation passed: "
        f"{len(parser.ids)} unique IDs, "
        f"{len(parser.local_refs)} local HTML asset references, "
        "no inline scripts or event handlers."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
