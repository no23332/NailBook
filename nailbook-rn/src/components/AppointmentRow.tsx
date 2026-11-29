import { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Appointment } from '../model/Appointment';
import { colors } from '../theme';

interface Props {
  appointment: Appointment;
  onPress: (id: string) => void;
}

/**
 * One card in the list: name, date and time.
 * memo = this row only re-renders when ITS appointment object changes,
 * so adding / editing / deleting one appointment does not redraw the others.
 */
export const AppointmentRow = memo(function AppointmentRow({ appointment, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(appointment.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Text style={styles.name}>{appointment.clientName}</Text>
      <Text style={styles.when}>
        {appointment.date} at {appointment.time}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.pinkCard,
    borderRadius: 12,
    padding: 16,
    gap: 4,
  },
  pressed: { opacity: 0.75 },
  name: { fontSize: 22, fontWeight: '700', color: colors.textDark },
  when: { fontSize: 16, color: colors.textDark },
});
