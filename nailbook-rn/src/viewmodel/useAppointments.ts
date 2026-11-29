import { useCallback, useSyncExternalStore } from 'react';
import { appointmentRepository as repo } from '../data/AppointmentRepository';
import { Appointment, AppointmentInput } from '../model/Appointment';

/**
 * The "view model" layer: screens never touch the repository directly,
 * they use these hooks. useSyncExternalStore re-renders a screen only when
 * the repository says something changed.
 */

// READ (list)
export function useAppointmentList(): Appointment[] {
  return useSyncExternalStore(repo.subscribe, repo.getAll);
}

// READ (one) - re-renders only if THIS appointment object changed
export function useAppointment(id: string): Appointment | undefined {
  const getSnapshot = useCallback(() => repo.getById(id), [id]);
  return useSyncExternalStore(repo.subscribe, getSnapshot);
}

// Actions (CREATE / UPDATE / DELETE)
export const appointmentActions = {
  add: (input: AppointmentInput) => repo.add(input),
  update: (appointment: Appointment) => repo.update(appointment),
  delete: (id: string) => repo.delete(id),
};
