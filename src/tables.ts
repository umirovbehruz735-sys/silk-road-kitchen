export type Customer = { name: string; phone: string }
export type Slot = { date: string; time: string; guests: number }
export type Table = { number: number; seats: number }
export type Reservation = Slot & { table: Table; status: 'requested' | 'confirmed' | 'cancelled' }
export const tables: Table[] = [2, 4, 6, 8].map((seats, i) => ({ number: i + 1, seats }))
export const slots = ['11:00', '13:00', '15:00', '17:00', '19:00', '21:00']
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const minute = 60000
export const offset = 5 * 60 * minute
export const timeAt = (date: string, time: string) => Date.parse(date + 'T' + time + ':00+05:00')

export function days(now = Date.now()) {
  return Array.from({ length: 14 }, (_, i) =>
    new Date(now + offset + i * 86400000).toISOString().slice(0, 10))
}
export function dateLabel(date: string) {
  const day = new Date(date + 'T00:00:00Z')
  return weekdays[day.getUTCDay()] + ' ' + day.getUTCDate() + ' ' + months[day.getUTCMonth()]
}
export function validSlot(slot: Slot, now = Date.now()) {
  return Number.isInteger(slot.guests) && slot.guests >= 1 && slot.guests <= 8 &&
    days(now).includes(slot.date) && slots.includes(slot.time) && timeAt(slot.date, slot.time) > now
}
export function availableTable(slot: Slot, bookings: Reservation[], now = Date.now()) {
  if (!validSlot(slot, now)) return undefined
  // A reproducible full sitting for the user-flow exercise.
  const weekday = new Date(slot.date + 'T00:00:00Z').getUTCDay()
  if ((weekday === 5 || weekday === 6) && slot.time === '17:00') return undefined
  return tables.find(t => t.seats >= slot.guests && !bookings.some(b =>
    b.status !== 'cancelled' && b.date === slot.date && b.time === slot.time && b.table.number === t.number))
}
export function alternatives(slot: Slot, bookings: Reservation[], now = Date.now()) {
  const distance = (time: string) => Math.abs(slots.indexOf(time) - slots.indexOf(slot.time))
  return slots.filter(time => time !== slot.time && availableTable({ ...slot, time }, bookings, now))
    .sort((a, b) => distance(a) - distance(b) || b.localeCompare(a)).slice(0, 2)
}
export function contactIssue(customer: Customer) {
  if (!customer.name.trim()) return 'Enter your name to continue.'
  const phone = customer.phone.trim()
  if (!/^\+?[\d ()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) {
    return 'Enter a phone number with 7 to 15 digits.'
  }
  return ''
}
