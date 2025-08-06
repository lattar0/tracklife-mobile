import { Link } from 'expo-router'
import { Text, View } from 'react-native'

export default function Home() {
  return (
    <View>
      <Text style={{ color: "#f1f1f1" }}>Bosta liquida.</Text>
      <Link href='/spotify'>Xixi coco</Link>
    </View>
  )
}
