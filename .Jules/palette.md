# Palette's Journal

## 2025-03-06 - [Toasts over Alerts]
**Learning:** Browser `alert()` calls are disruptive and break the modern aesthetic of a Next.js application. Using non-blocking toast notifications like `sonner` significantly improves the flow of user interactions (e.g., checkout, adding to cart).
**Action:** Always check if a project has an existing toast library (like `sonner` or `react-toast`) before defaulting to browser natives or adding new UI dependencies.

## 2025-03-06 - [A11y for Icon Buttons]
**Learning:** Heart icons and other decorative buttons are often implemented as bare SVG/Icon components without labels. This makes them invisible to screen readers.
**Action:** Always ensure icon-only buttons have a descriptive `aria-label`.
