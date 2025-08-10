import { StyleSheet, Text, TextProps } from "react-native";
import { theme } from "../constants/theme";
import { ReactNode } from "react";

interface ThemedTextProps extends TextProps {
  children: ReactNode;
  type?: "regular" | "bold" | "semibold" | "black";
}

export function ThemedText({
  children,
  type = "regular",
  style,
  ...rest
}: ThemedTextProps) {
  return (
    <Text
      style={[styles.text, { fontFamily: theme.fonts[type] }, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: theme.colors.text,
    fontSize: 16,
  },
});
