import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

export function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Belum ada item.{'\n'}Tambahkan barang belanjaan di bawah.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 80,
  },
  text: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: Colors.textLabel,
    textAlign: 'center',
    lineHeight: 24,
  },
});
