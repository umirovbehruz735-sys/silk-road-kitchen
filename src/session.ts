export type Page = 'index' | 'menu' | 'dish' | 'book' | 'order' | 'confirmed' | 'bookings'
export type Navigate = (page: Page) => void
export type Props = { m: Session; go: Navigate }

// The current draft is shared between screens. Notify React after each action.
export class Session {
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
