# Roadmap

Each phase has its own plan, requirements and validation checklist. The checkboxes track implementation. See docs/verification.md for actual test coverage and pending device checks.

## Phase 1 — Home screen

- [x] Start with a clean Expo Router project without any template demo pages.
- [x] Add persistent Home, Menu and My Bookings tabs with readable labels.
- [x] Show the name, a local plov photograph, daily hours, Book a table and View menu.

## Phase 2 — Menu and dish details

- [x] Add mock MenuItem records with prices, preparation times and bundled photographs.
- [x] Group the items by category and show prices in UZS.
- [x] Open the selected dish, let the guest add it to a draft and return to the menu or book.

## Phase 3 — Book a table

- [x] Offer Tashkent dates, opening times, party size, name and phone.
- [x] Match the smallest suitable free table and show alternatives when a slot is full.
- [x] Validate contact details and future times before proceeding. Reuse the check on confirmation.

## Phase 4 — Pre-order and confirmation

- [ ] Change quantities, calculate line totals and display the order total in UZS.
- [ ] Enforce the two-hour cut-off and calculate the start time for the longest dish.
- [ ] Recheck the table, create and save a confirmed booking, send its ticket to the local kitchen and display its reference.

## Phase 5 — My Bookings and cancellation

- [ ] Restore local data and present upcoming visits, previous visits and cancellations.
- [ ] Display each booking reference, status, table, party size, time, dishes and total.
- [ ] Ask for confirmation before cancelling. Persist the change and remove the pending kitchen ticket.

## Later

Shared inventory and a live kitchen connection would require a backend. Payments, reviews, loyalty points and reminders are outside this lab.
