import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppointmentInput } from '../model/Appointment';
import { colors } from '../theme';
import { FormErrors, FormValues, toInput, validate } from '../validation';
import { AppButton } from './Buttons';
import { LabeledInput } from './LabeledInput';
import { ServicePicker } from './ServicePicker';

interface Props {
  title: string;
  submitLabel: string;
  initialValues: FormValues;
  onSubmit: (input: AppointmentInput) => void;
  onCancel: () => void;
}

const EMPTY_ERRORS: FormErrors = {};

/**
 * The form used by BOTH the Create screen and the Update screen.
 * Every field has a label; validation errors are shown inside this view,
 * under the field they belong to, after the user presses the submit button.
 */
export function AppointmentForm({ title, submitLabel, initialValues, onSubmit, onCancel }: Props) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [attemptedSave, setAttemptedSave] = useState(false);

  const errors = attemptedSave ? validate(values) : EMPTY_ERRORS;

  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  const handleSubmit = () => {
    setAttemptedSave(true);
    if (Object.keys(validate(values)).length === 0) {
      onSubmit(toInput(values));
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{title}</Text>

        <LabeledInput
          label="Client name"
          value={values.clientName}
          onChangeText={(t) => set('clientName', t)}
          error={errors.clientName}
          autoCapitalize="words"
        />
        <LabeledInput
          label="Phone number"
          value={values.phone}
          onChangeText={(t) => set('phone', t)}
          error={errors.phone}
          keyboardType="phone-pad"
        />
        <ServicePicker
          label="Service"
          value={values.service}
          onChange={(s) => set('service', s)}
          error={errors.service}
        />
        <LabeledInput
          label="Date (dd.MM.yyyy)"
          value={values.date}
          onChangeText={(t) => set('date', t)}
          error={errors.date}
          keyboardType="numbers-and-punctuation"
        />
        <LabeledInput
          label="Time (HH:mm)"
          value={values.time}
          onChangeText={(t) => set('time', t)}
          error={errors.time}
          keyboardType="numbers-and-punctuation"
        />
        <LabeledInput
          label="Notes (optional)"
          value={values.notes}
          onChangeText={(t) => set('notes', t)}
          multiline
          numberOfLines={3}
        />

        <View style={styles.buttons}>
          <AppButton title={submitLabel} onPress={handleSubmit} />
          <AppButton title="Cancel" variant="text" onPress={onCancel} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, gap: 14 },
  title: { fontSize: 28, fontWeight: '500', color: colors.textDark, marginBottom: 4 },
  buttons: { gap: 6, marginTop: 8 },
});
