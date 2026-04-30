## 2026-04-30 - Standardizing Feedback with Sonner
**Learning:** The application includes `sonner` and a themed wrapper in `components/ui/sonner.jsx`, yet still uses blocking `alert()` calls for checkout feedback. This creates an inconsistent and less accessible user experience.
**Action:** Replace legacy `alert()` calls with `toast` from `sonner` and ensure the global `Toaster` is correctly integrated into the root layout.
