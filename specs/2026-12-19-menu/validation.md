# Validation — Menu and dish details

Use test contact data and a fresh local store unless a step requires a saved booking.

1. Count six menu items and three categories. Check that each opens its own picture and description.
2. Open Tashkent Plov. Expect 55,000 UZS and 60 minutes. Open Achichuk and expect 22,000 UZS.
3. Add a dish from its detail page. Check that the selected quantity is retained when navigating to the booking form.

Run `npx tsc --noEmit` after installation. Compare the result with the [design](../../docs/wireframes/menu.png). Verify both phone platforms before a production release.
