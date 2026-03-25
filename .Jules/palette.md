## 2026-03-25 - Non-blocking Feedback Pattern
**Learning:** Replacing blocking browser `alert()` calls with non-blocking toast notifications improves the user flow and prevents the UI from becoming unresponsive during critical actions like checkout.
**Action:** Use `sonner`'s `toast` for success/error feedback and utilize the `description` field for secondary information to keep the main message concise.
