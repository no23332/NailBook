import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors } from '../theme';

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

// A text field with a visible label above it and the validation error below it
export function LabeledInput({ label, error, style, ...inputProps }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label} nativeID={`label-${label}`}>
        {label}
      </Text>
      <TextInput
        accessibilityLabel={label}
        aria-labelledby={`label-${label}`}
        placeholderTextColor={colors.textSoft}
        style={[styles.input, inputProps.multiline && styles.multiline, error ? styles.inputError : null, style]}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

export const fieldStyles = StyleSheet.create({
  label: { fontSize: 14, fontWeight: '600', color: colors.textDark, marginBottom: 6 },
  error: { fontSize: 12, color: colors.error, marginTop: 4 },
});

const styles = StyleSheet.create({
  container: { gap: 0 },
  label: fieldStyles.label,
  input: {
    borderWidth: 1,
    borderColor: colors.pinkBorder,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.textDark,
    backgroundColor: 'rgba(255,255,255,0.75)',
  },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  inputError: { borderColor: colors.error, borderWidth: 2 },
  error: fieldStyles.error,
});
