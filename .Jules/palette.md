# Palette Journal

## 2025-05-15 - Consistent ARIA Labels for Icon-Only Buttons
**Learning:** Marketplace templates often use icon-only buttons for repetitive actions (wishlist, quantity adjustments, close buttons). These are frequently missed by automated accessibility checks if they contain an SVG but no text content.
**Action:** Always audit for interactive SVGs without adjacent text and ensure `aria-label` or `title` is provided.

## 2025-05-15 - Form Accessibility in Modals
**Learning:** Authentication modals often reuse generic input components where ID collisions can occur if multiple instances exist (e.g., login and signup on the same page).
**Action:** Use React's `useId` hook to generate unique, stable IDs for form inputs to ensure `htmlFor` associations remain valid and unique.
