import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmText: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// Confirmation dialog (built with Modal so it also works on web, where Alert does not)
export function ConfirmDialog({ visible, title, message, confirmText, onConfirm, onCancel }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.dialog} accessibilityRole="alert">
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" onPress={onCancel} style={styles.action}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={onConfirm} style={styles.action}>
              <Text style={styles.confirmText}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    padding: 32,
  },
  dialog: {
    backgroundColor: colors.pinkDialog,
    borderRadius: 24,
    padding: 24,
    gap: 16,
  },
  title: { fontSize: 22, fontWeight: '600', color: colors.textDark },
  message: { fontSize: 15, color: colors.textSoft, lineHeight: 21 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  action: { paddingHorizontal: 12, paddingVertical: 10 },
  cancelText: { fontSize: 15, fontWeight: '600', color: colors.plumDark },
  confirmText: { fontSize: 15, fontWeight: '600', color: colors.error },
});
