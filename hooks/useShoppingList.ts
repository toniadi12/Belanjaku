import { useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShoppingItem } from '../types';
import { generateId } from '../utils/uuid';

const STORAGE_KEY = 'belanjaku:items';

export function useShoppingList() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((json) => {
      if (json) setItems(JSON.parse(json));
      setLoading(false);
    });
  }, []);

  const mutate = useCallback((transform: (prev: ShoppingItem[]) => ShoppingItem[]) => {
    setItems((prev) => {
      const next = transform(prev);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const addItem = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newItem: ShoppingItem = {
      id: generateId(),
      name: trimmed,
      checked: false,
      createdAt: new Date().toISOString(),
    };
    mutate((prev) => [newItem, ...prev]);
  }, [mutate]);

  const toggleItem = useCallback((id: string) => {
    mutate((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  }, [mutate]);

  const deleteItem = useCallback((id: string) => {
    mutate((prev) => prev.filter((item) => item.id !== id));
  }, [mutate]);

  const clearAll = useCallback(() => {
    mutate(() => []);
  }, [mutate]);

  const { unchecked, checked } = useMemo(() => {
    const u: ShoppingItem[] = [];
    const c: ShoppingItem[] = [];
    for (const item of items) (item.checked ? c : u).push(item);
    return { unchecked: u, checked: c };
  }, [items]);

  return {
    items,
    unchecked,
    checked,
    loading,
    addItem,
    toggleItem,
    deleteItem,
    clearAll,
  };
}
