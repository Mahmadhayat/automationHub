## 2025-05-14 - Accessibility Gaps in Auth Forms and Icon Buttons
**Learning:** React components often omit 'id' and 'htmlFor' associations for labels, and icon-only buttons frequently lack ARIA labels, making them inaccessible to screen readers.
**Action:** Always verify form inputs have unique IDs linked to labels and ensure all icon-only buttons describe their action via 'aria-label'.
