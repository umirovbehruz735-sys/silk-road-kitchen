import { Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import type { ComponentProps, ReactNode } from 'react'
import type { Page, Navigate } from './session'

export const colors = {
  paper: '#FCF8F0', ink: '#153C35', green: '#07594D', muted: '#53645F',
  gold: '#AC4821', light: '#E5F0E9', line: '#DCDDD2', white: '#FFFFFF', red: '#983E26',
}
export const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' })
type IconName = ComponentProps<typeof Ionicons>['name']
export function Icon({ name, size = 23, color = colors.green }: {
  name: IconName; size?: number; color?: string
}) {
  return <Ionicons name={name} size={size} color={color} />
}

export const s = StyleSheet.create({
  screen: { width: '100%', maxWidth: 540, alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 24, gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  split: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  label: { color: colors.gold, fontWeight: '700', fontSize: 12, letterSpacing: 2.2, textTransform: 'uppercase' },
  title: { fontFamily: serif, fontSize: 34, fontWeight: '700', color: colors.ink, lineHeight: 42 },
  section: { fontFamily: serif, fontWeight: '700', fontSize: 23, color: colors.ink },
  strong: { fontSize: 18, lineHeight: 24, fontWeight: '700', color: colors.ink },
  text: { fontSize: 16, lineHeight: 23, color: colors.muted },
  small: { fontSize: 14, lineHeight: 20, color: colors.muted },
  line: { height: 1, backgroundColor: colors.line },
  card: { padding: 16, borderRadius: 18, borderColor: colors.line, borderWidth: 1, gap: 12, backgroundColor: colors.white },
  button: { minHeight: 58, paddingHorizontal: 15, paddingVertical: 13, borderRadius: 15, borderWidth: 1.5,
    flexDirection: 'row', gap: 10, justifyContent: 'center', alignItems: 'center' },
  buttonText: { textAlign: 'center', fontSize: 18, fontWeight: '700', flexShrink: 1 },
  tabs: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.paper,
    width: '100%', maxWidth: 540, alignSelf: 'center' },
  tab: { flex: 1, minHeight: 74, alignItems: 'center', justifyContent: 'center', paddingVertical: 10, gap: 5 },
})

type ButtonProps = { label: string; onPress: () => void; icon?: IconName; outline?: boolean; danger?: boolean; disabled?: boolean }
export function Button({ label, onPress, icon, outline, disabled, danger }: ButtonProps) {
  const paint = danger ? colors.red : colors.green
  const color = outline ? paint : colors.white
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress}
    style={({ pressed }) => [s.button, { borderColor: paint, backgroundColor: outline ? colors.paper : paint,
      opacity: disabled ? 0.45 : pressed ? 0.78 : 1 }]}>
    {icon && <Icon name={icon} color={color} size={22} />}
    <Text style={[s.buttonText, { color }]}>{label}</Text>
  </Pressable>
}

export function Heading({ tag, title }: { tag: string; title: string }) {
  return <View style={{ gap: 5 }}>
    <Text style={s.label}>{tag}</Text>
    <Text accessibilityRole="header" style={s.title}>{title}</Text>
  </View>
}

export function Notice({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return <View style={{ backgroundColor: error ? '#FCE9DE' : colors.light, borderRadius: 14, padding: 14 }}>
    <Text accessibilityLiveRegion="polite" style={[s.text, { color: error ? colors.red : colors.green, fontWeight: '600' }]}>{children}</Text>
  </View>
}

const tabs: { page: Page; icon: IconName; label: string }[] = [
  { page: 'index', icon: 'home-outline', label: 'Home' },
  { page: 'menu', icon: 'restaurant-outline', label: 'Menu' },
  { page: 'bookings', icon: 'calendar-outline', label: 'My Bookings' },
]
export function Nav({ page, go }: { page: Page; go: Navigate }) {
  const active = page === 'dish' ? 'menu' : page === 'bookings' || page === 'menu' ? page : 'index'
  return <View style={s.tabs}>
    {tabs.map(tab => {
      const selected = tab.page === active
      const tint = selected ? colors.green : colors.muted
      return <Pressable key={tab.page} accessibilityRole="tab" accessibilityState={{ selected }}
        accessibilityLabel={tab.label} onPress={() => go(tab.page)} style={s.tab}>
        <View style={{ borderRadius: 15, paddingVertical: 3, paddingHorizontal: 15,
          backgroundColor: selected ? '#D9EBE1' : 'transparent' }}>
          <Icon name={tab.icon} color={tint} size={22} />
        </View>
        <Text style={{ color: tint, fontWeight: selected ? '700' : '500', fontSize: 14 }}>{tab.label}</Text>
      </Pressable>
    })}
  </View>
}
