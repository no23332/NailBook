import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// Screens receive only an id, never a whole appointment object
export type RootStackParamList = {
  AppointmentList: undefined;
  AppointmentDetail: { id: string };
  AppointmentCreate: undefined;
  AppointmentEdit: { id: string };
};

export type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;
