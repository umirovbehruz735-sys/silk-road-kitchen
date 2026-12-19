# Validation — Home screen

Use test contact data and a fresh local store unless a step requires a saved booking.

1. Launch the app. Confirm the photograph loads without a network request, and the name and hours match the drawing.
2. Tap View menu, Home, Book a table and My Bookings. Check the destination and tab selection each time.
3. At a width of 360 pixels, check that no text runs off the page and the two primary actions are at least 56 pixels high.

Run `npx tsc --noEmit` after installation. Compare the result with the [design](../../docs/wireframes/home.png). Verify both phone platforms before a production release.
