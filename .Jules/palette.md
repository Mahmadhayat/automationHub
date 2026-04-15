## 2026-04-15 - [Form and Cart Accessibility Patterns]
**Learning:** In this marketplace app, the AuthModal and Cart components lacked basic accessibility features like label-input associations and live region updates for dynamic quantities. Using React's `useId` ensures unique, stable IDs for form fields, and `aria-live="polite"` provides necessary feedback for screen reader users when cart quantities change.
**Action:** Always use `useId` for new form components and ensure dynamic textual updates (like counts or totals) are wrapped in `aria-live` regions.
