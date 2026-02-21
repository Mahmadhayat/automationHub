## 2026-02-21 - Accessibility in Shared Form Components
**Learning:** In a multi-vendor marketplace with overlapping authentication flows (buyer/seller/admin), using stable, unique IDs via React's `useId` hook is critical to prevent label/input collision when modals are reused or multiple instances exist.
**Action:** Always prefer `useId()` over hardcoded strings for `htmlFor` and `id` in form components to ensure screen reader reliability.
