import { Link } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, } from 'react-native';
import { theme } from '../constants/theme';

interface ButtonGoToProps {
  children: ReactNode,
  route: string
}

export function ButtonGoTo({ children, route }: ButtonGoToProps) {
  return (
    <Link href={route} asChild>
      <Pressable style={styles.container}>
        {children}
      </Pressable>
    </Link>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.label,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    width: '100%',
    borderRadius: 8
  }
})
