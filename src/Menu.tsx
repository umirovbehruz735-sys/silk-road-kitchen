import { Image, Pressable, Text, View } from 'react-native'
import { Button, colors, Heading, Icon, Notice, s } from './ui'
import { menu, money } from './catalog'
import { pictures } from './pictures'
import type { Props } from './session'

export function Menu({ m, go }: Props) {
  return <View style={s.screen}>
    <Heading tag="Silk Road Kitchen" title="Menu" />
    {m.portions > 0 && <Notice>{m.portions} {m.portions === 1 ? 'portion' : 'portions'} in your pre-order</Notice>}
    {['Mains', 'Salads', 'Drinks'].map(category =>
      <View key={category} style={{ gap: 5 }}>
        <Text style={s.section}>{category}</Text>
        {menu.filter(d => d.category === category).map(d =>
          <Pressable key={d.id} accessibilityLabel={d.name} accessibilityRole="button"
            style={[s.row, { gap: 14, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.line }]}
            onPress={() => { m.selected = d; m.changed(); go('dish') }}>
            <Image source={pictures[d.id]} accessibilityLabel={d.name} style={{ width: 88, height: 88, borderRadius: 16 }} />
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={s.strong}>{d.name}</Text>
              <Text style={s.small}>{d.prepMinutes} min</Text>
              <Text style={[s.text, { color: colors.green, fontWeight: '700' }]}>{money(d.priceUZS)}</Text>
            </View>
            <Icon name="chevron-forward" color={colors.gold} />
          </Pressable>)}
      </View>)}
    <Button label="Book a table" icon="calendar-outline" onPress={() => go('book')} />
  </View>
}
