import { Modal, View, Text, TouchableOpacity, TouchableWithoutFeedback, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { SharedStyles } from '../constants/styles';

type Props = {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ClearConfirmDialog({ visible, onConfirm, onCancel }: Props) {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onCancel}
      statusBarTranslucent
    >
      <TouchableWithoutFeedback onPress={onCancel}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.card}>
              <Text style={styles.title}>Bersihkan semua?</Text>
              <Text style={styles.body}>
                Semua item akan dihapus permanen dan tidak bisa dikembalikan.
              </Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity style={[SharedStyles.ctaButton, styles.cancelButton]} onPress={onCancel}>
                  <Text style={[SharedStyles.ctaButtonText, styles.cancelText]}>Batal</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[SharedStyles.ctaButton, styles.confirmButton]} onPress={onConfirm}>
                  <Text style={SharedStyles.ctaButtonText}>Bersihkan</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 24,
    width: '100%',
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  body: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: Colors.textLabel,
    lineHeight: 20,
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  confirmButton: {
    flex: 1,
    paddingVertical: 12,
  },
  cancelText: {
    color: Colors.textLabel,
  },
});
