import { Link } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { ThemedText } from "./ThemedText";

export function Footer() {
  return (
    <View style={styles.footer}>
      <Link href="/" asChild>
        <Pressable style={styles.button}>
          <Ionicons name="home-sharp" size={24} color="white" />
          <ThemedText>Home</ThemedText>
        </Pressable>
      </Link>

      <Link href="/social" asChild>
        <Pressable style={styles.button}>
          <Ionicons name="people" size={24} color="white" />
          <ThemedText>Social</ThemedText>
        </Pressable>
      </Link>

      <Link href="/create" asChild>
        <Pressable style={styles.button}>
          <Ionicons name="add" size={24} color="white" />
          <ThemedText>Criar</ThemedText>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    height: 70,
    flexDirection: "row",
  },

  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
  },
});
