# WordCraft Review Protocol

Standards for writing transparent, high-signal tracked revisions and margin comments.

## 1. Severity Tiers for Comments

Prefix substantive margin comments with a clear severity tag:

- **`[Blocking]`** — Factual contradiction, missing legal/technical requirement, broken cross-reference, or ambiguous obligation that must be resolved before approval.
- **`[Suggestion]`** — Structural improvement, clearer phrasing alternative, or reader-experience enhancement.
- **`[Note]`** — Question or verification prompt for the document owner (for example confirming a metric, date, or policy owner).

## 2. Comment vs. Tracked Edit Decision Rule

| Situation | Action |
| :--- | :--- |
| Typo, grammar, punctuation, broken spacing | Apply **tracked edit** directly; no comment needed unless subtle. |
| Terminology consistency fix | Apply **tracked edit** + add one brief comment on first occurrence. |
| Rewriting intent, policy, pricing, or legal meaning | Do **not** silently alter intent; leave a **`[Blocking]` or `[Suggestion]` comment** with proposed wording. |
| Missing section or unsupported claim | Leave a **`[Blocking]` comment** anchored to the nearest heading. |

## 3. Cleanliness Checks Before Saving

- Confirm no duplicate or stale AI comments remain on text that was already resolved.
- Ensure every comment explains **why**, not just *what* changed.
- Preserve all pre-existing human comments and tracked changes from earlier reviewers.
