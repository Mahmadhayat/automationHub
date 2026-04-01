## 2026-04-01 - [Standardized UI Components]
**Learning:** The project uses a Next.js App Router structure with UI components located in `components/ui/`, including a pre-configured `sonner` wrapper (`sonner.jsx`) that uses `next-themes`.
**Action:** When adding global UI providers like `Toaster`, always check `components/ui/` first for existing wrappers and ensure they are integrated into the root `layout.js`.
