import { StyleSheet } from 'react-native';
import { Colors } from './colors';

export const SharedStyles = StyleSheet.create({
  ctaButton: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.primaryText,
  },
});
