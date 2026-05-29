import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { SharedStyles } from '../constants/styles';

type Props = {
  onClear: () => void;
  hasItems: boolean;
};

export function Header({ onClear, hasItems }: Props) {
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.eyebrow}>Daftar Belanja</Text>
        <Text style={styles.title}>Belanjaku</Text>
      </View>

      {hasItems && (
        <TouchableOpacity
          onPress={onClear}
          style={[SharedStyles.ctaButton, styles.clearButton]}
        >
          <Text style={SharedStyles.ctaButtonText}>Bersihkan</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  eyebrow: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.textLabel,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  title: {
    fontSize: 40,
    fontFamily: 'Inter_700Bold',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  clearButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
});
