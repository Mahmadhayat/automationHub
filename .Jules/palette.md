## 2025-05-15 - Improving Accessibility in Modal Forms
**Learning:** In Next.js App Router projects using shared UI components, hardcoding IDs for form fields can lead to collisions or duplicate IDs if the component is rendered multiple times (e.g., in a persistent modal).
**Action:** Use React's `useId` hook to generate unique, stable IDs for `Input` components and their corresponding `Label` elements to ensure screen readers correctly associate them.

## 2025-05-15 - Replacing Blocking UI with Toasts
**Learning:** Browser `alert()` calls are blocking and inconsistent with modern UI/UX. For Next.js projects, `sonner` provides a lightweight, non-blocking way to provide feedback that matches the application's design system.
**Action:** Always prefer `sonner` toasts for success/error notifications over native browser alerts. Ensure the `Toaster` is placed in the root `layout.js`.
