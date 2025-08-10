import { Dimensions, StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { ReactNode, useState } from "react";
import { theme } from "../constants/theme";

interface InputProps extends TextInputProps {
  children: ReactNode;
}

const { width: screenWidth } = Dimensions.get("window");

export function Input({ children, placeholder }: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {children}

      <TextInput
        style={[styles.textInput, isFocused && styles.textInputFocused]}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.blurred}
        selectionColor={theme.colors.blurred}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    gap: 8,
    width: "100%"
  },

  textInput: {
    backgroundColor: theme.colors.focused,
    borderRadius: 8,
    padding: 8,
    paddingHorizontal: 16,
    fontSize: screenWidth * 0.04,
    color: theme.colors.white,
    borderWidth: 2,
    borderColor: "transparent"
  },

  textInputFocused: {
    borderColor: theme.colors.blurred,
  }
});
