import { Tabs } from 'expo-router'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { colors, Nav } from '../src/ui'
import { useGo } from '../src/mobile'
import type { Page } from '../src/session'

export default function Layout() {
  const go = useGo()
  return <SafeAreaProvider>
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.paper }}>
      <StatusBar style="dark" />
      <Tabs screenOptions={{ headerShown: false }} backBehavior="history"
        tabBar={({ state }) => <Nav page={state.routes[state.index].name as Page} go={go} />}>
        <Tabs.Screen name="index" options={{ title: 'Silk Road Kitchen' }} />
        <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
        <Tabs.Screen name="bookings" options={{ title: 'My Bookings' }} />
      </Tabs>
    </SafeAreaView>
  </SafeAreaProvider>
}
