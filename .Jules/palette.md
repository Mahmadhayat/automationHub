## 2025-05-22 - [Accessibility and Interaction Feedback]
**Learning:** Icon-only buttons (Cart, Favorites, Close) across the marketplace lacked screen reader descriptions, and the 'Add to Cart' action lacked immediate visual feedback beyond a subtle counter change.
**Action:** Always implement `aria-label` for Lucide-based icon buttons and consider triggering state-driven UI changes (like opening a drawer) to confirm successful primary actions.
