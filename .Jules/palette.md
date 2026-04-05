## 2026-04-05 - [Micro-UX Improvement in Cart]
**Learning:** Replacing blocking browser `alert()` calls with `sonner` toast notifications significantly improves user flow continuity, while adding `aria-label` to icon-only buttons is critical for screen reader users to understand dynamic cart actions.
**Action:** Always check for `alert()` calls in core user flows and ensure icon-only buttons have descriptive, dynamic ARIA labels.
