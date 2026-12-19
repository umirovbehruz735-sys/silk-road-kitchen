# Requirements — Pre-order and confirmation

## Context

Malika wants itemized orders at least two hours ahead. Guests must see the total before confirming. A reference is issued only after storage succeeds.

## Scope and decisions

- Each ordered dish has one positive quantity. Remove the row at zero. An empty draft creates a table-only booking without a pre-order.
- Use the maximum preparation time because dishes can be cooked in parallel. Exactly 120 minutes is allowed, 119 is too late. Late changes require a later visit or an explicit table-only choice.
- Store the customer and reservation, plus an itemized mock kitchen ticket for a non-empty order. Prevent duplicate confirmation taps. No charge or network request is made.

See [mission](../mission.md), [tech stack](../tech-stack.md), [roadmap](../roadmap.md) and [pre-order](../../docs/wireframes/pre-order.png), [booking-confirmed](../../docs/wireframes/booking-confirmed.png), [user-flow](../../docs/wireframes/user-flow.png). See also the [class diagram](../../docs/uml/class-diagram.png) and [sequence diagram](../../docs/uml/sequence-diagram.png).
