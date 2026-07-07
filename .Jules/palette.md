## 2025-05-14 - Accessibility and Feedback Patterns
**Learning:** In a headless marketplace, users often miss background state changes (like adding to cart) if there is no immediate non-blocking feedback. Additionally, icon-only buttons (like wishlist hearts and modal close buttons) are common accessibility pitfalls that require explicit ARIA labels.
**Action:** Always implement a toast notification system (like `sonner`) for async actions and audit interactive elements for ARIA labels and proper form associations (label `htmlFor` -> input `id`).
