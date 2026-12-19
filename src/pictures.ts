import type { ImageSourcePropType } from 'react-native'

// Metro needs literal filenames to bundle photographs for offline use.
export const pictures: Record<string, ImageSourcePropType> = {
  plov: require('../assets/plov.jpg'),
  shashlik: require('../assets/shashlik.jpg'),
  manti: require('../assets/manti.jpg'),
  achichuk: require('../assets/achichuk.jpg'),
  spring: require('../assets/spring.jpg'),
  tea: require('../assets/tea.jpg'),
}
