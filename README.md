# appik — Creative Work Management (Frontend)

React + TypeScript + Tailwind CSS + Vite. Data masih mock (`src/data.ts`), siap diganti Supabase.

```bash
npm install
npm run dev
```

Halaman (11): Sign In `/login`, Overview `/`, My Tasks `/tasks`, Task Detail `/tasks/:id`, Inbox `/inbox`,
Clients `/clients`, Projects `/projects`, Project Detail `/projects/:id` (Board/List/Files), Calendar `/calendar`,
Team `/team`, Reports `/reports`. Settings & Profile masih placeholder.

Design tokens ada di `tailwind.config.js` dan `src/index.css` (sesuai DESIGN.md).

## Update 2
Added: Settings (General, Members & Roles, Billing, Integrations, Notifications), Profile, Forgot/Reset Password, Command Palette (⌘K), Notifications popover, avatar menu, tabbed Quick Create, Confirm/Delete modals, Invite/Edit Role/Edit Client modals, Member Detail drawer, Upload/File Preview modals, Export Report + date range, My Tasks filter + empty state, Project Detail Overview/Calendar/Timeline.
Still mock: data in src/data.ts, auth, Compare Versions, New Message, Inbox detail view.
