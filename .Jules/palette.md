## 2025-05-14 - [Accessible Form Patterns in Modals]
**Learning:** Common UI components like `AuthModal` that appear across the app should use React's `useId` hook to generate unique IDs for form labels and inputs. This prevents ID collisions if multiple instances of the component (or similar components) are rendered, ensuring that screen readers correctly associate labels with their respective inputs.
**Action:** Use `useId` for all form-related components to guarantee unique `htmlFor`/`id` pairings.
