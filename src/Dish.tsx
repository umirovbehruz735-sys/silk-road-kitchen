import { Image, Text, View } from 'react-native'
import { Button, colors, Heading, Icon, Notice, s } from './ui'
import { money } from './catalog'
import { pictures } from './pictures'
import type { Props } from './session'

export function Dish({ m, go }: Props) {
  const d = m.selected
  return <View style={s.screen}>
    <Heading tag={d.category} title={d.name} />
    <Image accessibilityLabel={d.name} source={pictures[d.id]} style={{ width: '100%', aspectRatio: 1.32, borderRadius: 22 }} />
    <View style={s.split}>
      <Text style={s.strong}>{money(d.priceUZS)}</Text>
      <View style={s.row}><Icon name="time-outline" size={20} color={colors.gold} /><Text style={s.text}>{d.prepMinutes} min</Text></View>
    </View>
    <Text style={s.text}>{d.description}</Text>
    <Notice>Pre-order at least 2 hours before your visit.</Notice>
    <Button label="Add to pre-order" icon="add" onPress={() => { m.adjust(d.id, 1); go('book') }} />
    <Button label="Back to menu" outline onPress={() => go('menu')} />
  </View>
}
