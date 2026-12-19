import { menu } from './catalog.ts'

export type Page = 'index' | 'menu' | 'dish' | 'book' | 'order' | 'confirmed' | 'bookings'
export type Navigate = (page: Page) => void
export type Props = { m: Session; go: Navigate }

// The current draft is shared between screens. Notify React after each action.
export class Session {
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
