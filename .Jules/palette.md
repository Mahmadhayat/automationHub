## 2026-04-18 - [Accessibility & Feedback Integration]
**Learning:** Combining immediate visual feedback (toasts) with semantic accessibility markers (ARIA labels and live regions) creates a more robust UX. Users benefit from the visual confirmation, while screen readers are correctly informed via ARIA attributes without needing to wait for the visual toast to be read.
**Action:** Always pair action-driven notifications (like 'Added to Cart') with 'aria-live' or descriptive 'aria-label' updates to ensure the application state is synchronized for all users.
