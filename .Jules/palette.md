# Palette's Journal - Micro-UX & Accessibility Learnings

## 2025-05-14 - Accessible Forms and Feedback in AuthModal
**Learning:** The project uses `sonner` for notifications but lacked a global `Toaster` provider in `app/layout.js`, leading to silent failures/successes. Additionally, form components in `components/ui/` were used without explicit `id` and `htmlFor` associations, creating accessibility gaps for screen readers.
**Action:** Always verify the presence of `Toaster` in the root layout when implementing notifications. Ensure every `Input` has a unique `id` that matches its corresponding `label`'s `htmlFor` attribute.
