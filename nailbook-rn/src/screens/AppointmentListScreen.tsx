import { useCallback } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { AppButton } from '../components/Buttons';
import { AppointmentRow } from '../components/AppointmentRow';
import { ScreenProps } from '../navigation';
import { colors } from '../theme';
import { useAppointmentList } from '../viewmodel/useAppointments';

/**
 * READ: the list of appointments.
 * The FlatList is linked to the repository through the view model hook.
 * This screen stays mounted (it is the bottom of the stack), so the list is
 * reused; keyExtractor + memo rows mean only the changed row is redrawn.
 */
export function AppointmentListScreen({ navigation }: ScreenProps<'AppointmentList'>) {
  const appointments = useAppointmentList();

  // Same function every render, so memo rows are not redrawn because of it
  const openDetails = useCallback(
    (id: string) => navigation.navigate('AppointmentDetail', { id }),
    [navigation],
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My appointments</Text>
      <Text style={styles.subtitle}>{appointments.length} appointments scheduled</Text>

      <FlatList
        style={styles.list}
        contentContainerStyle={appointments.length === 0 ? styles.emptyContainer : styles.listContent}
        data={appointments}
        keyExtractor={(a) => a.id}
        renderItem={({ item }) => <AppointmentRow appointment={item} onPress={openDetails} />}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No appointments yet. Tap the button below to add your first one.
          </Text>
        }
      />

      <AppButton title="+  Add appointment" onPress={() => navigation.navigate('AppointmentCreate')} />
    </View>
  );
}

const Separator = () => <View style={{ height: 12 }} />;

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, paddingVertical: 16 },
  title: { fontSize: 32, fontWeight: '700', color: colors.textDark },
  subtitle: { fontSize: 14, color: colors.textDark, marginTop: 4 },
  list: { flex: 1 },
  listContent: { paddingVertical: 16 },
  emptyContainer: { flexGrow: 1, justifyContent: 'center' },
  empty: { fontSize: 16, color: colors.textDark, textAlign: 'center', padding: 24 },
});
