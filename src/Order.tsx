import { Image, Text, View } from 'react-native'
import { Button, colors, Heading, Notice, s } from './ui'
import { menu, money } from './catalog'
import { Stepper } from './controls'
import { canPreorder, makePreorder } from './service'
import { availableTable, contactIssue, dateLabel } from './tables'
import { pictures } from './pictures'
import type { Props } from './session'

export function Order({ m, go }: Props) {
  const slot = m.slot
  const hasSlot = availableTable(slot, m.bookings) && !contactIssue(m.customer)
  const onTime = canPreorder(slot)
  const order = makePreorder(slot, m.quantities)
  const edit = () => { m.message = ''; m.changed(); go('book') }
  if (!hasSlot && !m.busy) return <View style={s.screen}>
    <Heading tag="Reservation" title="Choose a table" />
    <Notice error>Check your contact details and choose a free time before confirming.</Notice>
    <Button label="Book a table" onPress={edit} />
  </View>

  return <View style={s.screen}>
    <Heading tag="Your visit" title="Pre-order" />
    <Text style={s.strong}>{dateLabel(slot.date)} · {slot.time} · {slot.guests} {slot.guests === 1 ? 'guest' : 'guests'}</Text>
    {onTime ? <Text style={s.text}>Add dishes below, or leave all quantities at zero to reserve just the table.</Text>
      : <Notice error>Pre-orders need at least 2 hours. Choose a later time or book without dishes.</Notice>}
    {onTime && menu.map(d =>
      <View key={d.id} style={{ gap: 9 }}>
        <View style={s.row}>
          <Image source={pictures[d.id]} accessibilityLabel={d.name} style={{ width: 54, height: 54, borderRadius: 13 }} />
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[s.strong, { fontSize: 16, lineHeight: 21 }]}>{d.name}</Text>
            <Text style={s.small}>{money(d.priceUZS)}</Text>
          </View>
          <Stepper subject={d.name} value={m.quantities[d.id] || 0} min={0} max={99} change={step => {
            if (!m.busy) m.adjust(d.id, step)
          }} />
        </View>
        <View style={s.line} />
      </View>)}
    {onTime && order && <View style={{ gap: 8 }}>
      {order.items.map(item => <View key={item.menuItem.id} style={s.split}>
        <Text style={[s.text, { flex: 1 }]}>{item.quantity} × {item.menuItem.name}</Text>
        <Text style={s.text}>{money(item.subtotal)}</Text>
      </View>)}
      <Text style={[s.text, { color: colors.green }]}>Kitchen starts at {order.startTime}</Text>
    </View>}
    <View style={s.split}>
      <Text style={s.strong}>Total</Text>
      <Text style={s.strong}>{money(onTime && order ? order.total : 0)}</Text>
    </View>
    {!!m.message && <Notice error>{m.message}</Notice>}
    {!!m.storageError && <Notice error>{m.storageError}</Notice>}
    <Button label={m.busy ? 'Saving…' : onTime && order ? 'Confirm booking' : 'Book table only'}
      icon="checkmark" disabled={m.busy || !m.ready} onPress={() => { void m.confirm(go, !onTime) }} />
    <Button label="Edit table" disabled={m.busy} outline onPress={edit} />
  </View>
}
