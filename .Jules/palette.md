## 2026-05-26 - Accessible Feedback Patterns in Marketplace Apps
**Learning:** In e-commerce interfaces, users expect immediate confirmation for non-destructive actions (like "Add to Cart") and clear, non-blocking feedback for state changes. Using browser `alert()` disrupts the flow and is inaccessible to many assistive technologies. Additionally, icon-only buttons in the cart (like quantity adjustments) are frequently missing labels, making the cart unusable for screen reader users.

**Action:** Always replace `alert()` with accessible toast notifications (e.g., `sonner`). Ensure every icon-only control has a descriptive `aria-label`. For repetitive list actions (like "Remove"), use dynamic labels that include the item name to provide unique context for each button.
