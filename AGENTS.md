# Architecture Rules

- Use `MinimalList` primitives for simple entity lists across operational pages so mobile and desktop rows stay visually consistent.
- Reuse `CartProductImage` for POS and ordered-item photos with an accessible fallback so missing or broken images remain readable.
- Resolve missing order-item photos from the tenant-scoped product query because legacy and server-normalized order items may omit image URLs.
- Lazy-load page modules in App.tsx and keep route Suspense boundaries in AnimatedRoutes so layouts, guards and providers stay eager while pages load on demand.
- Keep the desktop authentication illustration in AuthHero so presentation changes remain separate from the authentication flow.

- Scope navigation colors to `navigation` tokens in AppSidebar and BottomNav so navigation redesigns do not alter page themes or admin navigation.
- Keep public-home presentation and color overrides scoped to `stocknix-home`; its static product preview must not query tenant data, so marketing changes stay isolated from operational screens.
