import { availableTable, contactIssue, days, type Customer, type Reservation, type Slot } from './tables.ts'
import { menu } from './catalog.ts'

export type Page = 'index' | 'menu' | 'dish' | 'book' | 'order' | 'confirmed' | 'bookings'
export type Navigate = (page: Page) => void
export type Props = { m: Session; go: Navigate }

// The current draft is shared between screens. Notify React after each action.
export class Session {
  slot: Slot = { date: days()[1], time: '19:00', guests: 2 }
  customer: Customer = { name: '', phone: '' }
  bookings: Reservation[] = []
  message = ''
  week = 0
  editSlot(value: Partial<Slot>) {
    this.slot = { ...this.slot, ...value }
    this.message = ''
    this.changed()
  }
  editContact(value: Partial<Customer>) {
    this.customer = { ...this.customer, ...value }
    this.message = ''
    this.changed()
  }
  next(go: Navigate) {
    const hasTable = availableTable(this.slot, this.bookings)
    this.message = hasTable ? contactIssue(this.customer) : 'Choose an available table first.'
    this.changed()
    if (!this.message) go('order')
  }
  selected = menu[0]
  quantities: Record<string, number> = {}

  get portions() {
    return Object.values(this.quantities).reduce((sum, value) => sum + value, 0)
  }
  adjust(id: string, step: number) {
    const value = Math.min(99, (this.quantities[id] || 0) + step)
    if (value > 0) this.quantities[id] = value
    else delete this.quantities[id]
    this.changed()
  }

  private listeners = new Set<() => void>()
  private revision = 0
  snapshot = () => this.revision
  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }
  changed() {
    this.revision++
    this.listeners.forEach(fn => fn())
  }
}
