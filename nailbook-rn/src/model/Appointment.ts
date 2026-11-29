// The data model: same fields as the native (Kotlin) version.

export enum NailService {
  CLASSIC_MANICURE = 'CLASSIC_MANICURE',
  NAIL_MAINTENANCE = 'NAIL_MAINTENANCE',
  GEL_X_NAIL_ART_LEVEL1 = 'GEL_X_NAIL_ART_LEVEL1',
  GEL_X_NAIL_ART_LEVEL2 = 'GEL_X_NAIL_ART_LEVEL2',
  GEL_X_NAIL_ART_LEVEL3 = 'GEL_X_NAIL_ART_LEVEL3',
  GEL_X_NAIL_ART_CUSTOM = 'GEL_X_NAIL_ART_CUSTOM',
}

export const SERVICE_LABELS: Record<NailService, string> = {
  [NailService.CLASSIC_MANICURE]: 'Classic Manicure',
  [NailService.NAIL_MAINTENANCE]: 'Nail Maintenance',
  [NailService.GEL_X_NAIL_ART_LEVEL1]: 'Gel X Nail Art Level 1',
  [NailService.GEL_X_NAIL_ART_LEVEL2]: 'Gel X Nail Art Level 2',
  [NailService.GEL_X_NAIL_ART_LEVEL3]: 'Gel X Nail Art Level 3',
  [NailService.GEL_X_NAIL_ART_CUSTOM]: 'Gel X Nail Art Custom',
};

export const ALL_SERVICES = Object.values(NailService);

export interface Appointment {
  id: string;
  clientName: string;
  phone: string;
  service: NailService;
  date: string; // dd.MM.yyyy
  time: string; // HH:mm
  notes: string;
}

// The fields a user fills in. The id is NOT part of it: the repository gives the id.
export type AppointmentInput = Omit<Appointment, 'id'>;
