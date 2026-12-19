# Verification record

The demonstration uses the scenario in Homework 13. No real table is held and no external kitchen or phone receives a message.

## Checks completed

| Check | Observed result |
|---|---|
| Automated tests | All 14 Node tests passed, including the exact two-hour cutoff, invalid contacts, oversize parties, sold-out slots, a double tap and failed writes. |
| TypeScript | The compiler checked catalog, tables, service and session under strict settings without emitting files. TSX components were transpiled for the browser preview. |
| Screens | All seven views opened in the standalone preview. Menus and dates were selected through browser controls. |
| Layout | The browser preview was checked at viewport widths of 320, 360, 390 and 430 CSS pixels. |
| Main task | Friday 25 December 2026 at 19:00, four guests, table 2. One plov at 55,000 and two salads at 22,000 each give 99,000 UZS. The kitchen start is 18:00. |
| Alternate slot | Friday at 17:00 showed no free table and a suggestion for 19:00. |
| Editing and cutoff | Reducing the salad count to one gave 77,000 UZS. For a visit 119 minutes away the app offered a table only. Moving the visit later retained the draft. |
| Persistence | After reload, the original reference and items were present. Keeping the reservation preserved it. Confirming cancellation freed table 2 and the next booking had a new reference. |
| Git | Each of the five phases has a feature specification, a branch commit and a merge into main. |

The screenshots in this directory were captured in Chromium from the standalone preview using a 390 × 844 viewport at double pixel density. It uses the same TSX screen functions, TypeScript business logic and local images as the Expo code. A small browser renderer maps the controls to HTML and uses browser storage. The images demonstrate that web preview.

## Pending checks

The build environment could not reach the npm registry. The Expo dependency installation, full project type check with installed React Native types, Metro launch, Expo Go and Android/iOS testing remain unverified. Run the README commands and use each feature's validation list for the Expo check. Package versions are specified in package.json. No lockfile is supplied.

The supplied diagrams are digital study references. The assignment asks the student to provide photographs of hand-drawn work. There is no remote repository or eClass submission in this package.
