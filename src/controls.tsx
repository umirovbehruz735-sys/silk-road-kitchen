import { Pressable, Text, View } from 'react-native'
import { colors, Icon, s } from './ui'

type StepperProps = { subject: string; value: number; min: number; max: number; change: (step: number) => void }
export function Stepper({ subject, value, min, max, change }: StepperProps) {
  const key = (step: number) => {
    const blocked = step < 0 ? value <= min : value >= max
    return <Pressable accessibilityRole="button" accessibilityLabel={(step < 0 ? 'Fewer ' : 'More ') + subject}
      disabled={blocked} onPress={() => change(step)}
      style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: colors.light,
        justifyContent: 'center', alignItems: 'center', opacity: blocked ? 0.45 : 1 }}>
      <Icon name={step < 0 ? 'remove' : 'add'} />
    </Pressable>
  }
  return <View style={[s.row, { gap: 3 }]}>
    {key(-1)}
    <Text style={[s.strong, { minWidth: 31, textAlign: 'center' }]}>{value}</Text>
    {key(1)}
  </View>
}

type ChoiceProps = { label: string; active: boolean; disabled?: boolean; onPress: () => void }
export function Choice({ label, active, disabled, onPress }: ChoiceProps) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected: active }}
    accessibilityLabel={label} onPress={onPress} disabled={disabled}
    style={{ width: '31.5%', minHeight: 48, paddingVertical: 8, paddingHorizontal: 2, borderRadius: 12,
      backgroundColor: active ? colors.green : colors.white, alignItems: 'center', justifyContent: 'center',
      borderWidth: 1, borderColor: active ? colors.green : colors.line, opacity: disabled ? 0.4 : 1 }}>
    <Text style={{ fontSize: 15, textAlign: 'center', fontWeight: '600',
      color: active ? colors.white : colors.ink }}>{label}</Text>
  </Pressable>
}
