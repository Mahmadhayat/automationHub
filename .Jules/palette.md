# Palette's Journal - Critical UX/Accessibility Learnings

## 2025-05-14 - Standardizing Global Feedback
**Learning:** Browser `alert()` calls are disruptive and break the user's flow. Using a non-blocking toast notification system (like `sonner`) provides a more modern and pleasant experience.
**Action:** Always prefer toast notifications for non-critical confirmations and feedback.

## 2025-05-14 - Accessible Cart Controls
**Learning:** Icon-only buttons in cart components (increase/decrease/remove) are inaccessible to screen reader users if they lack descriptive labels.
**Action:** Ensure all icon-only buttons have `aria-label` attributes that describe their specific action.
