## 2024-05-24 - [Micro-UX: Standardizing Feedback and Accessibility]
**Learning:** Browser `alert()` calls disrupt the user flow and lack visual consistency with modern design systems. Additionally, icon-only buttons (like favorites or close icons) are invisible to screen readers without explicit `aria-label` attributes.
**Action:** Always prefer the project's existing toast library (e.g., `sonner`) for non-blocking notifications and ensure every interactive icon has a descriptive ARIA label. Use `useId` to reliably link form labels to inputs for accessible form controls.
