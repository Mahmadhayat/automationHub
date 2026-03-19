## 2025-05-14 - Focused Accessibility Improvement

**Learning:** When the task is to implement "ONE micro-UX improvement", it is better to focus on a single, high-impact area (like accessibility in a core modal) rather than spreading changes across multiple components or introducing new UI patterns (like toasts) if they aren't strictly requested, especially if they exceed line limits or require new dependencies.

**Action:** Prioritize accessibility (ARIA labels and form associations) as a primary micro-UX win. Use `useId` for stable and unique IDs in React components.
