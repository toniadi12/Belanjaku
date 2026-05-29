import { useEffect } from 'react';
import { TouchableOpacity, Text, View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { IconTrash, IconCheck } from '@tabler/icons-react-native';
import { Colors } from '../constants/colors';
import { ShoppingItem as ShoppingItemType } from '../types';

type Props = {
  item: ShoppingItemType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const CIRCLE_HIT_SLOP = { top: 10, bottom: 10, left: 10, right: 10 };
const TRASH_HIT_SLOP  = { top: 12, bottom: 12, left: 12, right: 12 };

export function ShoppingItem({ item, onToggle, onDelete }: Props) {
  const scale   = useSharedValue(0.9);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value   = withSpring(1, { damping: 14, stiffness: 180 });
    opacity.value = withTiming(1, { duration: 200 });
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const circleStyle: ViewStyle = {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: item.checked ? Colors.checked : 'transparent',
    borderWidth: item.checked ? 0 : 2,
    borderColor: Colors.unchecked,
  };

  return (
    <Animated.View style={[animStyle, styles.wrapper]}>
      <View style={styles.card}>
        <TouchableOpacity onPress={() => onToggle(item.id)} style={circleStyle} hitSlop={CIRCLE_HIT_SLOP}>
          {item.checked && <IconCheck size={16} color="#FFFFFF" strokeWidth={2.5} />}
        </TouchableOpacity>

        <Text style={[styles.name, item.checked && styles.nameChecked]} numberOfLines={2}>
          {item.name}
        </Text>

        <TouchableOpacity onPress={() => onDelete(item.id)} hitSlop={TRASH_HIT_SLOP}>
          <IconTrash size={18} color={Colors.icon} strokeWidth={1.75} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 8,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: Colors.textPrimary,
  },
  nameChecked: {
    color: Colors.textChecked,
    textDecorationLine: 'line-through',
  },
});
