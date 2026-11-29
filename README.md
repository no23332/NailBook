# 💅 NailBook

An appointment manager for a nail salon, **built twice**: once as a native Android app and once
with a cross-platform framework. Both versions have the same features and design, so you can
compare the two approaches side by side.

| | Native | Non-native |
|---|---|---|
| **Language** | Kotlin | TypeScript |
| **UI** | Jetpack Compose + Material 3 | React Native (Expo) |
| **Navigation** | Navigation Compose | React Navigation (native stack) |
| **State** | `ViewModel` + `mutableStateListOf` | `useSyncExternalStore` + `React.memo` |
| **Runs on** | Android (API 26+) | Android, iOS and web |
| **Folder** | [`app/`](app/) | [`nailbook-rn/`](nailbook-rn/) |
| **Tag** | [`native-ui`](../../tree/native-ui) | [`non-native-ui`](../../tree/non-native-ui) |

## Screenshots

| List | Details | Create (validation) | Edit (pre-filled) | Delete (confirm) |
|:---:|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/1-list.png" width="160" alt="Appointment list"> | <img src="docs/screenshots/2-details.png" width="160" alt="Appointment details"> | <img src="docs/screenshots/3-create-validation.png" width="160" alt="Create form with validation errors"> | <img src="docs/screenshots/4-edit.png" width="160" alt="Edit form filled in with current values"> | <img src="docs/screenshots/5-delete.png" width="160" alt="Delete confirmation dialog"> |

<sub>Taken from the React Native version. The native Android app looks the same.</sub>

## Features

- **List of appointments** showing the client name, date and time
- **Details screen** with every field of an appointment
- **Add** an appointment: client name, phone, service, date, time and notes
- **Edit** an appointment: the form opens filled in with its current values
- **Delete** an appointment, after confirming in a dialog
- **Form validation**: required name, phone with at least 9 digits, a chosen service, a real
  calendar date (`dd.MM.yyyy`) and a valid time (`HH:mm`). Each error shows under its field.
- Six salon services, from *Classic Manicure* to *Gel X Nail Art Custom*
- A soft pink theme over a lace background image

The data is kept in memory (the project focuses on the UI), and both apps start with two sample
appointments.

## Architecture

Both apps use the same layers:

```
Model ──► Repository (in-memory) ──► ViewModel ──► Screens
                                                  ├─ List     (Read)
                                                  ├─ Details  (Read one + Delete)
                                                  ├─ Create
                                                  └─ Edit     (Update)
```

- Each CRUD operation has **its own screen**.
- Screens pass only an **id** to each other, never a whole object.
- The repository changes **only the item affected**: create appends one item, update replaces
  one by its id, and delete removes one by its id. The list is never rebuilt, and in the React
  Native version only the row that changed is redrawn.

## Running it

**Native (Android Studio)**

1. Open the repository folder in Android Studio.
2. Wait for Gradle to sync, then run the `app` configuration on an emulator or a phone.

**Non-native (Expo)**

```bash
cd nailbook-rn
npm install
npx expo start      # press "a" for Android, "i" for iOS or "w" for web
```

On a phone you can also scan the QR code with the **Expo Go** app.

## Project structure

```
├── app/                          # Native Android app (Kotlin + Compose)
│   └── src/main/java/com/example/nailbook/
│       ├── data/                 # Appointment model + in-memory repository
│       └── ui/                   # ViewModel, screens, theme
└── nailbook-rn/                  # React Native app (Expo + TypeScript)
    ├── App.tsx                   # Navigation + background
    └── src/
        ├── model/                # Appointment model
        ├── data/                 # In-memory repository
        ├── viewmodel/            # Hooks used by the screens
        ├── screens/              # List, Details, Create, Edit
        └── components/           # Form, inputs, picker, confirm dialog
```

## Author

Made by **Bianca Miclea** ([@no23332](https://github.com/no23332)) as a mobile development
university project.
