import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outlined' | 'text';
  danger?: boolean;
}

export function AppButton({ title, onPress, variant = 'primary', danger = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'outlined' && styles.outlined,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.text,
          variant === 'primary' && styles.primaryText,
          danger && styles.dangerText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.pinkMain },
  outlined: { borderWidth: 1, borderColor: colors.pinkBorder, backgroundColor: 'transparent' },
  pressed: { opacity: 0.7 },
  text: { fontSize: 16, fontWeight: '600', color: colors.plumDark },
  primaryText: { color: colors.plumDark },
  dangerText: { color: colors.error },
});
