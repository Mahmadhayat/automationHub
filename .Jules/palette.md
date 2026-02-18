## 2025-05-14 - AuthModal Accessibility and Feedback Patterns

**Learning:** Form components often lack explicit association between labels and inputs, which hinders screen reader users and reduces the clickable area for labels. Additionally, providing non-blocking feedback (toasts) alongside persistent UI error messages ensures users are informed of success/failure without losing context.

**Action:** Always ensure `Input` components have a unique `id` and their corresponding `label` has a matching `htmlFor` attribute. Implement `sonner` toasts for immediate feedback on async actions like authentication, while maintaining in-form error states for persistent context.
