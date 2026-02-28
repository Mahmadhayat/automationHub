## 2026-02-28 - [Accessible Forms and Feedback]
**Learning:** Proper accessibility requires more than just placeholders; it needs semantic association between labels and inputs using stable IDs (like `useId`). Additionally, replacing browser `alert()` with modern toast notifications significantly improves the user flow by making feedback non-blocking.
**Action:** Always use `useId` for form controls and prefer `sonner` for status notifications.
