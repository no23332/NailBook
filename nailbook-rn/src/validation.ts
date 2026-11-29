import { AppointmentInput, NailService } from './model/Appointment';

// What the form holds while the user types (service can still be empty)
export interface FormValues {
  clientName: string;
  phone: string;
  service: NailService | null;
  date: string;
  time: string;
  notes: string;
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export function isValidDate(text: string): boolean {
  const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(text);
  if (!m) return false;
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  const d = new Date(year, month - 1, day);
  return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day;
}

export function isValidTime(text: string): boolean {
  return /^([01]?\d|2[0-3]):[0-5]\d$/.test(text);
}

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.clientName.trim() === '') errors.clientName = 'Client name is required';
  if ((values.phone.match(/\d/g) ?? []).length < 9)
    errors.phone = 'Enter a valid phone number (at least 9 digits)';
  if (values.service === null) errors.service = 'Please select a service';
  if (!isValidDate(values.date.trim())) errors.date = 'Use the format dd.MM.yyyy, e.g. 12.11.2026';
  if (!isValidTime(values.time.trim())) errors.time = 'Use the format HH:mm, e.g. 15:30';
  return errors;
}

export function toInput(values: FormValues): AppointmentInput {
  return {
    clientName: values.clientName.trim(),
    phone: values.phone.trim(),
    service: values.service as NailService,
    date: values.date.trim(),
    time: values.time.trim(),
    notes: values.notes.trim(),
  };
}
