## 2025-05-14 - Enhancing Feedback and Accessibility

**Learning:** Replacing blocking `alert()` calls with non-blocking toast notifications significantly improves user flow and perceived performance. Additionally, ensure all icon-only buttons have explicit ARIA labels and form inputs are correctly associated with their labels for screen reader accessibility.

**Action:** Always integrate a notification library (like `sonner`) in the root layout and audit interactive components for ARIA labels and proper label-input association.
