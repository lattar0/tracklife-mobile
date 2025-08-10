import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import { theme } from "../../constants/theme";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";

export default function RootLayout() {
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <Header />

        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: styles.body,
            animation: "default",
          }}
        />

        <Footer />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  safeArea: {
    flex: 1,
  },

  body: {
    backgroundColor: theme.colors.background,
  },
});
