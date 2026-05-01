## 2026-05-01 - [React Side Effects in Context Updaters]
**Learning:** Side effects like toast notifications should never be placed inside React state updater functions (e.g., `setCartItems(prev => { ... })`). In React 18+ Strict Mode, these updaters can run twice in development, leading to duplicate notifications. Even in production, it violates the expectation that state updaters are pure functions.
**Action:** Always trigger side effects before or after the state update call, using current state or local variables to determine the appropriate feedback message.
