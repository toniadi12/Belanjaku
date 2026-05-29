import { useEffect, useState } from 'react';
import { View, Text, LayoutChangeEvent, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Colors } from '../constants/colors';

type Props = {
  checked: number;
  total: number;
};

export function ProgressBar({ checked, total }: Props) {
  const [trackWidth, setTrackWidth] = useState(0);
  const fillWidth = useSharedValue(0);

  useEffect(() => {
    const ratio = total === 0 ? 0 : checked / total;
    fillWidth.value = withTiming(trackWidth * ratio, { duration: 400 });
  }, [checked, total, trackWidth]);

  const fillStyle = useAnimatedStyle(() => ({ width: fillWidth.value }));

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setTrackWidth(w);
    fillWidth.value = w * (total === 0 ? 0 : checked / total);
  };

  return (
    <View style={styles.container}>
      <View style={styles.track} onLayout={onLayout}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
      <Text style={styles.label}>{checked}/{total} item</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.progressTrack,
    overflow: 'hidden',
  },
  fill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.progressFill,
  },
  label: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: Colors.textLabel,
    marginTop: 6,
    textAlign: 'right',
  },
});
