import './global.css';
import { useMemo, useState } from 'react';
import {
  View,
  SectionList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

import { useShoppingList } from './hooks/useShoppingList';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { SectionHeader } from './components/SectionHeader';
import { ShoppingItem } from './components/ShoppingItem';
import { AddItemInput } from './components/AddItemInput';
import { ClearConfirmDialog } from './components/ClearConfirmDialog';
import { LoadingScreen } from './components/LoadingScreen';
import { EmptyState } from './components/EmptyState';
import { Colors } from './constants/colors';

function AppContent() {
  const { top, bottom } = useSafeAreaInsets();
  const { items, unchecked, checked, loading, addItem, toggleItem, deleteItem, clearAll } =
    useShoppingList();
  const [showDialog, setShowDialog] = useState(false);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const sections = useMemo(
    () => [
      ...(unchecked.length > 0
        ? [{ title: 'Belum Dibeli', count: unchecked.length, data: unchecked }]
        : []),
      ...(checked.length > 0
        ? [{ title: 'Sudah Dibeli', count: checked.length, data: checked }]
        : []),
    ],
    [unchecked, checked]
  );

  if (!fontsLoaded || loading) return <LoadingScreen />;

  const isEmpty = items.length === 0;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <SectionList
        style={styles.list}
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { paddingTop: top + 16 }]}
        ListHeaderComponent={
          <>
            <Header onClear={() => setShowDialog(true)} hasItems={items.length > 0} />
            {!isEmpty && <ProgressBar checked={checked.length} total={items.length} />}
            {isEmpty && <EmptyState />}
          </>
        }
        renderSectionHeader={({ section }) => (
          <SectionHeader title={section.title} count={section.count} />
        )}
        renderItem={({ item }) => (
          <ShoppingItem item={item} onToggle={toggleItem} onDelete={deleteItem} />
        )}
        SectionSeparatorComponent={SectionSeparator}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
      />

      <AddItemInput onAdd={addItem} bottomInset={bottom} />

      <ClearConfirmDialog
        visible={showDialog}
        onConfirm={() => {
          clearAll();
          setShowDialog(false);
        }}
        onCancel={() => setShowDialog(false)}
      />

      <StatusBar style="light" />
    </KeyboardAvoidingView>
  );
}

const SectionSeparator = () => <View style={styles.sectionSeparator} />;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    flexGrow: 1,
  },
  sectionSeparator: {
    height: 12,
  },
});

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}
