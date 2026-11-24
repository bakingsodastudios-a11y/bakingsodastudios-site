#!/usr/bin/env python3
"""Generate website/src/apps.js and website/src/styles_bundle.js from website data and CSS."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA_PATH = ROOT / "data" / "apps.json"
CSS_PATH = ROOT / "src" / "styles.css"
SRC_DIR = ROOT / "src"


def main() -> None:
    apps = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    (SRC_DIR / "apps.js").write_text(
        "// Auto-generated from website/data/apps.json via build_assets.py\n"
        f"export const APPS = {json.dumps(apps, indent=2)};\n\n"
        "export function findAppBySlug(slug) {\n"
        "  return APPS.find((app) => app.slug === slug) || null;\n"
        "}\n",
        encoding="utf-8",
    )

    css_text = CSS_PATH.read_text(encoding="utf-8")
    (SRC_DIR / "styles_bundle.js").write_text(
        "// Auto-generated from website/src/styles.css via build_assets.py\n"
        f"export const STYLES_CSS = {json.dumps(css_text)};\n",
        encoding="utf-8",
    )

    total_bytes = sum(p.stat().st_size for p in SRC_DIR.glob("*.js"))
    print("Generated src/apps.js and src/styles_bundle.js.")
    print(f"Total website/src/*.js payload: {total_bytes / 1024:.1f} KB ({total_bytes} bytes)")


if __name__ == "__main__":
    main()
