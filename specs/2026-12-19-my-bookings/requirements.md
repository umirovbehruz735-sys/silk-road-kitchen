# Requirements — My Bookings and cancellation

## Context

Guests need a durable record and an easy way to release a table they cannot use. The owner can then offer it again.

## Scope and decisions

- A new device shows a helpful empty state. Sort upcoming bookings chronologically. Preserve past and cancelled entries.
- Cancel only a future, confirmed booking. Keeping a reservation must have no side effect. Cancelled bookings cannot occupy a seat or queue a kitchen ticket.
- Show any storage failure and keep the last known state. Do not show an unsaved confirmation.

See [mission](../mission.md), [tech stack](../tech-stack.md), [roadmap](../roadmap.md) and [my-bookings](../../docs/wireframes/my-bookings.png), [booking-confirmed](../../docs/wireframes/booking-confirmed.png). See also the [class diagram](../../docs/uml/class-diagram.png) and [sequence diagram](../../docs/uml/sequence-diagram.png).
