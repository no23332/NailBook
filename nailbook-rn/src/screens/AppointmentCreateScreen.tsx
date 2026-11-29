import { AppointmentForm } from '../components/AppointmentForm';
import { ScreenProps } from '../navigation';
import { appointmentActions } from '../viewmodel/useAppointments';

// CREATE: separate screen with an empty form. Only the new element is added to the list.
export function AppointmentCreateScreen({ navigation }: ScreenProps<'AppointmentCreate'>) {
  return (
    <AppointmentForm
      title="New appointment"
      submitLabel="Create appointment"
      initialValues={{ clientName: '', phone: '', service: null, date: '', time: '', notes: '' }}
      onSubmit={(input) => {
        appointmentActions.add(input);
        navigation.goBack();
      }}
      onCancel={() => navigation.goBack()}
    />
  );
}
