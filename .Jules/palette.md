## 2025-05-14 - Icon-only Button Accessibility Pattern
**Learning:** Many interactive elements in this project (Cart, AuthModal, Dashboards) use icon-only buttons (X, Minus, Plus, Trash2) without descriptive ARIA labels, making them inaccessible to screen reader users.
**Action:** Always check for Lucide icons inside Buttons and ensure an `aria-label` is provided that describes the action, especially in sidebars and modals.
