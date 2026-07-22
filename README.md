# Greenfield SMS — Smart School Management (wireframes → hi-fi)

A dependency-free, clickable implementation of the **Smart School Management SaaS**
key-screen wireframes, built in the **Broadsheet** design system (newsprint set for
the web: near-black Source Serif 4 on paper white, with process cyan `#0088b0` and
magenta `#d6006c` used small and deliberately).

Open **`index.html`** in any browser — no build step, no server, no dependencies.

## What's implemented

Every screen from `Wireframes.dc.html`, promoted from low-fi to interactive hi-fi:

### School admin (`#/admin/…`)
- **Dashboard** — three switchable directions: *KPI-first*, *"What needs me" task inbox*, and *Owner branch-comparison*.
- **Students** — filterable list with a slide-in profile drawer (Profile / Guardians / Fees / Attendance / Docs tabs).
- **Admissions** — drag-and-drop pipeline kanban (New → Confirmed) with enquiry detail + follow-up log.
- **Fees** — accountant collection screen: pick fee heads, live payable calculation, concessions, payment method, receipt.
- **Exams** — marks-entry grid (Enter/Tab navigation, below-pass + absent handling) with a live report-card preview.
- **Setup wizard** — guided onboarding with terminology choices, structure presets, and a live class preview.
- Plus working Attendance, Timetable, Notices and Reports pages.

### Teacher (`#/teacher/…`) — mobile
- **Home** — the "now" class, quick tiles, today's schedule, pending parent requests.
- **Attendance** — one-thumb roster; tap a chip to cycle **P → A → L → ½**, with repeat-absence flagging.

### Parent (`#/parent`) — mobile
- Multi-child switcher, fee dues with UPI pay flow, attendance, homework, notices and results.

### Platform super-admin (`#/platform`)
- Tenant table with plan, usage, billing-health status and per-tenant actions; MRR / trials / overdue KPIs.

## Structure

```
index.html          entry point (mounts #root)
assets/styles.css   Broadsheet design tokens + app components
assets/data.js      in-memory demo data (global DB)
assets/app.js       hash router, app shells, all views & interactions
```

## Notes
- Routing is hash-based (`#/admin/students`, `#/teacher/attendance`, …) so it works from `file://`.
- All data is in-memory demo data; edits (collecting a fee, moving a kanban card, marking attendance) persist for the session only.
- Design source: the project's Broadsheet design system — Source Serif 4, paper-white ground, process-ink accents, whitespace-led hierarchy.
