# Palette's Journal - Critical UX Learnings

## 2024-05-23 - Micro-UX and Accessibility Improvements
**Learning:** Replacing jarring browser `alert()` calls with non-blocking toast notifications (like `sonner`) significantly improves the perceived flow of the application. Additionally, icon-only buttons are a common accessibility gap; adding descriptive `aria-label` attributes ensures screen reader compatibility without altering the visual design.
**Action:** Always check for native browser dialogues (`alert`, `confirm`, `prompt`) and replace them with toast notifications. Audit all icon-only buttons for missing `aria-label`.
