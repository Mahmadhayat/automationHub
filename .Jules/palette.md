## 2026-05-14 - [Centralized Toast Feedback with Sonner]
**Learning:** In this design system, the `Toaster` provider is a project-specific wrapper located in `components/ui/sonner.jsx` that integrates with `next-themes`, whereas individual components trigger notifications using the functional `toast` import directly from the `sonner` package.
**Action:** Always check `components/ui/` for pre-existing UI wrappers before implementing global providers, and ensure functional triggers are imported from the base library for consistency.

## 2026-05-14 - [Accessibility for Icon-Only Buttons]
**Learning:** Heart icons (wishlist) and 'X' buttons (modals) are frequently implemented without text labels, making them invisible to screen readers.
**Action:** Proactively scan for interactive SVG/Lucide icons and ensure they have descriptive `aria-label` attributes.
