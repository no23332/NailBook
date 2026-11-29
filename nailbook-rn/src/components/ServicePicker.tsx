import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { ALL_SERVICES, NailService, SERVICE_LABELS } from '../model/Appointment';
import { colors } from '../theme';
import { fieldStyles } from './LabeledInput';

interface Props {
  label: string;
  value: NailService | null;
  onChange: (service: NailService) => void;
  error?: string;
}

// Dropdown-like picker that works the same on Android, iOS and web
export function ServicePicker({ label, value, onChange, error }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Text style={fieldStyles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => setOpen(true)}
        style={[styles.field, error ? styles.fieldError : null]}
      >
        <Text style={value ? styles.value : styles.placeholder}>
          {value ? SERVICE_LABELS[value] : 'Select a service'}
        </Text>
        <Text style={styles.arrow}>▾</Text>
      </Pressable>
      {error ? <Text style={fieldStyles.error}>{error}</Text> : null}

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{label}</Text>
            <FlatList
              data={ALL_SERVICES}
              keyExtractor={(s) => s}
              renderItem={({ item }) => (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    onChange(item);
                    setOpen(false);
                  }}
                  style={[styles.option, item === value && styles.optionSelected]}
                >
                  <Text style={styles.optionText}>{SERVICE_LABELS[item]}</Text>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    borderWidth: 1,
    borderColor: colors.pinkBorder,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.75)',
  },
  fieldError: { borderColor: colors.error, borderWidth: 2 },
  value: { fontSize: 16, color: colors.textDark },
  placeholder: { fontSize: 16, color: colors.textSoft },
  arrow: { fontSize: 16, color: colors.textSoft },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    padding: 24,
  },
  sheet: {
    backgroundColor: colors.pinkDialog,
    borderRadius: 16,
    paddingVertical: 12,
    maxHeight: '80%',
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textDark,
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  option: { paddingHorizontal: 20, paddingVertical: 14 },
  optionSelected: { backgroundColor: colors.pinkSoft },
  optionText: { fontSize: 16, color: colors.textDark },
});
