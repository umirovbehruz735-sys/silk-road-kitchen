# Tech stack

| Layer | Choice | Reason |
|---|---|---|
| Language | Strict TypeScript | Typed forms, orders and booking states |
| Client | React 19.2, React Native 0.83 and Expo SDK 55 | Shared Android, iPhone and web code |
| Navigation | Expo Router with file-based tabs | Home, Menu and My Bookings stay available during checkout |
| Platform support | expo-asset, expo-font, expo-linking, expo-constants, expo-status-bar, react-native-screens and react-native-safe-area-context | Local media, routing and screen insets |
| Interface | StyleSheet, system fonts, @expo/vector-icons | Warm ivory, deep teal and terracotta. Main buttons are at least 56 high with 18-point labels |
| Web | React DOM and React Native Web | Run the Expo project in a browser |
| Mock data | Local TypeScript records and six bundled JPEGs | The teaching brief provides no menu price list or live table inventory |
| Storage | @react-native-async-storage/async-storage | Persist a single local record with bookings and simulated kitchen tickets |
| Checks | TypeScript and Node's built-in test runner | Check data rules separately from rendering |

## Domain model

The UML drawings are under `docs/uml/`. TypeScript uses records and functions so stored JSON can be reloaded without rebuilding class instances.

- Customer has a name and phone. Each booking stores one customer.
- Table has a number and seats. The four sample tables seat 2, 4, 6 and 8 guests respectively.
- Booking has a reference, customer, date, time, guests, table, status and zero or one pre-order. Status moves from requested to confirmed and may then become cancelled.
- MenuItem has an id, name, category, ingredients, integer price in UZS, preparation minutes and a local image key.
- Each OrderItem contains one menu item and a positive integer quantity. Its subtotal is unit price times quantity.
- PreOrder owns at least one order item. Its total is the sum of subtotals. The kitchen starts at arrival minus the longest preparation time, assuming parallel preparation.
- A kitchen ticket is the local result of dispatch, identified by the booking reference. Cancellation removes that ticket.

## Scheduling assumptions

Use Tashkent civil time (UTC+05:00) even if the device is in another zone. Show 14 dates starting today. Two-hour sittings start at 11:00, 13:00, 15:00, 17:00, 19:00 and 21:00. A Friday or Saturday 17:00 fixture exercises the full-table path while 19:00 remains available for the exercise. Pre-orders close exactly 120 minutes before arrival, with the boundary allowed. These slots, capacities, demonstration prices and available dates are prototype choices.

## Running

Install Node 22.14+ or 24 LTS and npm. Run `npm install`, `npx tsc --noEmit`, `npm test` and `npx expo start`. Press **w** for the browser or use a compatible Expo Go client. See the README for the separate offline preview.

## Limitations

There is no backend, remote database, external messaging, payment or account system. Storage is local and unencrypted. Use demonstration contact details only. This prototype cannot hold real tables or notify a real kitchen.
