import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../components/Buttons';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { SERVICE_LABELS } from '../model/Appointment';
import { ScreenProps } from '../navigation';
import { colors } from '../theme';
import { appointmentActions, useAppointment } from '../viewmodel/useAppointments';

// READ (one appointment): all details, plus Edit and Delete
export function AppointmentDetailScreen({ navigation, route }: ScreenProps<'AppointmentDetail'>) {
  const { id } = route.params;
  const appointment = useAppointment(id);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  if (!appointment) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.value}>Appointment not found.</Text>
        <AppButton title="Back to appointments" variant="text" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  // DELETE: only the id goes back to the repository, after the user confirms
  const confirmDelete = () => {
    setShowDeleteDialog(false);
    navigation.goBack();
    appointmentActions.delete(appointment.id);
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Appointment details</Text>

      <View style={styles.card}>
        <DetailRow label="Client" value={appointment.clientName} />
        <DetailRow label="Phone" value={appointment.phone} />
        <DetailRow label="Service" value={SERVICE_LABELS[appointment.service]} />
        <DetailRow label="Date" value={appointment.date} />
        <DetailRow label="Time" value={appointment.time} />
        {appointment.notes !== '' && <DetailRow label="Notes" value={appointment.notes} />}
      </View>

      <AppButton
        title="Edit"
        onPress={() => navigation.navigate('AppointmentEdit', { id: appointment.id })}
      />
      <AppButton title="Delete" variant="outlined" danger onPress={() => setShowDeleteDialog(true)} />
      <AppButton title="Back" variant="text" onPress={() => navigation.goBack()} />

      <ConfirmDialog
        visible={showDeleteDialog}
        title="Delete appointment?"
        message={`Are you sure you want to delete the appointment of ${appointment.clientName}?`}
        confirmText="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </ScrollView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16 },
  title: { fontSize: 28, fontWeight: '700', color: colors.textDark },
  card: { backgroundColor: colors.pinkCard, borderRadius: 12, padding: 16, gap: 12 },
  label: { fontSize: 12, fontWeight: '600', color: colors.textSoft },
  value: { fontSize: 16, color: colors.textDark },
  notFound: { flex: 1, justifyContent: 'center', padding: 20 },
});
