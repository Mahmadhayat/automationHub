## 2024-05-23 - Accessibility and Feedback Improvements

**Learning:** UI components in this repository often used icon-only buttons without descriptive `aria-label` attributes and form inputs without proper `id`/`htmlFor` associations, which hinders screen reader usability. Additionally, generic browser `alert()` calls were used for critical user feedback, creating a jarring UX.

**Action:** Always verify that `Input` components have a unique `id` matching their `label`'s `htmlFor` attribute. Use `aria-label` for all `Button` components that only contain icons. Replace `alert()` with non-blocking toast notifications (e.g., `sonner`) to provide a smoother, modern feedback loop.
