import { useState, useRef } from 'react';
import { View, TextInput, TouchableOpacity, Text, Platform, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { SharedStyles } from '../constants/styles';

type Props = {
  onAdd: (name: string) => void;
  bottomInset: number;
};

export function AddItemInput({ onAdd, bottomInset }: Props) {
  const [text, setText] = useState('');
  const inputRef = useRef<TextInput>(null);

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText('');
    inputRef.current?.focus();
  };

  return (
    <View style={[styles.container, { paddingBottom: bottomInset + 12 }]}>
      <TextInput
        ref={inputRef}
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleAdd}
        returnKeyType="done"
        blurOnSubmit={false}
        placeholder="Nama barang..."
        placeholderTextColor={Colors.textChecked}
        style={styles.input}
      />
      <TouchableOpacity
        onPress={handleAdd}
        style={[SharedStyles.ctaButton, styles.addButton]}
      >
        <Text style={SharedStyles.ctaButtonText}>Tambah</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 14 : 12,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: Colors.textPrimary,
  },
  addButton: {
    paddingHorizontal: 18,
    minWidth: 80,
  },
});
