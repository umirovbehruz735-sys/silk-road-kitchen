import { Text, View } from 'react-native'
import { Button, colors, Icon, s } from './ui'
import { Receipt } from './Receipt'
import type { Props } from './session'

export function Confirmed({ m, go }: Props) {
  const b = m.bookings.find(item => item.reference === m.lastReference)
  return <View style={[s.screen, { flexGrow: 1, justifyContent: 'center', gap: 20 }]}>
    <View style={{ alignItems: 'center', gap: 12 }}>
      <View style={{ backgroundColor: colors.light, borderRadius: 40, padding: 15 }}>
        <Icon name={b?.status === 'confirmed' ? 'checkmark' : 'calendar-outline'} size={37} />
      </View>
      <Text style={[s.title, { textAlign: 'center', fontSize: 30 }]}>
        {b?.status === 'confirmed' ? 'Booking confirmed' : 'Booking details'}
      </Text>
      <Text style={s.label}>Silk Road Kitchen</Text>
    </View>
    {b && <Receipt booking={b} />}
    <Button label="My Bookings" icon="calendar-outline" onPress={() => go('bookings')} />
    <Text style={[s.small, { textAlign: 'center' }]}>Demo reservation · Saved on this device only</Text>
  </View>
}
