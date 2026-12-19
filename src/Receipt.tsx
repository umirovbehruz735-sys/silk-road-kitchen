import { Text, View } from 'react-native'
import { colors, s } from './ui'
import { money } from './catalog'
import { dateLabel } from './tables'
import type { Booking } from './service'

export function Receipt({ booking: b }: { booking: Booking }) {
  const ordered = b.preorder
  return <View style={s.card}>
    <View style={s.split}>
      <Text style={s.section}>{b.reference}</Text>
      <Text style={{ fontSize: 15, fontWeight: '700', color: b.status === 'cancelled' ? colors.red : colors.green }}>
        {b.status === 'cancelled' ? 'Cancelled' : b.status === 'confirmed' ? 'Confirmed' : 'Requested'}
      </Text>
    </View>
    <View style={s.line} />
    <View style={s.split}>
      <Text style={s.strong}>{dateLabel(b.date)} {b.date.slice(0, 4)}</Text>
      <Text style={s.strong}>{b.time}</Text>
    </View>
    <View style={s.split}>
      <Text style={s.text}>Table {b.table.number}</Text>
      <Text style={s.text}>{b.guests} {b.guests === 1 ? 'guest' : 'guests'}</Text>
    </View>
    <View style={s.line} />
    {ordered ? <View style={{ gap: 11 }}>
      {ordered.items.map(item => <View key={item.menuItem.id} style={s.split}>
        <Text style={[s.text, { flex: 1 }]}>{item.quantity} × {item.menuItem.name}</Text>
        <Text style={s.text}>{money(item.subtotal)}</Text>
      </View>)}
      <View style={s.line} />
      <View style={s.split}><Text style={s.strong}>Total</Text><Text style={s.strong}>{money(ordered.total)}</Text></View>
      {b.status === 'confirmed' && <Text style={s.small}>Kitchen start · {ordered.startTime}</Text>}
    </View> : <Text style={s.text}>Table only · No pre-order</Text>}
  </View>
}
