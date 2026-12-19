import { useSyncExternalStore, type ComponentType } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import { useRouter } from 'expo-router'
import { usePathname } from 'expo-router'
import { Session, type Page, type Props } from './session'
import { colors } from './ui'

export const session = new Session()
export function useGo() {
  const router = useRouter()
  return (page: Page) => router.navigate(page === 'index' ? '/' : `/${page}`)
}

export function screen(Panel: ComponentType<Props>) {
  return function Screen() {
    const go = useGo()
    useSyncExternalStore(session.subscribe, session.snapshot)
    const path = usePathname()
    return <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.paper }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView key={path} contentContainerStyle={{ flexGrow: 1 }}
        automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled">
        <Panel m={session} go={go} />
      </ScrollView>
    </KeyboardAvoidingView>
  }
}
