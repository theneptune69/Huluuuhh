#!/usr/bin/env python3
"""
build_gallery.py — Auto-generates gallery-data.json for Kylia's Birthday Site.

How to use:
1. Drop all of Kylia's photos into the ./photos/ folder.
2. Name them with prefixes so Python sorts them automatically:
     hot_1.jpg, hot_2.jpg        -> "hot"
     cute_1.jpg, cute_2.jpg      -> "cute"
     candid_1.jpg                -> "candid"
     fav_1.jpg                   -> "fav"
   (Any other filename goes under "fav" by default.)
3. Run:  python3 build_gallery.py
4. Upload the updated gallery-data.json + photos/ folder to GitHub Pages.
"""

import json
import os
from pathlib import Path

PHOTOS_DIR = Path("photos")
OUTPUT_FILE = Path("gallery-data.json")
ALLOWED_EXT = {".jpg", ".jpeg", ".png", ".webp"}

DEFAULT_CAPTIONS = {
    "hot": [
        "Effortlessly unfair.",
        "Main-character energy on full volume.",
        "Honestly, no caption could compete."
    ],
    "cute": [
        "The smile that ruins my focus.",
        "Softest vibe in the room.",
        "Zero effort, 100% adorable."
    ],
    "candid": [
        "Unposed, still unbeatable.",
        "Caught in your best natural element.",
        "Proof you don't even need a filter."
    ],
    "fav": [
        "Forever one of my favorite frames.",
        "If I had to pick one, it's this one.",
        "Pure Kylia energy."
    ],
}

COMPLIMENTS = [
    "You walk into a room and the whole vibe quietly shifts.",
    "Your laugh is still one of the best sounds I know.",
    "You don't have to try to be magnetic—it's just your default.",
    "Sharp mind, soft heart, undefeated combo.",
    "The world genuinely feels brighter when you're in a good mood.",
    "Never forget how rare your energy actually is.",
    "You make ordinary days feel worth remembering.",
    "Stay bold, stay soft, stay completely yourself."
]

def detect_category(filename: str) -> str:
    low = filename.lower()
    for cat in ("hot", "cute", "candid", "fav"):
        if low.startswith(cat):
            return cat
    return "fav"

def main():
    photos = []
    counts = {"hot": 0, "cute": 0, "candid": 0, "fav": 0}

    if PHOTOS_DIR.exists():
        for entry in sorted(PHOTOS_DIR.iterdir()):
            if entry.is_file() and entry.suffix.lower() in ALLOWED_EXT:
                cat = detect_category(entry.name)
                caps = DEFAULT_CAPTIONS[cat]
                cap = caps[counts[cat] % len(caps)]
                counts[cat] += 1
                photos.append({
                    "src": f"./photos/{entry.name}",
                    "category": cat,
                    "caption": cap,
                })

    if not photos:
        print("No images found in ./photos/. Writing starter placeholders.")
        photos = [
            {"src": "./photos/hot_1.jpg", "category": "hot", "caption": "Effortlessly unfair."},
            {"src": "./photos/cute_1.jpg", "category": "cute", "caption": "The smile that ruins my focus."},
            {"src": "./photos/candid_1.jpg", "category": "candid", "caption": "Unposed, still unbeatable."},
            {"src": "./photos/fav_1.jpg", "category": "fav", "caption": "Forever one of my favorite frames."},
        ]

    payload = {
        "photos": photos,
        "compliments": COMPLIMENTS,
    }
    OUTPUT_FILE.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {OUTPUT_FILE} with {len(photos)} photos and {len(COMPLIMENTS)} compliments.")

if __name__ == "__main__":
    main()
