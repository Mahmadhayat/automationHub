## 2025-05-14 - Improve cart feedback and accessibility

**Learning:** Replace disruptive browser `alert()` calls with polished, non-blocking toast notifications (like `sonner`) for a more integrated UX. Additionally, for UI triggers that display a count (like a Cart button in the header), use a dynamic `aria-label` that includes the current count to provide screen reader users with immediate context.

**Action:** Always check for browser `alert()` usage and replace them with toasts. Ensure dynamic counts in UI triggers are reflected in `aria-label` attributes.
