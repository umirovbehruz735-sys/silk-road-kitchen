import { menu, type MenuItem } from './catalog.ts'
import {
  availableTable, contactIssue, minute, offset, timeAt,
  type Customer, type Reservation, type Slot,
} from './tables.ts'

export type OrderItem = { menuItem: MenuItem; quantity: number; subtotal: number }
export type PreOrder = { items: OrderItem[]; total: number; startTime: string }
export type Booking = Reservation & { customer: Customer; reference: string; preorder?: PreOrder }

export function canPreorder(slot: Slot, now = Date.now()) {
  return timeAt(slot.date, slot.time) - now >= 120 * minute
}
export function makePreorder(slot: Slot, quantities: Record<string, number>): PreOrder | undefined {
  const items: OrderItem[] = []
  for (const [id, quantity] of Object.entries(quantities)) {
    if (quantity === 0) continue
    const dish = menu.find(d => d.id === id)
    if (!dish || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      throw new Error('Choose a menu item and a quantity from 1 to 99.')
    }
    items.push({ menuItem: dish, quantity, subtotal: dish.priceUZS * quantity })
  }
  if (!items.length) return undefined
  const total = items.reduce((sum, item) => sum + item.subtotal, 0)
  const longest = Math.max(...items.map(item => item.menuItem.prepMinutes))
  const start = timeAt(slot.date, slot.time) - longest * minute
  const startTime = new Date(start + offset).toISOString().slice(11, 16)
  return { items, total, startTime }
}

export function makeBooking(customer: Customer, slot: Slot, quantities: Record<string, number>,
  records: Booking[], now = Date.now()): Booking {
  const problem = contactIssue(customer)
  if (problem) throw new Error(problem)
  // Check again after the guest has spent time on the order screen.
  const table = availableTable(slot, records, now)
  if (!table) throw new Error('That table is no longer available. Edit the visit time.')
  const preorder = makePreorder(slot, quantities)
  if (preorder && !canPreorder(slot, now)) {
    throw new Error('Choose a visit at least 2 hours away or reserve just the table.')
  }
  const reference = 'SRK-' + String(records.length + 1).padStart(4, '0')
  const booking: Booking = {
    ...slot, table, reference, status: 'requested',
    customer: { name: customer.name.trim(), phone: customer.phone.trim() },
    ...(preorder ? { preorder } : {}),
  }
  booking.status = 'confirmed'
  return booking
}

// The local kitchen receives quantities and times without customer contact details.
export function kitchenTicket(b: Booking) {
  if (!b.preorder || b.status !== 'confirmed') return undefined
  return {
    reference: b.reference, table: b.table.number, date: b.date, arrival: b.time,
    start: b.preorder.startTime,
    dishes: b.preorder.items.map(item => ({ name: item.menuItem.name, quantity: item.quantity })),
  }
}
