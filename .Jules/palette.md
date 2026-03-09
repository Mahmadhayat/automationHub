# Palette UX Journal

## 2025-05-14 - Initial UX Observation
**Learning:** The application uses browser `alert()` for checkout confirmation, which is disruptive and inconsistent with the modern UI. Icon-only buttons lack `aria-label`, making them inaccessible to screen readers.
**Action:** Replace `alert()` with `sonner` toasts and add descriptive `aria-label` to all icon-only buttons.
