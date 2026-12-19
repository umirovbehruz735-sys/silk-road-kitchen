# Validation — Book a table

Use test contact data and a fresh local store unless a step requires a saved booking.

1. Choose a future Friday at 17:00. Verify no table is free and choose the suggested 19:00 option.
2. Set four guests and verify that table 2 is available on an empty device. Eight guests must receive table 4.
3. Try an empty name and an invalid phone number. Correct both and continue. Check that past slots are blocked.

Run `npx tsc --noEmit` after installation. Compare the result with the [design](../../docs/wireframes/book-a-table.png). Verify both phone platforms before a production release.
