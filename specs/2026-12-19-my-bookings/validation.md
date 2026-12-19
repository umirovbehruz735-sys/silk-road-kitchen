# Validation — My Bookings and cancellation

Use test contact data and a fresh local store unless a step requires a saved booking.

1. Start with fresh storage and open My Bookings. Check the empty state and Book a table action.
2. Complete the Friday task and reload. Verify the same reference, quantities and total appear.
3. Choose Cancel booking, then keep the reservation. Cancel again and confirm. Reload and verify the cancelled status persists.
4. Book the same slot again. Check the released table can be reused and the new booking has a distinct reference.

Run `npx tsc --noEmit` after installation. Compare the result with the [design](../../docs/wireframes/my-bookings.png). Verify both phone platforms before a production release.
