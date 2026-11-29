import { Appointment, AppointmentInput, NailService } from '../model/Appointment';

type Listener = () => void;

let nextId = 1;
const newId = () => String(nextId++);

/**
 * In-memory repository (fake data, no database / server).
 *
 * The list is immutable: every change makes a NEW array, but only the affected
 * appointment object is new. All the other objects keep the same reference,
 * so React (React.memo on each row) re-draws only the row that changed.
 */
class AppointmentRepository {
  private appointments: Appointment[] = [
    {
      id: newId(),
      clientName: 'Ana Ionescu',
      phone: '0700000001',
      service: NailService.GEL_X_NAIL_ART_LEVEL3,
      date: '10.11.2026',
      time: '10:00',
      notes: 'Prefers pastel colors',
    },
    {
      id: newId(),
      clientName: 'Maria Popa',
      phone: '0700000002',
      service: NailService.CLASSIC_MANICURE,
      date: '11.11.2026',
      time: '14:30',
      notes: '',
    },
  ];

  private listeners = new Set<Listener>();

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private notify() {
    this.listeners.forEach((l) => l());
  }

  getAll = (): Appointment[] => this.appointments;

  getById = (id: string): Appointment | undefined =>
    this.appointments.find((a) => a.id === id);

  // CREATE: only the new element is added to the end of the list
  add(input: AppointmentInput): Appointment {
    const created: Appointment = { ...input, id: newId() };
    this.appointments = [...this.appointments, created];
    this.notify();
    return created;
  }

  // UPDATE: only the updated element is replaced, found by its id
  update(updated: Appointment): boolean {
    const index = this.appointments.findIndex((a) => a.id === updated.id);
    if (index === -1) return false;
    const copy = this.appointments.slice();
    copy[index] = updated;
    this.appointments = copy;
    this.notify();
    return true;
  }

  // DELETE: only the id is needed
  delete(id: string): boolean {
    const before = this.appointments.length;
    this.appointments = this.appointments.filter((a) => a.id !== id);
    if (this.appointments.length === before) return false;
    this.notify();
    return true;
  }
}

// One repository for the whole app
export const appointmentRepository = new AppointmentRepository();
