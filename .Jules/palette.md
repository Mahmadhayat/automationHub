## 2026-04-16 - [Accessibility & Feedback Optimization]
**Learning:** Generic browser `alert()` calls interrupt the user flow and lack styling; replacing them with non-blocking toast notifications improves the "delight" factor. Proper label-input association using `useId` is critical in Next.js to prevent hydration mismatches while ensuring accessibility.
**Action:** Always check for `alert()` usage and replace with `sonner` or similar toast libraries. Use `useId` for all form fields to ensure stable and unique IDs.
