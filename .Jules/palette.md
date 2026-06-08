## 2024-05-15 - Improving Interaction Feedback and Accessibility

**Learning:** Replacing blocking browser `alert()` calls with non-blocking `sonner` toast notifications significantly improves user flow and delight. Additionally, screen readers often ignore `aria-label` updates on non-interactive elements like quantity spans; using `aria-live="polite"` is a more reliable pattern for announcing status changes.

**Action:** Always prefer `sonner` or similar toast libraries for success/error feedback. Ensure dynamic status text (like cart counts or quantities) uses `aria-live` to keep screen reader users informed without interrupting their focus.
