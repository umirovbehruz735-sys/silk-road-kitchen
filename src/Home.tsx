import { Image, Text, View } from 'react-native'
import { Button, colors, Icon, s, serif } from './ui'
import type { Props } from './session'

function Ornament() {
  const border = { borderWidth: 1.8, width: 20, height: 20, borderColor: colors.gold, borderRadius: 3 }
  return <View style={[s.row, { justifyContent: 'center', gap: 15 }]}>
    <View style={{ width: 47, height: 1, backgroundColor: '#CCA986' }} />
    <View style={{ justifyContent: 'center', alignItems: 'center', width: 28, height: 28 }}>
      <View style={border} />
      <View style={[border, { position: 'absolute', transform: [{ rotate: '45deg' }] }]} />
      <View style={{ position: 'absolute', width: 8, height: 8, borderRadius: 5, backgroundColor: colors.gold }} />
    </View>
    <View style={{ width: 47, height: 1, backgroundColor: '#CCA986' }} />
  </View>
}

export function Home({ go }: Props) {
  return <View style={[s.screen, { flexGrow: 1, justifyContent: 'center', gap: 21 }]}>
    <View style={{ alignItems: 'center', gap: 9 }}>
      <Ornament />
      <Text adjustsFontSizeToFit numberOfLines={1} accessibilityRole="header"
        style={{ color: colors.ink, fontFamily: serif, fontSize: 36, fontWeight: '700', textAlign: 'center' }}>Silk Road Kitchen</Text>
      <Text style={[s.label, { textAlign: 'center' }]}>Tashkent · Uzbek cuisine</Text>
    </View>
    <Image accessibilityLabel="Tashkent plov with beef, carrots and roasted garlic"
      source={require('../assets/plov.jpg')}
      style={{ width: '100%', aspectRatio: 1.24, borderTopLeftRadius: 170, borderTopRightRadius: 170,
        borderBottomLeftRadius: 18, borderBottomRightRadius: 18 }} />
    <View style={[s.row, { justifyContent: 'center' }]}>
      <Icon name="time-outline" color={colors.gold} size={21} />
      <Text style={[s.text, { color: colors.ink }]}>Open daily</Text>
      <Text style={s.strong}>11:00–23:00</Text>
    </View>
    <View style={{ gap: 12 }}>
      <Button icon="calendar-outline" label="Book a table" onPress={() => go('book')} />
      <Button icon="restaurant-outline" label="View menu" onPress={() => go('menu')} outline />
    </View>
  </View>
}
