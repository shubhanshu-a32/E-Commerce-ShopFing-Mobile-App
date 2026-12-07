import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../hooks/useApp';
import { colors } from '../utils/theme';

export const Toast: React.FC = () => {
  const { toast } = useApp();
  const insets = useSafeAreaInsets();
  if (!toast) return null;

  const bg =
    toast.type === 'error' ? colors.danger : toast.type === 'success' ? colors.success : colors.text;

  return (
    <View pointerEvents="none" style={[styles.wrap, { top: insets.top + 10 }]}>
      <View style={[styles.pill, { backgroundColor: bg }]}>
        <Text style={styles.text}>{toast.message}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 16, right: 16, zIndex: 999, alignItems: 'center' },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4
  },
  text: { color: '#FFF', fontWeight: '700', fontSize: 13.5 }
});
