# Validation — Pre-order and confirmation

Use test contact data and a fresh local store unless a step requires a saved booking.

1. On a future Friday at 19:00 add one plov and two Achichuk. Expect 55,000 + 44,000 = 99,000 UZS and a kitchen start at 18:00.
2. Remove all items and confirm a table only. Verify there is no kitchen ticket.
3. Use the automated clock tests to verify the 120 and 119 minute boundaries. Recheck that a late order cannot pass on confirmation.
4. Verify that confirmation includes one unique reference, date, time, table, party size and itemized total.

Run `npx tsc --noEmit` after installation. Compare the result with the [design](../../docs/wireframes/pre-order.png). Verify both phone platforms before a production release.
