import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { theme } from '../constants/theme';

interface HeaderLabelProps {
  children: ReactNode
}

export function HeaderLabel({ children }: HeaderLabelProps) {
  return (
    <View style={styles.container}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.label,
    padding: 8,
    paddingHorizontal: 16,
    marginHorizontal: 8,
    marginVertical: 16,
    borderRadius: 8,
    gap: 8,
  }
})
