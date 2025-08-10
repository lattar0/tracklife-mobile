import { ScrollView, StyleSheet, Text } from "react-native";
import { ButtonGoTo } from "../../components/ButtonGoTo";
import { ThemedText } from "../../components/ThemedText";

import Ionicons from "@expo/vector-icons/Ionicons";

export default function Social() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ButtonGoTo route="/spotify">
        <ThemedText type="bold">SPOTIFY</ThemedText>
        <Ionicons name="arrow-forward" size={24} color="white" />
      </ButtonGoTo>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    gap: 8,
    marginHorizontal: 32,
    marginVertical: 32,
    alignItems: "center",
    paddingBottom: 36,
  },
});
