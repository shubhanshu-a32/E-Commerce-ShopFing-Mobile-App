import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '../utils/theme';

export const Skeleton: React.FC<{
  width?: number | `${number}%`;
  height: number;
  radius?: number;
  style?: ViewStyle;
}> = ({ width = '100%', height, radius = 12, style }) => {
  const opacity = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.9, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.45, duration: 700, useNativeDriver: true })
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[{ width, height, borderRadius: radius, backgroundColor: '#DCE4F0', opacity }, style]}
    />
  );
};

export const ProductCardSkeleton: React.FC<{ width?: number | `${number}%` }> = ({
  width = 172
}) => (
  <View style={[styles.card, { width }]}>
    <Skeleton height={145} radius={0} />
    <View style={styles.body}>
      <Skeleton width="45%" height={10} radius={6} />
      <Skeleton width="90%" height={14} radius={6} />
      <Skeleton width="65%" height={14} radius={6} />
      <View style={styles.footer}>
        <Skeleton width="42%" height={16} radius={6} />
        <Skeleton width={30} height={30} radius={10} />
      </View>
    </View>
  </View>
);

export const DetailSkeleton: React.FC = () => (
  <View style={{ flex: 1, backgroundColor: colors.bg }}>
    <Skeleton height={320} radius={0} />
    <View style={{ padding: 18, backgroundColor: '#FFF', gap: 12 }}>
      <Skeleton width="30%" height={12} radius={6} />
      <Skeleton width="85%" height={24} radius={8} />
      <Skeleton width="40%" height={26} radius={8} />
      <Skeleton width="35%" height={14} radius={6} style={{ marginTop: 8 }} />
      <Skeleton width="100%" height={14} radius={6} />
      <Skeleton width="92%" height={14} radius={6} />
      <Skeleton width="75%" height={14} radius={6} />
    </View>
  </View>
);

export const OrderSkeleton: React.FC = () => (
  <View style={styles.orderCard}>
    <View style={styles.footer}>
      <Skeleton width="38%" height={14} radius={6} />
      <Skeleton width={70} height={20} radius={8} />
    </View>
    <Skeleton width="30%" height={12} radius={6} />
    <Skeleton width="80%" height={14} radius={6} />
    <Skeleton width="25%" height={18} radius={6} />
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border
  },
  body: { padding: 11, gap: 8 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border
  }
});
