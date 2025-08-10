import { Link } from "expo-router";
import { Text, View } from "react-native";
import { ButtonGoTo } from "../../components/ButtonGoTo";
import Ionicons from "@expo/vector-icons/Ionicons";

import { ThemedText } from "../../components/ThemedText";

export default function Home() {
  return (
    <View>
      <Text style={{ color: "#f1f1f1" }}>Bosta liquida.</Text>
      <Link href="/spotify">Xixi coco</Link>
      <ButtonGoTo route="/create_star">
        <ThemedText type="bold">CRIAR PERSONAGEM</ThemedText>
        <Ionicons name="arrow-forward" size={24} color="white" />
      </ButtonGoTo>
    </View>
  );
}
