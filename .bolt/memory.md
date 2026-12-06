# Project memory

## Product intent & audience

- "Mini Cookies" Agency Admin Portal — internal admin dashboard for a talent/creator agency; not public-facing.
- Built incrementally, section by section. Completed: Dashboard, Statistics, Payouts, Schedule, Staff, Onboarding, Competitions. Remaining placeholders: Library, Tasks.
- Strictly no fabricated data — all states start at zero/empty until real entries/CSVs are imported or the user acts; derived figures come from real data (Statistics ledger / DB).

## Brand personality & voice

- Minimalist, modern dark-mode SaaS aesthetic; crisp and understated rather than decorative.
- Wordmark "Mini Cookies." with the trailing period accented in pink.

## Visual design & UX direction

- Palette: pure black (#000000) canvas; elevated cards #0A0A0A / #111111 with thin subtle borders; deep pink (#FF1493) accent for active nav/pills, primary actions, highlights, selected filter chips, shift blocks, progress bars, and coverage-gap flags; white primary text; muted gray (#888888) secondary labels.
- Box-based card layout, generous spacing, rounded corners; uppercase small labels for KPI/table headers.
- Top bar: brand far left; 9 NavLinks (pink active state) center/left; "Meetings" slide-over and Logout far right. Responsive mobile → desktop.
- Placeholder pages: title + 1-line subtitle + 2 empty dark container cards.
- Completed page layout patterns (established, reuse across new pages):
  - Header with pink primary action button + secondary config action → filter bar card → KPI box row → main breakdown/ledger cards → detail drawer/modal editor.
  - Statistics: date-range popovers + quick period pills + platform filters grouped Streaming / Off-Platforms / Subscription Pages → 5 KPI boxes → Revenue Over Time → platform/model breakdown cards → "All Entries" ledger with column order DATE | MODEL | TOKENS (STREAMING) | OFF-PLATFORM (USD) | SUBSCRIPTION PAGE (USD) | TOTAL GROSS (USD) | AGENCY SPLIT (USD) | NET MODEL PAYOUT (USD).
  - Payouts: model pills + platform selector with category batch buttons → 4 KPI boxes → clickable Per-Platform Breakdown cards → 4-step Manual Payout Control Ledger (Funds Processing → Ready for Request → Payout Requested → Payment Issued; "Issue Payment" modal captures transaction hash/receipt/note) → per-creator Payment Configuration & Routing cards with edit modal.
  - Schedule: "+ Book / Assign Shift" modal (creator, date, start/end incl. overnight, platform category/channel, notes) → model filter pills + week navigation → 3 KPI boxes → 7-day Mon–Sun calendar grid with color-coded shift blocks; empty-slot click pre-fills modal, shift click opens detail/edit drawer → Shift Roster & Duty Log table.
  - Staff: "STAFF SCHEDULING & ALLOCATION MATRIX" header with "+ Add Staff Member" modal (name, role Chatter/Manager/Ops, assigned creators, dedicated platforms, shift window, active status) → Role + Creator filters → 3 KPI boxes → Allocation Matrix table with row-click edit drawer → Shift & Duty Coverage Summary flagging unassigned creators/uncovered channels.
  - Onboarding: "ONBOARDING & APPLICATION HUB" header with "+ Add Applicant / Intake" modal (name, @handle, email, WhatsApp/contact, onboarding branch Path A/B/C, discovery call status, initial stage) → stage filter pills → 4 KPI cards → full-width Creator Intake pipeline table → Applicant Review slide-over drawer (Verification & Account Setup checklist path-dependent, Hardware/Toys/Wardrobe/Streaming Environments audit, Admin Decision Controls with "Approve & Activate on Roster").
  - Competitions: "INCENTIVE COMPETITIONS" header with "+ Create Competition" modal (Title, Metric Type: Total Tokens / Gross Revenue (USD) / Streaming Hours / Consistent Shifts, Target Milestone, Start/End Dates, Reward Tier: Luxury Interactive Device / Sponsored Spa Day / Luxury Weekend Hotel Getaway / custom, Eligible Creators from Dashboard roster) → filter pills Active/Upcoming/Completed with live counts → 3 KPI cards (Active Challenges, Participating Models, Rewards Unlocked) → full-width challenge cards (title, date range, metric badge, pink reward pill, "Uniform Split Applied" badge) with ranked leaderboard rows (rank, creator, progress vs. target, pink progress bar, "Update Progress" control, "Mark Claimed / Unmark Claim" toggle); empty state "No active competitions yet — click + Create Competition to launch a challenge".
- Modal pattern reused across configurators/importers/booking: clean dark modal, immediate label updates on save, drag-and-drop multi-CSV + manual entry side by side with live split preview; per-row delete + CSV export in ledger.
- Platform rosters: Streaming = Stripchat, Chaturbate, MyFreeCams + 2 optional; Off-Platform = WhatsApp, Telegram, Snapchat + 2 optional; Subscription = OnlyFans, Fansly + 2 optional; optional names sync from Statistics config.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind classes, lucide-react icons, `@/` path alias (per `.bolt/prompt` global instructions).
- React Router; each page its own file in `src/pages/`. Routes/nav order: Dashboard `/dashboard`, Statistics `/statistics`, Payouts `/payouts`, Schedule `/schedule`, Staff `/staff`, Onboarding, Competitions `/competitions`, Library, Tasks. `/` → `/dashboard`; unknown routes fall back to dashboard.
- Dashboard (`Dashboard.tsx`) is locked — do not alter; its creator roster (Sara, Amy) drives Payouts model pills, Statistics breakdowns, Schedule model filters, Staff creator assignment, and Competitions eligible creators/leaderboards. Never modify other completed pages when building a new one.
- Onboarding approval flow: "Approve & Activate on Roster" adds the applicant to the Dashboard roster as Active at 100% via callback (no direct prop mutation); page starts empty, all KPIs computed from real records.
- Competitions are DB-backed (Supabase migrations): competitions, progress entries, and claimed-reward state persist across reloads; KPIs and leaderboard ranks derived from real records, never hardcoded. Competition progress is manual admin-entry ("Update Progress"), and rewards track Claimed/Fulfilled status.
- Supabase-backed (via migrations): Statistics entries, optional platform names, stored CSV audit files, payout statuses/proof/payment configurations, `shifts` table, `staff` table, Onboarding applicants/checklists/hardware audit records, and competitions records — all persist across reloads; computed figures come from DB, never hardcoded.
- Optional platform names are admin-editable and persist; saved labels propagate to filters, breakdowns, forms, and staff platform pickers.
- Agency split percentage is editable; splits calculated at entry/CSV ingest; Payouts derives Net Payout from Statistics; competitions apply a uniform split badge rather than per-creator splits.
- Payout statuses default to "Funds Processing"; payment cards show "No payment details saved yet" until configured.
- Avoid adding data or features to remaining placeholder pages until the user populates each section.

## Open questions & assumptions

- Logout is a placeholder; no authentication flow exists.
- Meetings slide-over content beyond placeholder boxes is undetermined.
- Functionality of Library, Tasks is undefined — to be specified per section.
- Payment proof verification is manual; no automated payout processing.
- Shift status lifecycle beyond Scheduled/Completed/Missed is undefined; coverage-gap heuristics may need refinement.
- Competition reward fulfillment is manual (admin marks Claimed); no vendor integration or automated reward delivery.
- Environment note: startup "missing Supabase URL" error was the preview racing env injection; resolves on refresh.
- Onboarding verification file uploads (ID/photos/videos) are checklist toggles only; actual file storage/verification workflow undefined.