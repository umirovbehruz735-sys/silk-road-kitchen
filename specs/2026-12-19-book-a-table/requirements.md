# Requirements — Book a table

## Context

A guest needs a real availability decision within the mock inventory before confirming. The no-table branch must lead back to date and time selection.

## Scope and decisions

- Include today and the next 13 days. Use one of 11:00, 13:00, 15:00, 17:00, 19:00 or 21:00. Allocate a two-hour sitting. Support parties of one through eight.
- The demonstration blocks Friday and Saturday at 17:00. Other slots use local reservations. Never allocate a table smaller than the party.
- Reject missing names, phone numbers outside 7–15 digits, invalid days and past times. Allow a table without food if the pre-order deadline has passed.

See [mission](../mission.md), [tech stack](../tech-stack.md), [roadmap](../roadmap.md) and [book-a-table](../../docs/wireframes/book-a-table.png), [user-flow](../../docs/wireframes/user-flow.png). See also the [class diagram](../../docs/uml/class-diagram.png) and [sequence diagram](../../docs/uml/sequence-diagram.png).
