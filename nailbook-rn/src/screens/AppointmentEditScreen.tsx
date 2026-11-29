import { StyleSheet, Text, View } from 'react-native';
import { AppointmentForm } from '../components/AppointmentForm';
import { AppButton } from '../components/Buttons';
import { ScreenProps } from '../navigation';
import { colors } from '../theme';
import { appointmentActions, useAppointment } from '../viewmodel/useAppointments';

/**
 * UPDATE: separate screen. The form is pre-filled with the existing values.
 * The appointment keeps its id, so the repository replaces only that element.
 */
export function AppointmentEditScreen({ navigation, route }: ScreenProps<'AppointmentEdit'>) {
  const appointment = useAppointment(route.params.id);

  if (!appointment) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.text}>Appointment not found.</Text>
        <AppButton title="Back to appointments" variant="text" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <AppointmentForm
      title="Edit appointment"
      submitLabel="Save changes"
      initialValues={{
        clientName: appointment.clientName,
        phone: appointment.phone,
        service: appointment.service,
        date: appointment.date,
        time: appointment.time,
        notes: appointment.notes,
      }}
      onSubmit={(input) => {
        // same id = the same appointment, now with the new values
        if (appointmentActions.update({ ...input, id: appointment.id })) {
          navigation.goBack();
        }
      }}
      onCancel={() => navigation.goBack()}
    />
  );
}

const styles = StyleSheet.create({
  notFound: { flex: 1, justifyContent: 'center', padding: 20 },
  text: { fontSize: 16, color: colors.textDark },
});
