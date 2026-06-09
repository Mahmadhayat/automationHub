## 2025-05-14 - Accessible Feedback and Interactions

**Learning:** When using global state managers (like CartContext) to trigger side-effects (like toasts), the side-effect should be called outside the state updater function to avoid duplicate triggers in React Strict Mode. Additionally, standard overlay interactions (like backdrop-click to close) and dynamic status announcements (using aria-live) are essential for a polished and inclusive user experience.

**Action:**
1. Place `toast()` calls in the action handler but outside `setX(prev => ...)`.
2. Always implement backdrop-click handlers for custom modal/sidebar overlays.
3. Use `role="status"` and `aria-live="polite"` for text that updates dynamically (e.g., quantity counts).
