---
name: Downloadable asset size limits
description: Packaging constraint when delivering this project's large media exports.
---

Keep each file registered with `presentAsset` below 104,857,600 bytes (100 MiB).
This delivery limit is separate from Replit's ZIP-import limit.

**Why:** Registration rejected a valid 143.8 MB project ZIP as `TOO_LARGE`.
An archive small enough for importing can still be too large to deliver.

**How to apply:** Measure finished compressed files before registration. For a
standalone activity with substantial media, deliver a small importable project
ZIP plus independently verified companion media ZIPs, with explicit installation
instructions. Confirm current import limits in official documentation separately.
