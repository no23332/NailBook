# NailBook – UI only, Non-Native (React Native + Expo)

The same nail-appointment app as the native Kotlin version (in `../app`), rebuilt with
React Native (Expo, TypeScript). All data is fake and kept in memory.

## Run

```
npm install
npx expo start        # then press "a" for Android (emulator / Expo Go) or "w" for web
```

## Structure

| Layer | File |
|---|---|
| Model | `src/model/Appointment.ts` |
| Repository (in-memory data) | `src/data/AppointmentRepository.ts` |
| View model (hooks the screens use) | `src/viewmodel/useAppointments.ts` |
| Read – list | `src/screens/AppointmentListScreen.tsx` |
| Read – one + Delete | `src/screens/AppointmentDetailScreen.tsx` |
| Create | `src/screens/AppointmentCreateScreen.tsx` |
| Update | `src/screens/AppointmentEditScreen.tsx` |
| Shared form + validation | `src/components/AppointmentForm.tsx`, `src/validation.ts` |

## How each CRUD operation works

- **Read**: a `FlatList` is linked to the repository through the view model
  (`useSyncExternalStore`). The list screen is never recreated. Each row is wrapped in
  `React.memo`, and the repository only creates a new object for the appointment that
  changed, so only that row is redrawn.
- **Create**: its own screen. Every field has a label, and validation errors show under
  each field. The repository adds only the new appointment.
- **Update**: its own screen, filled in with the current values. Every field has a label,
  and the form is validated. The changed appointment keeps its `id`, and the repository
  replaces only that element.
- **Delete**: a confirmation dialog appears first. Only the `id` is passed to
  `repository.delete(id)`.
