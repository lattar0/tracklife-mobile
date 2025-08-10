import { StyleSheet, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import FontAwesome from "@expo/vector-icons/FontAwesome";

import { HeaderLabel } from "./HeaderLabel";
import { ThemedText } from "./ThemedText";

export function Header() {
  return (
    <View style={styles.container}>
      <HeaderLabel>
        <Ionicons name="flash" size={24} color="#4b9bf2" />
        <ThemedText type="bold">60%</ThemedText>
      </HeaderLabel>

      <HeaderLabel>
        <FontAwesome name="dollar" size={24} color="#4da26b" />
        <ThemedText type="bold">550</ThemedText>
      </HeaderLabel>

      <HeaderLabel>
        <Ionicons name="calendar-number" size={24} color="white" />
        <ThemedText type="bold">60%</ThemedText>
      </HeaderLabel>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 2,
  },
});
