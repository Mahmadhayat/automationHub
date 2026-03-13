## 2024-05-15 - Improving Form Accessibility and Feedback

**Learning:** When a page contains multiple forms with similar fields (e.g., "Email Address" in both a Login Modal and a Newsletter footer), using static IDs for inputs can lead to accessibility collisions. React's `useId` hook provides stable, unique IDs that ensure labels are always correctly associated with their respective inputs, even in complex or dynamic layouts.

**Action:** Always use `useId()` to link labels to inputs in shared components or modals. Additionally, replacing blocking browser `alert()` calls with non-blocking toast notifications (like `sonner`) prevents breaking the user's flow while still providing clear feedback for asynchronous operations.
