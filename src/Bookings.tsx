import { Text, View } from 'react-native'
import { Button, Heading, Notice, s } from './ui'
import { Receipt } from './Receipt'
import { timeAt } from './tables'
import type { Booking } from './service'
import type { Props } from './session'

export function Bookings({ m, go }: Props) {
  const now = Date.now()
  const when = (b: Booking) => timeAt(b.date, b.time)
  const active = m.bookings.filter(b => b.status === 'confirmed' && when(b) > now)
    .sort((a, b) => when(a) - when(b))
  const history = m.bookings.filter(b => !active.includes(b)).sort((a, b) => when(b) - when(a))
  return <View style={s.screen}>
    <Heading tag="Silk Road Kitchen" title="My Bookings" />
    {!m.ready && !m.storageError && <Text style={s.text}>Loading bookings…</Text>}
    {!!m.storageError && <View style={{ gap: 12 }}>
      <Notice error>{m.storageError}</Notice>
      <Button label="Try again" onPress={() => { void m.load() }} />
    </View>}
    {m.ready && !active.length && <Notice>No upcoming bookings. Choose a date and time to reserve a table.</Notice>}
    {active.length > 0 && <Text style={s.section}>Upcoming visits</Text>}
    {active.map(b => <View key={b.reference} style={{ gap: 12 }}>
      <Receipt booking={b} />
      {m.pendingCancel === b.reference
        ? <View style={{ gap: 10 }}>
          <Notice error>Cancel {b.reference}? This releases the table and removes its kitchen ticket.</Notice>
          {!!m.cancelError && <Notice error>{m.cancelError}</Notice>}
          <Button label="Keep booking" disabled={m.busy} onPress={() => m.askCancel('')} />
          <Button label="Yes, cancel" danger outline disabled={m.busy} onPress={() => { void m.cancel(b.reference) }} />
        </View>
        : <Button label="Cancel booking" danger outline disabled={m.busy} onPress={() => m.askCancel(b.reference)} />}
    </View>)}
    <Button label="Book a table" icon="calendar-outline" disabled={!m.ready || m.busy} onPress={() => {
      m.askCancel('')
      go('book')
    }} />
    {history.length > 0 && <Text style={s.section}>Past and cancelled</Text>}
    {history.map(b => <Receipt key={b.reference} booking={b} />)}
    <Text style={s.small}>Bookings are stored only on this device.</Text>
  </View>
}
