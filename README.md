# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Run the project

The app uses Expo Router, React Native and TypeScript. The menu, schedule and kitchen are local demo data. A reservation has no effect outside this device. Use sample contact details.

Use Node 24 LTS with npm. From this directory run the following commands.

```sh
npm install
npx tsc --noEmit
npm test
npx expo start
```

Press **w** for the Expo web app. For Android or iPhone use an Expo Go client that supports SDK 55, or a compatible development build. If Expo reports a version mismatch, run `npx expo install --check` and review its recommendations.

The separate standalone browser preview in the hand-in package needs no installation. It uses the same screen components and reservation functions with a small browser renderer and localStorage. It is independent of Metro. See [verification notes](docs/verification.md) for test coverage.

## Try the Friday exercise

1. Open **Book a table**. Select a future Friday at least two hours ahead. **Next dates** moves to the second week.
2. Set **4** guests. Pick **17:00** to see the full-time response, then **19:00** to continue.
3. Use a sample guest name and a phone number with 7 to 15 digits. Tap **Continue to pre-order**.
4. Tap **+** once for Tashkent Plov and twice for Achichuk. Scroll to the review. The total is **99,000 UZS**. The kitchen starts at **18:00**.
5. Tap **Confirm booking** and open **My Bookings**. Reload and verify the reference. To release the table, choose **Cancel booking** and **Yes, cancel**.

## Project guide

- [Design](docs/README.md) contains seven wireframes, the labelled guest flow, and UML class and sequence diagrams.
- [Mission](specs/mission.md), [technology choices](specs/tech-stack.md) and [roadmap](specs/roadmap.md) define the exercise.
- The five dated directories under `specs/` hold a plan, requirements and a validation procedure for each phase.
- `app/` contains the Expo routes. `src/` holds screen components, the menu, availability rules, reservation service and storage controller. `tests/` contains Node tests.
- [Booking confirmation](docs/screenshots/06-confirmation.png) shows the exercise result in the offline browser preview.

## Implementation references

[Expo SDK 55](https://docs.expo.dev/versions/v55.0.0/) · [Expo Router](https://docs.expo.dev/versions/v55.0.0/sdk/router/) · [AsyncStorage](https://docs.expo.dev/versions/v55.0.0/sdk/async-storage/)

## Menu photography

The six photographs are bundled locally. The links below open the source pages on Wikimedia Commons. The license shown for each photograph also applies to its resized or cropped version.

| Menu item | Original photograph | Photographer | License | Preparation |
|---|---|---|---|---|
| Tashkent Plov | [14T 20240407 19.jpg](https://commons.wikimedia.org/wiki/File:14T_20240407_19.jpg) | BeshevI | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Resized |
| Lamb Shashlik | [14T 20240408 20.jpg](https://commons.wikimedia.org/wiki/File:14T_20240408_20.jpg) | BeshevI | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Cropped and resized |
| Manti | [Manti 1.jpg](https://commons.wikimedia.org/wiki/File:Manti_1.jpg) | Scudsvlad | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Resized |
| Achichuk | [Ачік-чучук.jpg](https://commons.wikimedia.org/wiki/File:%D0%90%D1%87%D1%96%D0%BA-%D1%87%D1%83%D1%87%D1%83%D0%BA.jpg) | Olexdj | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Resized |
| Spring Salad | [Cucumber, Radishes, Mint & Feta Salad (8395667977).jpg](https://commons.wikimedia.org/wiki/File:Cucumber%2C_Radishes%2C_Mint_%26_Feta_Salad_%288395667977%29.jpg) | Cajsa Lilliehook | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | Resized |
| Green Tea | [Uzbek tea couple with traditional coloration.jpg](https://commons.wikimedia.org/wiki/File:Uzbek_tea_couple_with_traditional_coloration.jpg) | Ekaterina Kvelidze | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Cropped and resized |

The photographs illustrate the dishes. The shashlik photo shows a mixed grill. The spring salad in the original photo contains mint and feta. The restaurant name, stakeholder brief and assignments come from Introduction to IT, Homework 13 and the accompanying starter project.
