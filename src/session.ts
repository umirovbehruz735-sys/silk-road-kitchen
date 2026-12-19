import { makeBooking, kitchenTicket, type Booking } from './service.ts'
import { availableTable, contactIssue, days, timeAt, type Customer, type Slot } from './tables.ts'
import { menu } from './catalog.ts'

export type Page = 'index' | 'menu' | 'dish' | 'book' | 'order' | 'confirmed' | 'bookings'
export type Navigate = (page: Page) => void
export type Props = { m: Session; go: Navigate }

type StoragePort = {
  getItem(key: string): Promise<string | null>
  setItem(key: string, value: string): Promise<void>
}
const storeKey = 'silk-road-kitchen:v1'
function isRecord(b: Booking) {
  return b && typeof b.reference === 'string' && typeof b.date === 'string' &&
    typeof b.time === 'string' && Number.isInteger(b.guests) && Number.isInteger(b.table?.number) &&
    ['requested', 'confirmed', 'cancelled'].includes(b.status) &&
    (!b.preorder || (Array.isArray(b.preorder.items) && b.preorder.items.length > 0 &&
      b.preorder.items.every(item => typeof item?.menuItem?.name === 'string' && item.quantity > 0) &&
      Number.isFinite(b.preorder.total) && typeof b.preorder.startTime === 'string'))
}

// The current draft is shared between screens. Notify React after each action.
export class Session {
  slot: Slot = { date: days()[1], time: '19:00', guests: 2 }
  customer: Customer = { name: '', phone: '' }
  bookings: Booking[] = []
  ready = false
  busy = false
  lastReference = ''
  storageError = ''
  private storage: StoragePort
  constructor(storage: StoragePort) { this.storage = storage }

  async load() {
    try {
      const data = await this.storage.getItem(storeKey)
      if (data) {
        const restored = JSON.parse(data)
        if (!Array.isArray(restored.bookings) || !restored.bookings.every(isRecord)) throw new Error('Invalid data')
        this.bookings = restored.bookings
      }
      this.ready = true
      this.storageError = ''
    } catch {
      this.ready = false
      this.storageError = 'Cannot open your saved bookings. Check local storage and try again.'
    }
    this.changed()
  }
  private async save(records: Booking[]) {
    const tickets = records.map(kitchenTicket).filter(Boolean)
    // One write keeps the reservation list and kitchen tickets together.
    try {
      await this.storage.setItem(storeKey, JSON.stringify({ bookings: records, tickets }))
    } catch {
      throw new Error('Could not save the change. Check local storage and try again.')
    }
    this.bookings = records
  }
  async confirm(go: Navigate, tableOnly = false, now = Date.now()) {
    if (this.busy || !this.ready) return
    this.busy = true
    this.message = ''
    this.changed()
    try {
      const b = makeBooking(this.customer, this.slot, tableOnly ? {} : this.quantities, this.bookings, now)
      await this.save([...this.bookings, b])
      this.lastReference = b.reference
      this.quantities = {}
      this.customer = { name: '', phone: '' }
      this.slot = { date: days(now)[1], time: '19:00', guests: 2 }
      this.week = 0
      go('confirmed')
    } catch (e) {
      this.message = e instanceof Error ? e.message : 'Please check your booking.'
    } finally {
      this.busy = false
      this.changed()
    }
  }

  pendingCancel = ''
  cancelError = ''
  askCancel(reference: string) {
    this.pendingCancel = reference
    this.cancelError = ''
    this.changed()
  }
  async cancel(reference: string, now = Date.now()) {
    if (this.busy || !this.ready) return
    const b = this.bookings.find(item => item.reference === reference)
    if (!b || b.status !== 'confirmed' || timeAt(b.date, b.time) <= now) {
      this.askCancel('')
      return
    }
    this.busy = true
    this.cancelError = ''
    this.changed()
    try {
      const cancelled: Booking = { ...b, status: 'cancelled' }
      await this.save(this.bookings.map(item => item === b ? cancelled : item))
      this.pendingCancel = ''
    } catch (e) {
      this.cancelError = e instanceof Error ? e.message : 'Could not cancel the booking.'
    } finally {
      this.busy = false
      this.changed()
    }
  }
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
    this.message = ''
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
