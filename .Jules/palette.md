## 2025-01-24 - Modernizing feedback with non-blocking notifications
**Learning:** Browser `alert()` and `confirm()` calls are jarring and block the main thread, leading to a poor user experience. Replacing them with non-blocking toast notifications (like `sonner`) provides a more seamless and modern feel while keeping the user in the flow of the application.
**Action:** Always prefer toast notifications for non-critical feedback and custom modals for confirmations to maintain a consistent and pleasant UI.
