import { Pressable, Text, TextInput, View } from 'react-native'
import { Button, colors, Heading, Notice, s } from './ui'
import { Choice, Stepper } from './controls'
import { alternatives, availableTable, dateLabel, days, slots, timeAt } from './tables'
import type { Props } from './session'

export function Book({ m, go }: Props) {
  const now = Date.now()
  const slot = m.slot
  const table = availableTable(slot, m.bookings, now)
  const other = alternatives(slot, m.bookings, now)
  const dates = days(now).slice(m.week * 7, m.week * 7 + 7)
  const field = { ...s.text, backgroundColor: colors.white, minHeight: 54, borderRadius: 12, padding: 13,
    borderWidth: 1, borderColor: colors.line, color: colors.ink }
  return <View style={s.screen}>
    <Heading tag="Tashkent time" title="Book a table" />
    {m.portions > 0 && <Notice>Draft pre-order · {m.portions} {m.portions === 1 ? 'portion' : 'portions'}</Notice>}
    <View style={s.split}>
      <Text style={s.strong}>Date</Text>
      <Pressable accessibilityRole="button" style={{ paddingVertical: 10 }}
        onPress={() => { m.week = 1 - m.week; m.changed() }}>
        <Text style={[s.text, { color: colors.green, fontWeight: '700' }]}>{m.week ? 'Previous dates' : 'Next dates'}</Text>
      </Pressable>
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: '2%', rowGap: 9 }}>
      {dates.map(date => <Choice key={date} label={dateLabel(date)} active={date === slot.date}
        disabled={timeAt(date, '21:00') <= now} onPress={() => m.editSlot({ date })} />)}
    </View>
    <View style={s.split}>
      <Text style={s.strong}>Guests</Text>
      <Stepper subject="guests" value={slot.guests} min={1} max={8} change={n => m.editSlot({ guests: slot.guests + n })} />
    </View>
    <Text style={s.strong}>Time · {dateLabel(slot.date)}</Text>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: '2%', rowGap: 9 }}>
      {slots.map(time => <Choice key={time} label={time} active={time === slot.time}
        disabled={timeAt(slot.date, time) <= now} onPress={() => m.editSlot({ time })} />)}
    </View>
    {table
      ? <Notice>Table {table.number} available · {slot.guests} {slot.guests === 1 ? 'guest' : 'guests'} at {slot.time}</Notice>
      : <Notice error>No table at this time. {other.length ? 'Try ' + other.join(' or ') + ' above.' : 'Choose another day.'}</Notice>}
    <View style={{ gap: 7 }}>
      <Text style={s.text}>Full name</Text>
      <TextInput accessibilityLabel="Full name" style={field} value={m.customer.name} maxLength={70}
        autoCapitalize="words" placeholder="Your name" placeholderTextColor={colors.muted}
        onChangeText={name => m.editContact({ name })} />
    </View>
    <View style={{ gap: 7 }}>
      <Text style={s.text}>Phone number</Text>
      <TextInput accessibilityLabel="Phone number" value={m.customer.phone} keyboardType="phone-pad" maxLength={24}
        style={field} placeholder="+998" placeholderTextColor={colors.muted} onChangeText={phone => m.editContact({ phone })} />
    </View>
    <Text style={s.small}>Demo only. Use sample contact details.</Text>
    {!!m.message && <Notice error>{m.message}</Notice>}
    {!!m.storageError && <Notice error>{m.storageError}</Notice>}
    <Button label="Continue to pre-order" disabled={!table || !m.ready || m.busy} onPress={() => m.next(go)} />
  </View>
}
